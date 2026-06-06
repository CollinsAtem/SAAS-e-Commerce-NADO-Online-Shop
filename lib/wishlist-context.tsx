'use client'
import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import { createClient } from '@/lib/supabase/client'
import { useAuth } from '@/lib/auth-context'

const LS_KEY = 'nado_wishlist'

function readLS(): number[] {
  if (typeof window === 'undefined') return []
  try { return JSON.parse(localStorage.getItem(LS_KEY) ?? '[]') } catch { return [] }
}

function writeLS(ids: Set<number>) {
  if (typeof window === 'undefined') return
  localStorage.setItem(LS_KEY, JSON.stringify([...ids]))
}

interface WishlistContextValue {
  ids: Set<number>
  toggle: (id: number) => void
  has: (id: number) => boolean
}

const WishlistContext = createContext<WishlistContextValue>({
  ids: new Set(),
  toggle: () => {},
  has: () => false,
})

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth()

  // Initialize synchronously from localStorage
  const [ids, setIds] = useState<Set<number>>(() => new Set(readLS()))

  // Keep localStorage in sync always
  useEffect(() => { writeLS(ids) }, [ids])

  // When user logs in: merge DB wishlist into localStorage (additive only)
  useEffect(() => {
    if (!user) return
    const supabase = createClient()
    supabase.from('wishlist_items').select('product_id').eq('user_id', user.id)
      .then(({ data }) => {
        if (!data || data.length === 0) return
        setIds(prev => {
          const merged = new Set(prev)
          let changed = false
          for (const row of data) {
            if (!merged.has(Number(row.product_id))) {
              merged.add(Number(row.product_id))
              changed = true
            }
          }
          return changed ? merged : prev
        })
      })
      .then(null, () => {})
  }, [user])

  const toggle = useCallback((id: number) => {
    setIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) {
        next.delete(id)
        if (user) {
          const supabase = createClient()
          supabase.from('wishlist_items')
            .delete()
            .eq('user_id', user.id)
            .eq('product_id', id)
            .then(null, () => {})
        }
      } else {
        next.add(id)
        if (user) {
          const supabase = createClient()
          supabase.from('wishlist_items')
            .upsert({ user_id: user.id, product_id: id })
            .then(null, () => {})
        }
      }
      return next
    })
  }, [user])

  const has = useCallback((id: number) => ids.has(id), [ids])

  return (
    <WishlistContext.Provider value={{ ids, toggle, has }}>
      {children}
    </WishlistContext.Provider>
  )
}

export const useWishlist = () => useContext(WishlistContext)
