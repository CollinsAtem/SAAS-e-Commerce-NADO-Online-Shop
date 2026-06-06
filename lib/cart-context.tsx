'use client'
import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from '@/lib/auth-context'

export interface CartItem { id: number; qty: number }

interface CartContextValue {
  items: CartItem[]
  addItem: (id: number, qty: number) => void
  removeItem: (id: number) => void
  updateQty: (id: number, qty: number) => void
  clearCart: () => void
  totalItems: number
}

const CartContext = createContext<CartContextValue>({
  items: [],
  addItem: () => {},
  removeItem: () => {},
  updateQty: () => {},
  clearCart: () => {},
  totalItems: 0,
})

const LS_KEY = 'nado_cart'

function readLS(): CartItem[] {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(localStorage.getItem(LS_KEY) ?? '[]') } catch { return [] }
}

function writeLS(items: CartItem[]) {
  if (typeof window === 'undefined') return
  localStorage.setItem(LS_KEY, JSON.stringify(items))
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()

  // Initialize SYNCHRONOUSLY from localStorage — no async loading, no race conditions.
  // This is the single source of truth and survives every page navigation/refresh.
  const [items, setItems] = useState<CartItem[]>(() => readLS())

  // Keep localStorage in sync on every state change.
  useEffect(() => { writeLS(items) }, [items])

  // When user logs in: load their DB cart and MERGE into localStorage cart (additive only).
  // We never delete localStorage — if the DB write failed silently (RLS), the localStorage
  // copy is the safety net.
  useEffect(() => {
    if (!user) return
    const supabase = createClient()
    supabase.from('cart_items').select('product_id, qty').eq('user_id', user.id)
      .then(({ data }) => {
        if (!data || data.length === 0) return
        setItems(prev => {
          const merged = [...prev]
          for (const row of data) {
            if (!merged.find(i => i.id === row.product_id)) {
              merged.push({ id: row.product_id, qty: row.qty })
            }
          }
          // Only update if there are actually new items to add
          return merged.length > prev.length ? merged : prev
        })
      })
      .then(null, () => {}) // DB errors never affect the cart — localStorage has it covered
  }, [user])

  const addItem = useCallback((id: number, qty: number) => {
    setItems(prev => {
      const existing = prev.find(i => i.id === id)
      const next = existing
        ? prev.map(i => i.id === id ? { ...i, qty: i.qty + qty } : i)
        : [...prev, { id, qty }]
      // Best-effort DB sync — failure is silent, localStorage already has the data
      if (user) {
        const supabase = createClient()
        const newQty = existing ? existing.qty + qty : qty
        supabase.from('cart_items')
          .upsert({ user_id: user.id, product_id: id, qty: newQty })
          .then(null, () => {})
      }
      return next
    })
  }, [user])

  const removeItem = useCallback((id: number) => {
    setItems(prev => {
      if (user) {
        const supabase = createClient()
        supabase.from('cart_items')
          .delete()
          .eq('user_id', user.id)
          .eq('product_id', id)
          .then(null, () => {})
      }
      return prev.filter(i => i.id !== id)
    })
  }, [user])

  const updateQty = useCallback((id: number, qty: number) => {
    if (qty < 1) return
    setItems(prev => {
      if (user) {
        const supabase = createClient()
        supabase.from('cart_items')
          .update({ qty })
          .eq('user_id', user.id)
          .eq('product_id', id)
          .then(null, () => {})
      }
      return prev.map(i => i.id === id ? { ...i, qty } : i)
    })
  }, [user])

  const clearCart = useCallback(() => {
    setItems([])
    localStorage.removeItem(LS_KEY)
    if (user) {
      const supabase = createClient()
      supabase.from('cart_items').delete().eq('user_id', user.id).then(null, () => {})
    }
  }, [user])

  const totalItems = items.reduce((sum, i) => sum + i.qty, 0)

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, updateQty, clearCart, totalItems }}>
      {children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext)
