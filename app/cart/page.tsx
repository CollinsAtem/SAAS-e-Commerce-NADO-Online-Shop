'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Minus, Plus, Trash2, Heart, ShoppingBag, ChevronRight, Tag, Shield, Lock, RotateCcw, Truck } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { useCart } from '@/lib/cart-context'
import { useLanguage } from '@/lib/language-context'
import { getCartProducts } from './actions'

type DBProduct = { id: number; name: string; tagline: string; brand: string; price_fcfa: number; badge: string | null; image_url: string; alt: string }

const TAX_RATE = 0.05

export default function CartPage() {
  const router = useRouter()
  const { items, removeItem, updateQty } = useCart()
  const { d } = useLanguage()
  const [saved, setSaved] = useState<Set<number>>(new Set())
  const [promo, setPromo] = useState('')
  const [promoApplied, setPromoApplied] = useState(false)
  const [promoError, setPromoError] = useState(false)
  const [productMap, setProductMap] = useState<Record<number, DBProduct>>({})

  useEffect(() => {
    if (items.length === 0) { setProductMap({}); return }
    const ids = items.map(i => i.id)
    getCartProducts(ids).then(data => {
      setProductMap(Object.fromEntries(data.map((p: DBProduct) => [p.id, p])))
    })
  }, [items])

  const cartItems = items
    .map(item => ({ ...item, product: productMap[item.id] as DBProduct | undefined }))
    .filter(item => item.product != null)

  const subtotal = cartItems.reduce((sum, { product, qty }) => sum + (product!.price_fcfa * qty), 0)
  const shippingThreshold = 50000
  const shippingCost = subtotal >= shippingThreshold ? 0 : 3500
  const discount = promoApplied ? Math.round(subtotal * 0.1) : 0
  const taxable = subtotal - discount
  const tax = Math.round(taxable * TAX_RATE)
  const total = taxable + shippingCost + tax

  const fmt = (n: number) => n.toLocaleString('fr-FR') + ' FCFA'

  const toggleSave = (id: number) =>
    setSaved(prev => { const s = new Set(prev); s.has(id) ? s.delete(id) : s.add(id); return s })

  const handlePromo = () => {
    if (promo.trim().toUpperCase() === 'NADO10') {
      setPromoApplied(true); setPromoError(false)
    } else {
      setPromoError(true); setPromoApplied(false)
    }
  }

  return (
    <>
      <Navbar />
      <main className="bg-cream min-h-screen">

        {/* Background blobs */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute -top-48 -right-48 w-[820px] h-[820px] rounded-full opacity-[0.20] blur-[100px]"
            style={{ background: 'radial-gradient(circle, #7BBDE8 0%, #5ba8d8 35%, transparent 70%)' }} />
          <div className="absolute top-[50%] -left-48 w-[500px] h-[500px] rounded-full opacity-[0.08] blur-[120px]"
            style={{ background: 'radial-gradient(circle, #001D39 0%, transparent 70%)' }} />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge pt-28 pb-20">

          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-muted mb-6">
            <Link href="/" className="hover:text-navy transition-colors">Home</Link>
            <ChevronRight size={11} className="text-muted-light" />
            <span className="text-navy font-medium">{d.cart.title}</span>
          </div>

          {/* Page title */}
          <div className="flex items-center gap-3 mb-10">
            <ShoppingBag size={22} className="text-sky-blue" />
            <h1 className="font-display text-3xl md:text-4xl font-bold text-navy tracking-tight">{d.cart.title}</h1>
            {cartItems.length > 0 && (
              <span className="px-2.5 py-0.5 rounded-full bg-navy/8 text-[11px] font-bold text-navy/50 uppercase tracking-wide">
                {items.reduce((s, i) => s + i.qty, 0)}
              </span>
            )}
          </div>

          {items.length === 0 ? (
            /* Empty state */
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_12px_56px_rgba(10,18,35,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] p-20 text-center max-w-lg mx-auto"
            >
              <ShoppingBag size={52} className="text-muted-light mx-auto mb-5" />
              <p className="font-display text-2xl font-bold text-navy mb-2">{d.cart.emptyTitle}</p>
              <p className="text-sm text-muted mb-8 max-w-xs mx-auto">{d.cart.emptyDesc}</p>
              <Link href="/categories"
                className="inline-flex items-center gap-2 bg-navy text-cream px-7 py-3.5 rounded-xl text-sm font-semibold hover:bg-deep-blue transition-colors shadow-[0_4px_20px_rgba(10,18,35,0.18)]"
              >
                {d.cart.browseCta} <ChevronRight size={14} />
              </Link>
            </motion.div>
          ) : cartItems.length === 0 ? (
            /* Skeleton — items in localStorage but DB products not yet loaded */
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px] gap-8">
              <div className="flex flex-col gap-4">
                {items.slice(0, 3).map((_, i) => (
                  <div key={i} className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_8px_36px_rgba(10,18,35,0.08)] p-5 flex gap-5 animate-pulse">
                    <div className="w-[88px] h-[88px] rounded-2xl bg-navy/8 shrink-0" />
                    <div className="flex-1 flex flex-col gap-2.5 justify-center">
                      <div className="h-2.5 w-14 bg-navy/8 rounded-full" />
                      <div className="h-4 w-48 bg-navy/8 rounded-full" />
                      <div className="h-3 w-32 bg-navy/8 rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
              <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_12px_56px_rgba(10,18,35,0.10)] p-6 animate-pulse h-72 sticky top-[84px]" />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] xl:grid-cols-[1fr_420px] gap-8">

              {/* ── Cart items ──────────────────────────────────────── */}
              <div className="flex flex-col gap-4">
                {/* Continue shopping — visible before the list */}
                <Link href="/categories"
                  className="flex items-center gap-2 text-sm font-medium text-muted hover:text-navy transition-colors w-fit"
                >
                  ← {d.cart.continueShopping}
                </Link>

                <AnimatePresence mode="popLayout">
                  {cartItems.map(({ product, qty, id }, i) => (
                    <motion.div key={id} layout
                      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -40, transition: { duration: 0.22 } }}
                      transition={{ duration: 0.35, delay: i * 0.05 }}
                      className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_8px_36px_rgba(10,18,35,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] p-5 flex gap-5"
                    >
                      {/* Thumbnail */}
                      <Link href={`/products/${id}`} className="shrink-0">
                        <div className="w-[88px] h-[88px] rounded-2xl bg-[#F0EBE3] overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                          <Image src={product!.image_url} alt={product!.alt} width={88} height={88}
                            className="object-contain p-2 mix-blend-darken w-full h-full" />
                        </div>
                      </Link>

                      {/* Info */}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2 mb-1">
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-sky-blue mb-0.5">{product!.brand}</p>
                            <Link href={`/products/${id}`}>
                              <p className="font-display font-bold text-navy text-sm leading-snug hover:text-sky-blue transition-colors">{product!.name}</p>
                            </Link>
                          </div>
                          <p className="font-display font-bold text-navy text-base shrink-0">{fmt(product!.price_fcfa * qty)}</p>
                        </div>

                        <p className="text-xs text-muted mb-3 line-clamp-1">{product!.tagline}</p>

                        <div className="flex items-center justify-between flex-wrap gap-3">
                          {/* Qty stepper */}
                          <div className="flex items-center border border-[#D8D0C8] rounded-xl overflow-hidden bg-white/50">
                            <button onClick={() => qty === 1 ? removeItem(id) : updateQty(id, qty - 1)}
                              className="px-3 py-2 text-muted hover:text-navy hover:bg-navy/[0.05] transition-colors"
                              aria-label="Decrease">
                              <Minus size={12} />
                            </button>
                            <span className="px-3 text-sm font-bold text-navy min-w-[2rem] text-center tabular-nums">{qty}</span>
                            <button onClick={() => updateQty(id, qty + 1)}
                              className="px-3 py-2 text-muted hover:text-navy hover:bg-navy/[0.05] transition-colors"
                              aria-label="Increase">
                              <Plus size={12} />
                            </button>
                          </div>

                          {/* Unit price */}
                          <span className="text-xs text-muted tabular-nums">{fmt(product!.price_fcfa)} × {qty}</span>

                          {/* Actions */}
                          <div className="flex items-center gap-1.5">
                            <button onClick={() => toggleSave(id)}
                              className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium transition-all ${
                                saved.has(id) ? 'text-red-400 bg-red-50' : 'text-muted hover:text-red-400 hover:bg-red-50/50'
                              }`}
                            >
                              <Heart size={12} className={saved.has(id) ? 'fill-current' : ''} />
                              {d.cart.saveForLater}
                            </button>
                            <button onClick={() => removeItem(id)}
                              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-medium text-muted hover:text-red-500 hover:bg-red-50/50 transition-all"
                            >
                              <Trash2 size={12} />
                              {d.cart.remove}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>

              </div>

              {/* ── Order summary ───────────────────────────────────── */}
              <div className="flex flex-col gap-4">

                {/* Summary card */}
                <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_12px_56px_rgba(10,18,35,0.10),inset_0_1px_0_rgba(255,255,255,0.85)] p-6 sticky top-[84px]">
                  <h2 className="font-display text-xl font-bold text-navy mb-6">{d.cart.orderSummary}</h2>

                  <div className="flex flex-col gap-3 mb-5">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">{d.cart.subtotal}</span>
                      <span className="font-semibold text-navy">{fmt(subtotal)}</span>
                    </div>
                    {promoApplied && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                        className="flex justify-between text-sm"
                      >
                        <span className="text-emerald-600">Promo (NADO10)</span>
                        <span className="font-semibold text-emerald-600">−{fmt(discount)}</span>
                      </motion.div>
                    )}
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">{d.cart.shipping}</span>
                      <span className={`font-semibold ${shippingCost === 0 ? 'text-emerald-600' : 'text-navy'}`}>
                        {shippingCost === 0 ? d.cart.free : fmt(shippingCost)}
                      </span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted">{d.cart.tax}</span>
                      <span className="font-semibold text-navy">{fmt(tax)}</span>
                    </div>
                  </div>

                  <div className="h-px bg-navy/8 mb-5" />

                  <div className="flex justify-between items-baseline mb-6">
                    <span className="font-display text-lg font-bold text-navy">{d.cart.total}</span>
                    <motion.span key={total} initial={{ scale: 0.85, opacity: 0.5 }} animate={{ scale: 1, opacity: 1 }}
                      className="font-display text-2xl font-bold text-navy"
                    >
                      {fmt(total)}
                    </motion.span>
                  </div>

                  {/* Free shipping note */}
                  {shippingCost > 0 && (
                    <div className="flex items-center gap-2 bg-sky-blue/8 rounded-xl px-3 py-2.5 mb-5">
                      <Truck size={13} className="text-sky-blue shrink-0" />
                      <p className="text-[11px] text-sky-blue font-medium">{d.cart.freeShippingNote}</p>
                    </div>
                  )}

                  {/* Promo code */}
                  <div className="mb-5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted mb-2">{d.cart.promoCode}</p>
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Tag size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-light pointer-events-none" />
                        <input
                          type="text"
                          value={promo}
                          onChange={e => { setPromo(e.target.value); setPromoError(false) }}
                          placeholder={d.cart.promoPlaceholder}
                          className={`w-full bg-white/60 border rounded-xl pl-8 pr-3 py-2.5 text-sm placeholder:text-muted-light focus:outline-none focus:ring-2 transition-all ${
                            promoError ? 'border-red-300 focus:ring-red-200' :
                            promoApplied ? 'border-emerald-300 focus:ring-emerald-200' :
                            'border-white/80 focus:ring-sky-blue/30 focus:border-sky-blue/50'
                          }`}
                        />
                      </div>
                      <button onClick={handlePromo}
                        className="px-4 py-2.5 bg-navy text-cream text-xs font-bold rounded-xl hover:bg-deep-blue transition-colors shrink-0">
                        {d.cart.apply}
                      </button>
                    </div>
                    {promoError && <p className="text-[11px] text-red-400 mt-1.5">Invalid promo code</p>}
                    {promoApplied && <p className="text-[11px] text-emerald-600 mt-1.5">10% discount applied!</p>}
                  </div>

                  <div className="h-px bg-navy/8 mb-5" />

                  {/* CTA */}
                  <motion.button
                    whileHover={{ scale: 1.015 }} whileTap={{ scale: 0.985 }}
                    onClick={() => router.push('/checkout')}
                    className="w-full bg-navy text-cream py-4 rounded-xl font-bold text-sm hover:bg-deep-blue transition-colors shadow-[0_6px_24px_rgba(10,18,35,0.20)] mb-3"
                  >
                    {d.cart.checkout} →
                  </motion.button>

                  {/* Trust badges */}
                  <div className="flex items-center justify-center gap-4 pt-1">
                    {[
                      { icon: <Shield size={11} />, label: d.cart.securePayment },
                      { icon: <Lock size={11} />, label: d.cart.sslEncrypted },
                      { icon: <RotateCcw size={11} />, label: d.cart.freeReturns },
                    ].map(({ icon, label }) => (
                      <div key={label} className="flex items-center gap-1 text-muted">
                        {icon}
                        <span className="text-[10px] font-medium">{label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </>
  )
}
