'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Package, ChevronRight, Truck, CheckCircle, Clock, XCircle,
  ArrowUpRight, MoreVertical, Eye, Pencil, Trash2, X, MapPin,
} from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/lib/language-context'
import { useAuth } from '@/lib/auth-context'
import { getOrders, cancelOrder } from './actions'
import { useToast } from '@/lib/toast-context'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

type OrderStatus = 'processing' | 'shipped' | 'delivered' | 'cancelled'

// Tab index constants — index 0 is "All", indices 1-4 map to OrderStatus values
const TAB_STATUS: (OrderStatus | null)[] = [null, 'processing', 'shipped', 'delivered', 'cancelled']

type OrderItem = { id: number; name: string; price: string; qty: number; image: string }
type Order = {
  id: string; dbId: number; date: string; status: OrderStatus; total: string
  address: string; items: OrderItem[]
}

export default function OrdersPage() {
  const { d, lang } = useLanguage()
  const { user } = useAuth()
  const { showToast } = useToast()

  const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; bg: string; icon: React.ReactNode; step: number }> = {
    processing: { label: d.orders.status.processing, color: 'text-amber-600',   bg: 'bg-amber-50 border-amber-200',       icon: <Clock size={12} />,       step: 1 },
    shipped:    { label: d.orders.status.shipped,    color: 'text-sky-blue',    bg: 'bg-sky-blue/10 border-sky-blue/30',  icon: <Truck size={12} />,       step: 2 },
    delivered:  { label: d.orders.status.delivered,  color: 'text-emerald-600', bg: 'bg-emerald-50 border-emerald-200',   icon: <CheckCircle size={12} />, step: 3 },
    cancelled:  { label: d.orders.status.cancelled,  color: 'text-red-400',     bg: 'bg-red-50 border-red-200',           icon: <XCircle size={12} />,     step: 0 },
  }

  const [activeTabIndex, setActiveTabIndex] = useState(0)
  const [orders, setOrders]       = useState<Order[]>([])
  const [loadingOrders, setLoadingOrders] = useState(true)

  useEffect(() => {
    if (!user) return
    setLoadingOrders(true)
    const fmtPrice = (n: number) => n.toLocaleString('fr-CM') + ' FCFA'
    getOrders(user.id).then(data => {
      const mapped: Order[] = data.map((o: any) => {
        const addr = o.shipping_address
        const addrStr = addr
          ? `${addr.address ? addr.address + ', ' : ''}${addr.region || ''}${addr.region ? ', ' : ''}${lang === 'FR' ? 'Cameroun' : 'Cameroon'}`
          : ''
        const items: OrderItem[] = (o.order_items ?? []).map((oi: any) => ({
          id: oi.products?.id ?? 0,
          name: oi.products?.name ?? '',
          price: fmtPrice(oi.price_at_purchase),
          qty: oi.qty,
          image: oi.products?.image_url ?? '',
        }))
        return {
          id: 'ND-' + String(o.id).slice(-8),
          dbId: o.id as number,
          date: new Date(o.created_at).toLocaleDateString(lang === 'FR' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
          status: (['processing', 'shipped', 'delivered', 'cancelled'].includes(o.status) ? o.status : 'processing') as OrderStatus,
          total: fmtPrice(o.total),
          address: addrStr,
          items,
        }
      })
      setOrders(mapped)
      setLoadingOrders(false)
    })
  }, [user, lang])
  const [viewOrder, setViewOrder]   = useState<Order | null>(null)
  const [openMenu, setOpenMenu]     = useState<string | null>(null)
  const [menuPos, setMenuPos]       = useState<{ top: number; right: number }>({ top: 0, right: 0 })
  const [deleteId, setDeleteId]     = useState<string | null>(null)
  const [modifyOrder, setModifyOrder] = useState<Order | null>(null)
  const [cancelling, setCancelling] = useState(false)

  const handleMenuToggle = (orderId: string, e: React.MouseEvent<HTMLButtonElement>) => {
    if (openMenu === orderId) { setOpenMenu(null); return }
    const rect = e.currentTarget.getBoundingClientRect()
    setMenuPos({ top: rect.bottom + 8, right: window.innerWidth - rect.right })
    setOpenMenu(orderId)
  }

  const activeStatus = TAB_STATUS[activeTabIndex]
  const filtered = orders.filter(o => activeStatus === null || o.status === activeStatus)

  const handleDelete = (id: string) => {
    setOrders(prev => prev.filter(o => o.id !== id))
    setDeleteId(null)
    setOpenMenu(null)
  }

  return (
    <>
      <Navbar />
      <main className="bg-cream min-h-screen">

        {/* Background blobs */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute -top-48 -right-48 w-[820px] h-[820px] rounded-full opacity-[0.22] blur-[100px]"
            style={{ background: 'radial-gradient(circle, #7BBDE8 0%, #5ba8d8 35%, transparent 70%)' }} />
          <div className="absolute top-[45%] -left-48 w-[550px] h-[550px] rounded-full opacity-[0.10] blur-[120px]"
            style={{ background: 'radial-gradient(circle, #001D39 0%, transparent 70%)' }} />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge pt-28 pb-20">

          {/* Breadcrumb */}
          <motion.div {...fadeUp(0)} className="flex items-center gap-1.5 text-xs text-muted mb-6">
            <Link href="/" className="hover:text-navy transition-colors">Home</Link>
            <ChevronRight size={11} className="text-muted-light" />
            <Link href="/account" className="hover:text-navy transition-colors">{d.account.title}</Link>
            <ChevronRight size={11} className="text-muted-light" />
            <span className="text-navy font-medium">{d.orders.title}</span>
          </motion.div>

          {/* Header */}
          <motion.div {...fadeUp(0.05)} className="flex items-center gap-3 mb-8">
            <Package size={22} className="text-sky-blue" />
            <h1 className="font-display text-3xl md:text-4xl font-bold text-navy tracking-tight">{d.orders.title}</h1>
            <span className="ml-1 px-2.5 py-0.5 rounded-full bg-navy/8 text-[11px] font-bold text-navy/50 uppercase tracking-wide">
              {orders.length}
            </span>
          </motion.div>

          {/* Filter tabs */}
          <motion.div {...fadeUp(0.1)} className="flex gap-2 flex-wrap mb-8">
            {d.orders.tabs.map((tabLabel, idx) => (
              <button key={idx} onClick={() => setActiveTabIndex(idx)}
                className={`px-4 py-2 rounded-xl text-[12px] font-semibold uppercase tracking-[0.12em] transition-all ${
                  activeTabIndex === idx
                    ? 'bg-navy text-cream shadow-sm'
                    : 'bg-white/50 backdrop-blur-sm border border-white/60 text-navy/50 hover:text-navy hover:bg-white/70'
                }`}
              >
                {tabLabel}
              </button>
            ))}
          </motion.div>

          {/* Orders list */}
          <div className="flex flex-col gap-4">
            <AnimatePresence mode="popLayout">
              {loadingOrders ? (
                <>
                  {[1, 2, 3].map(i => (
                    <div key={i} className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_8px_40px_rgba(10,18,35,0.09)] p-5 md:p-6 flex items-center gap-4 animate-pulse">
                      <div className="flex -space-x-2 shrink-0">
                        <div className="w-10 h-10 rounded-xl bg-navy/8 border-2 border-white" />
                        <div className="w-10 h-10 rounded-xl bg-navy/8 border-2 border-white" />
                      </div>
                      <div className="flex-1 flex flex-col gap-2">
                        <div className="h-4 w-24 bg-navy/8 rounded-full" />
                        <div className="h-3 w-40 bg-navy/8 rounded-full" />
                      </div>
                      <div className="h-5 w-24 bg-navy/8 rounded-full hidden sm:block" />
                      <div className="h-7 w-24 bg-navy/8 rounded-full" />
                    </div>
                  ))}
                </>
              ) : filtered.length === 0 ? (
                <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                  className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_12px_56px_rgba(10,18,35,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] p-16 text-center"
                >
                  <Package size={36} className="text-muted-light mx-auto mb-4" />
                  <p className="font-display text-lg font-bold text-navy mb-2">{d.orders.noOrders}</p>
                  <Link href="/categories" className="text-sm text-sky-blue hover:underline">{d.orders.browseCta}</Link>
                </motion.div>
              ) : (
                filtered.map((order, i) => {
                  const cfg = STATUS_CONFIG[order.status]
                  const isMenuOpen = openMenu === order.id

                  return (
                    <motion.div key={order.id} layout
                      initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8, transition: { duration: 0.22 } }}
                      transition={{ duration: 0.38, delay: i * 0.06 }}
                      className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_8px_40px_rgba(10,18,35,0.09),inset_0_1px_0_rgba(255,255,255,0.85)]"
                    >
                      <div className="flex flex-wrap items-center gap-4 p-5 md:p-6">

                        {/* Product thumbnails */}
                        <div className="flex -space-x-2 shrink-0">
                          {order.items.slice(0, 3).map(item => (
                            <div key={item.id} className="w-10 h-10 rounded-xl bg-[#F0EBE3] border-2 border-white overflow-hidden shadow-sm">
                              <Image src={item.image} alt={item.name} width={40} height={40}
                                className="object-contain p-1 mix-blend-darken w-full h-full" />
                            </div>
                          ))}
                          {order.items.length > 3 && (
                            <div className="w-10 h-10 rounded-xl bg-navy/10 border-2 border-white flex items-center justify-center shadow-sm">
                              <span className="text-[10px] font-bold text-navy">+{order.items.length - 3}</span>
                            </div>
                          )}
                        </div>

                        {/* Order info */}
                        <div className="min-w-0 flex-1">
                          <p className="font-display font-bold text-navy text-sm">{order.id}</p>
                          <p className="text-xs text-muted mt-0.5">{order.date} · {order.items.length} {order.items.length > 1 ? d.orders.itemsLabel : d.orders.itemsLabel}</p>
                        </div>

                        {/* Total */}
                        <div className="hidden sm:block text-right">
                          <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-muted mb-0.5">{d.orders.total}</p>
                          <p className="font-display font-bold text-navy text-sm">{order.total}</p>
                        </div>

                        {/* Status badge */}
                        <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-semibold uppercase tracking-[0.1em] shrink-0 ${cfg.bg} ${cfg.color}`}>
                          {cfg.icon} {cfg.label}
                        </span>

                        {/* Three-dot trigger — dropdown rendered at page root to escape stacking context */}
                        <motion.button
                          whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.93 }}
                          onClick={e => handleMenuToggle(order.id, e)}
                          className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-all shrink-0 ${
                            openMenu === order.id
                              ? 'bg-navy text-cream border-navy shadow-sm'
                              : 'bg-white/60 border-white/70 text-navy/50 hover:text-navy hover:bg-white hover:border-white'
                          }`}
                          aria-label="Order actions"
                        >
                          <MoreVertical size={15} />
                        </motion.button>

                      </div>
                    </motion.div>
                  )
                })
              )}
            </AnimatePresence>
          </div>
        </div>
      </main>
      <Footer />

      {/* ── Action Dropdown — fixed position, escapes card stacking context ── */}
      <AnimatePresence>
        {openMenu && (() => {
          const menuOrder = orders.find(o => o.id === openMenu)!
          return (
            <>
              {/* Invisible backdrop */}
              <div className="fixed inset-0 z-[59]" onClick={() => setOpenMenu(null)} />
              <motion.div
                initial={{ opacity: 0, scale: 0.92, y: -6 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.94, y: -4 }}
                transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                style={{ position: 'fixed', top: menuPos.top, right: menuPos.right, zIndex: 60 }}
                className="w-44 bg-cream rounded-2xl border border-navy/[0.10] shadow-[0_8px_36px_rgba(0,29,57,0.18),0_2px_8px_rgba(0,29,57,0.10)] overflow-hidden"
              >
                <button
                  onClick={() => { setViewOrder(menuOrder); setOpenMenu(null) }}
                  className="w-full flex items-center gap-3 px-4 pt-4 pb-3 text-[13px] text-navy/70 hover:text-navy hover:bg-navy/[0.04] transition-colors"
                >
                  <Eye size={13} className="shrink-0 text-sky-blue" />
                  {d.orders.viewDetails}
                </button>
                {menuOrder.status !== 'delivered' && menuOrder.status !== 'cancelled' && (
                  <button
                    onClick={() => { setModifyOrder(menuOrder); setOpenMenu(null) }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-[13px] text-navy/70 hover:text-navy hover:bg-navy/[0.04] transition-colors"
                  >
                    <Pencil size={13} className="shrink-0 text-muted" />
                    {d.orders.modifyOrder}
                  </button>
                )}
                <button
                  onClick={() => { setDeleteId(menuOrder.id); setOpenMenu(null) }}
                  className="w-full flex items-center gap-3 px-4 pt-3 pb-4 text-[13px] text-red-400 hover:text-red-500 hover:bg-red-50/60 transition-colors"
                >
                  <Trash2 size={13} className="shrink-0" />
                  {d.orders.deleteLabel}
                </button>
              </motion.div>
            </>
          )
        })()}
      </AnimatePresence>

      {/* ── Order Detail Side Panel ─────────────────────────────────────── */}
      <AnimatePresence>
        {viewOrder && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="fixed inset-0 bg-navy/40 backdrop-blur-sm z-50"
              onClick={() => setViewOrder(null)}
            />
            {/* Panel */}
            <motion.aside
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-[460px] bg-cream z-50 overflow-y-auto shadow-[−8px_0_40px_rgba(0,29,57,0.18)]"
            >
              {/* Panel header */}
              <div className="sticky top-0 bg-cream/95 backdrop-blur-md border-b border-muted-light/30 px-6 py-5 flex items-center justify-between z-10">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted mb-0.5">{d.orders.panelTitle}</p>
                  <p className="font-display font-bold text-navy text-lg">{viewOrder.id}</p>
                </div>
                <button
                  onClick={() => setViewOrder(null)}
                  className="w-9 h-9 rounded-xl bg-navy/8 hover:bg-navy/15 flex items-center justify-center text-navy/50 hover:text-navy transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              <div className="px-6 py-6 flex flex-col gap-6">

                {/* Status badge + date */}
                <div className="flex items-center justify-between">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border text-[11px] font-semibold uppercase tracking-[0.1em] ${STATUS_CONFIG[viewOrder.status].bg} ${STATUS_CONFIG[viewOrder.status].color}`}>
                    {STATUS_CONFIG[viewOrder.status].icon}
                    {STATUS_CONFIG[viewOrder.status].label}
                  </span>
                  <span className="text-xs text-muted">{viewOrder.date}</span>
                </div>

                {/* Progress tracker (not for cancelled) */}
                {viewOrder.status !== 'cancelled' && (
                  <div className="bg-white/50 backdrop-blur-sm border border-white/70 rounded-2xl p-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted mb-4">{d.orders.tracking}</p>
                    <div className="flex items-center gap-0">
                      {(['processing', 'shipped', 'delivered'] as OrderStatus[]).map((step, idx) => {
                        const cfg = STATUS_CONFIG[step]
                        const currentStep = STATUS_CONFIG[viewOrder.status].step
                        const done = currentStep >= idx + 1
                        return (
                          <div key={step} className="flex items-center flex-1 last:flex-none">
                            <div className="flex flex-col items-center gap-1.5">
                              <div className={`w-7 h-7 rounded-full flex items-center justify-center border-2 transition-all ${
                                done ? 'bg-navy border-navy text-cream' : 'bg-white border-muted-light text-muted-light'
                              }`}>
                                {cfg.icon}
                              </div>
                              <p className={`text-[9px] font-semibold uppercase tracking-wide ${done ? 'text-navy' : 'text-muted-light'}`}>
                                {cfg.label}
                              </p>
                            </div>
                            {idx < 2 && (
                              <div className={`flex-1 h-0.5 mx-1 mb-5 rounded-full transition-all ${
                                currentStep > idx + 1 ? 'bg-navy' : 'bg-muted-light/40'
                              }`} />
                            )}
                          </div>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Delivery address */}
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-xl bg-sky-blue/10 flex items-center justify-center shrink-0">
                    <MapPin size={14} className="text-sky-blue" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted mb-0.5">{d.orders.deliveryAddress}</p>
                    <p className="text-sm text-navy">{viewOrder.address}</p>
                  </div>
                </div>

                {/* Items */}
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted mb-3">
                    {d.orders.itemsLabel} ({viewOrder.items.length})
                  </p>
                  <div className="flex flex-col gap-3">
                    {viewOrder.items.map(item => (
                      <div key={item.id} className="flex items-center gap-4 bg-white/50 backdrop-blur-sm border border-white/70 rounded-2xl p-3">
                        <div className="w-14 h-14 rounded-xl overflow-hidden bg-[#F0EBE3] shrink-0">
                          <Image src={item.image} alt={item.name} width={56} height={56}
                            className="object-contain p-1.5 mix-blend-darken w-full h-full" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="font-display font-bold text-sm text-navy truncate">{item.name}</p>
                          <p className="text-xs text-muted mt-0.5">Qty: {item.qty}</p>
                        </div>
                        <p className="text-sm font-bold text-navy shrink-0">{item.price}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Total */}
                <div className="flex items-center justify-between bg-navy rounded-2xl px-5 py-4">
                  <p className="text-sm font-semibold text-cream/70">{d.orders.orderTotal}</p>
                  <p className="font-display font-bold text-cream text-lg">{viewOrder.total}</p>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Link
                    href={`/products/${viewOrder.items[0].id}`}
                    className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl border border-navy/20 text-sm font-semibold text-navy hover:bg-navy/[0.04] transition-colors"
                  >
                    {d.orders.viewProduct}
                    <ArrowUpRight size={14} />
                  </Link>
                  {viewOrder.status === 'delivered' && (
                    <button className="flex-1 py-3 rounded-xl bg-navy text-cream text-sm font-semibold hover:bg-deep-blue transition-colors shadow-sm">
                      {d.orders.writeReview}
                    </button>
                  )}
                </div>

              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── Delete Confirm Modal ────────────────────────────────────────── */}
      <AnimatePresence>
        {deleteId && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="fixed inset-0 bg-navy/40 backdrop-blur-sm z-50"
              onClick={() => setDeleteId(null)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-sm bg-cream rounded-3xl shadow-[0_24px_80px_rgba(0,29,57,0.22)] p-8 z-50"
            >
              <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center mx-auto mb-5">
                <Trash2 size={20} className="text-red-400" />
              </div>
              <p className="font-display text-xl font-bold text-navy text-center mb-2">{d.orders.deleteConfirm.title}</p>
              <p className="text-sm text-muted text-center mb-6">
                Order <span className="font-semibold text-navy">{deleteId}</span> {d.orders.deleteConfirm.message}
              </p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)}
                  className="flex-1 py-3 rounded-xl border border-navy/20 text-sm font-semibold text-navy hover:bg-navy/[0.04] transition-colors">
                  {d.orders.deleteConfirm.cancel}
                </button>
                <button onClick={() => handleDelete(deleteId)}
                  className="flex-1 py-3 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors shadow-sm">
                  {d.orders.deleteConfirm.deleteBtn}
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* ── Modify Order Modal ──────────────────────────────────────────── */}
      <AnimatePresence>
        {modifyOrder && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-navy/40 backdrop-blur-sm z-[300] flex items-center justify-center p-4"
            onClick={() => setModifyOrder(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="w-full max-w-sm bg-cream rounded-3xl shadow-[0_24px_80px_rgba(0,29,57,0.22)] p-8"
              onClick={e => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted mb-0.5">Modify order</p>
                  <p className="font-display font-bold text-navy text-lg">{modifyOrder.id}</p>
                </div>
                <button
                  onClick={() => setModifyOrder(null)}
                  className="w-8 h-8 rounded-xl bg-navy/8 hover:bg-navy/15 flex items-center justify-center text-navy/50 hover:text-navy transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Order info */}
              <div className="bg-white/50 border border-white/70 rounded-2xl p-4 mb-5">
                <div className="flex items-center gap-2 mb-2">
                  {STATUS_CONFIG[modifyOrder.status].icon}
                  <span className={`text-xs font-semibold ${STATUS_CONFIG[modifyOrder.status].color}`}>
                    {STATUS_CONFIG[modifyOrder.status].label}
                  </span>
                  <span className="text-xs text-muted ml-auto">{modifyOrder.date}</span>
                </div>
                <p className="text-sm font-bold text-navy">{modifyOrder.total}</p>
                <p className="text-xs text-muted mt-0.5">{modifyOrder.items.length} item{modifyOrder.items.length !== 1 ? 's' : ''}</p>
              </div>

              {/* Cancel action */}
              <div className="bg-red-50/60 border border-red-100 rounded-2xl p-4 mb-5">
                <p className="text-sm font-semibold text-navy mb-1">Cancel this order</p>
                <p className="text-xs text-muted mb-3">Once cancelled, this action cannot be undone. Any payment hold will be released within 3–5 business days.</p>
                <button
                  disabled={cancelling}
                  onClick={async () => {
                    setCancelling(true)
                    const ok = await cancelOrder(modifyOrder.dbId)
                    setCancelling(false)
                    if (ok) {
                      setOrders(prev => prev.map(o =>
                        o.dbId === modifyOrder.dbId ? { ...o, status: 'cancelled' as OrderStatus } : o
                      ))
                      showToast('Order cancelled successfully.')
                    } else {
                      showToast('Could not cancel the order. Please try again.', 'error')
                    }
                    setModifyOrder(null)
                  }}
                  className="w-full py-2.5 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors shadow-sm disabled:opacity-60"
                >
                  {cancelling ? 'Cancelling…' : 'Yes, cancel my order'}
                </button>
              </div>

              <button
                onClick={() => setModifyOrder(null)}
                className="w-full py-2.5 rounded-xl border border-navy/20 text-sm font-semibold text-navy hover:bg-navy/[0.04] transition-colors"
              >
                Keep my order
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
