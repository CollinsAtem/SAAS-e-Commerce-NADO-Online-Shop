'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X, MapPin, User, Package, CreditCard, ChevronRight,
  Smartphone, Truck, Clock, ArrowLeft, FileText, Search,
} from 'lucide-react'
import { getAdminOrders, getOrderDetail, updateOrderStatus } from '../actions'
import { generateInvoiceHTML } from './invoice-html'
import { useAdminLang } from '../lang-context'
import { t } from '../i18n'
import type { Lang } from '../lang-context'

type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'

const STATUSES: OrderStatus[] = ['pending', 'processing', 'shipped', 'delivered', 'cancelled']

const STATUS_COLORS: Record<OrderStatus, string> = {
  pending:    'bg-amber-100 text-amber-700 border-amber-200',
  processing: 'bg-blue-100 text-blue-700 border-blue-200',
  shipped:    'bg-sky-100 text-sky-700 border-sky-200',
  delivered:  'bg-emerald-100 text-emerald-700 border-emerald-200',
  cancelled:  'bg-red-100 text-red-500 border-red-200',
}

const PAYMENT_LABELS_EN: Record<string, string> = {
  card: 'Credit / Debit Card', mtn: 'MTN Mobile Money',
  orange: 'Orange Money', paypal: 'PayPal', pod: 'Pay on Delivery',
}
const PAYMENT_LABELS_FR: Record<string, string> = {
  card: 'Carte Bancaire', mtn: 'MTN Mobile Money',
  orange: 'Orange Money', paypal: 'PayPal', pod: 'Paiement à la livraison',
}

type Order = {
  id: number; created_at: string; status: OrderStatus; total: number
  shipping_address: Record<string, string> | null
  profiles: { full_name: string | null } | null
  user_id: string | null
}

type OrderDetailData = {
  id: number; created_at: string; status: OrderStatus
  total: number; subtotal: number; shipping_cost: number; tax: number
  shipping_address: Record<string, string> | null
  payment_method: string | null
  profile: { full_name: string | null; phone: string | null } | null
  items: {
    id: number; qty: number; price_at_purchase: number
    product: { id: number; name: string; image_url: string } | null
  }[]
}

const fmt = (n: number) => Number(n).toLocaleString('fr-CM') + ' FCFA'

function printInvoice(detail: OrderDetailData, lang: Lang) {
  const win = window.open('', '_blank')
  if (!win) {
    alert(lang === 'fr'
      ? 'Veuillez autoriser les popups pour générer la facture.'
      : 'Please allow popups to generate the invoice.')
    return
  }
  win.document.write(generateInvoiceHTML(detail, lang))
  win.document.close()
  win.focus()
}

export default function AdminOrdersPage() {
  const { lang } = useAdminLang()
  const tr = t(lang)

  const [orders, setOrders]       = useState<Order[]>([])
  const [loading, setLoading]     = useState(true)
  const [error, setError]         = useState('')
  const [updating, setUpdating]   = useState<number | null>(null)
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const [detail, setDetail]       = useState<OrderDetailData | null>(null)
  const [detailLoading, setDetailLoading] = useState(false)
  const [search, setSearch]       = useState('')
  const [filterStatus, setFilterStatus] = useState<OrderStatus | 'all'>('all')
  const [filterDate, setFilterDate] = useState<'all' | '7d' | '30d' | '90d'>('all')

  const load = async () => {
    setLoading(true); setError('')
    try { setOrders(await getAdminOrders()) }
    catch (e: any) { setError(e.message ?? 'Failed to load orders') }
    finally { setLoading(false) }
  }

  useEffect(() => { load() }, [])

  useEffect(() => {
    if (!selectedId) { setDetail(null); return }
    setDetailLoading(true)
    getOrderDetail(selectedId)
      .then(setDetail)
      .catch(() => setDetail(null))
      .finally(() => setDetailLoading(false))
  }, [selectedId])

  const changeStatus = async (id: number, status: OrderStatus) => {
    setUpdating(id)
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o))
    if (detail?.id === id) setDetail(d => d ? { ...d, status } : d)
    try { await updateOrderStatus(id, status) } catch {}
    setUpdating(null)
  }

  const statusLabel = (s: OrderStatus) =>
    tr.orders.statuses[s] ?? s

  const now = Date.now()
  const DATE_CUTOFFS = { '7d': 7, '30d': 30, '90d': 90 }
  const filteredOrders = orders.filter(o => {
    const matchSearch = !search ||
      (o.profiles?.full_name ?? '').toLowerCase().includes(search.toLowerCase()) ||
      String(o.id).includes(search)
    const matchStatus = filterStatus === 'all' || o.status === filterStatus
    const matchDate   = filterDate === 'all' ||
      (now - new Date(o.created_at).getTime()) < DATE_CUTOFFS[filterDate] * 86_400_000
    return matchSearch && matchStatus && matchDate
  })

  return (
    <div className="max-w-[1400px]">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-4">
          {selectedId && (
            <button
              onClick={() => setSelectedId(null)}
              className="lg:hidden flex items-center gap-1.5 text-sm text-slate-500 hover:text-slate-800 transition-colors"
            >
              <ArrowLeft size={15} /> {lang === 'fr' ? 'Retour' : 'Back'}
            </button>
          )}
          <div>
            <h2 className="text-2xl font-bold text-gray-900">{tr.orders.title}</h2>
            <p className="text-sm text-gray-500 mt-0.5">
              {filteredOrders.length !== orders.length
                ? `${filteredOrders.length} / ${orders.length} ${lang === 'fr' ? 'commandes' : 'orders'}`
                : `${orders.length} ${lang === 'fr' ? 'commandes au total' : 'total orders'}`}
            </p>
          </div>
        </div>

        {/* Filter bar */}
        <div className="flex flex-wrap gap-2 items-center">
          {/* Search */}
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder={lang === 'fr' ? 'Nom ou ID…' : 'Name or ID…'}
              className="pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#7BBDE8]/50 w-40"
            />
          </div>
          {/* Status filter */}
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value as OrderStatus | 'all')}
            className="py-2 pl-3 pr-8 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#7BBDE8]/50 text-gray-600"
          >
            <option value="all">{lang === 'fr' ? 'Tous les statuts' : 'All Statuses'}</option>
            {STATUSES.map(s => <option key={s} value={s}>{statusLabel(s)}</option>)}
          </select>
          {/* Date filter */}
          <select
            value={filterDate}
            onChange={e => setFilterDate(e.target.value as 'all' | '7d' | '30d' | '90d')}
            className="py-2 pl-3 pr-8 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#7BBDE8]/50 text-gray-600"
          >
            <option value="all">{lang === 'fr' ? 'Toutes les dates' : 'All Time'}</option>
            <option value="7d">{lang === 'fr' ? '7 derniers jours' : 'Last 7 days'}</option>
            <option value="30d">{lang === 'fr' ? '30 derniers jours' : 'Last 30 days'}</option>
            <option value="90d">{lang === 'fr' ? '90 derniers jours' : 'Last 90 days'}</option>
          </select>
          {/* Clear */}
          {(search || filterStatus !== 'all' || filterDate !== 'all') && (
            <button
              onClick={() => { setSearch(''); setFilterStatus('all'); setFilterDate('all') }}
              className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-500 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <X size={12} /> {lang === 'fr' ? 'Effacer' : 'Clear'}
            </button>
          )}
        </div>
      </div>

      {error && (
        <div className="mb-4 bg-red-50 border border-red-200 text-red-700 text-sm rounded-2xl px-5 py-4">
          <p className="font-semibold">{lang === 'fr' ? 'Erreur de chargement' : 'Failed to load orders'}</p>
          <p className="text-red-500 text-xs font-mono mt-0.5">{error}</p>
        </div>
      )}

      <div className="flex gap-5 items-start">

        {/* Orders table */}
        <div className={`flex-1 min-w-0 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden ${selectedId ? 'hidden lg:block' : ''}`}>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                  <th className="px-5 py-3 text-left">{tr.orders.id}</th>
                  <th className="px-5 py-3 text-left">{tr.orders.date}</th>
                  <th className="px-5 py-3 text-left">{tr.orders.customer}</th>
                  <th className="px-5 py-3 text-left hidden md:table-cell">{tr.orders.total}</th>
                  <th className="px-5 py-3 text-left">{tr.orders.status}</th>
                  <th className="px-5 py-3 text-left"></th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {loading ? (
                  [...Array(5)].map((_, i) => (
                    <tr key={i}>
                      <td colSpan={6} className="px-5 py-3">
                        <div className="h-8 bg-gray-100 rounded-xl animate-pulse" />
                      </td>
                    </tr>
                  ))
                ) : filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="px-5 py-16 text-center">
                      <Package size={32} className="text-gray-200 mx-auto mb-3" />
                      <p className="text-gray-400 text-sm">{tr.orders.noOrders}</p>
                    </td>
                  </tr>
                ) : filteredOrders.map((o, i) => (
                  <motion.tr
                    key={o.id}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.22, delay: i * 0.035, ease: 'easeOut' }}
                    onClick={() => setSelectedId(o.id === selectedId ? null : o.id)}
                    className={`cursor-pointer transition-colors ${
                      selectedId === o.id
                        ? 'bg-[#001D39]/5 border-l-2 border-[#7BBDE8]'
                        : 'hover:bg-gray-50/60'
                    }`}
                  >
                    <td className="px-5 py-4 font-mono text-xs text-gray-700 font-semibold">
                      ND-{String(o.id).slice(-8)}
                    </td>
                    <td className="px-5 py-4 text-gray-500 text-xs">
                      {new Date(o.created_at).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                    </td>
                    <td className="px-5 py-4 text-gray-800 font-medium text-sm">
                      {o.profiles?.full_name ?? (lang === 'fr' ? 'Invité' : 'Guest')}
                    </td>
                    <td className="px-5 py-4 font-semibold text-gray-900 hidden md:table-cell">
                      {fmt(o.total)}
                    </td>
                    <td className="px-5 py-4">
                      <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold border capitalize ${STATUS_COLORS[o.status] ?? 'bg-gray-100 text-gray-500'}`}>
                        {statusLabel(o.status)}
                      </span>
                    </td>
                    <td className="px-4 py-4 text-right">
                      <ChevronRight size={14} className={`text-gray-300 transition-transform ${selectedId === o.id ? 'rotate-90 text-[#7BBDE8]' : ''}`} />
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Detail panel */}
        <AnimatePresence>
          {selectedId && (
            <motion.div
              key="detail"
              initial={{ opacity: 0, x: 32 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 32 }}
              transition={{ type: 'spring', stiffness: 340, damping: 32, mass: 0.8 }}
              className="w-full lg:w-[420px] xl:w-[460px] shrink-0 bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
            >
              {detailLoading || !detail ? (
                <div className="p-6 space-y-4">
                  {[80, 120, 200, 80].map((h, i) => (
                    <div key={i} className="bg-gray-100 rounded-xl animate-pulse" style={{ height: h }} />
                  ))}
                </div>
              ) : (
                <DetailPanel
                  detail={detail}
                  updating={updating}
                  lang={lang}
                  onClose={() => setSelectedId(null)}
                  onStatusChange={changeStatus}
                  onInvoice={() => printInvoice(detail, lang)}
                />
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}

function DetailPanel({
  detail, updating, lang, onClose, onStatusChange, onInvoice,
}: {
  detail: OrderDetailData
  updating: number | null
  lang: Lang
  onClose: () => void
  onStatusChange: (id: number, status: OrderStatus) => void
  onInvoice: () => void
}) {
  const tr = t(lang)
  const payLabels = lang === 'fr' ? PAYMENT_LABELS_FR : PAYMENT_LABELS_EN
  const addr = detail.shipping_address ?? {}
  const customerName  = addr.firstName && addr.lastName ? `${addr.firstName} ${addr.lastName}` : (detail.profile?.full_name ?? (lang === 'fr' ? 'Invité' : 'Guest'))
  const customerPhone = addr.phone || detail.profile?.phone || '—'
  const customerEmail = addr.email || '—'
  const deliveryLine1 = addr.address || '—'
  const deliveryLine2 = [addr.region, addr.zip].filter(Boolean).join(', ') || '—'

  const statusLabel = (s: OrderStatus) => tr.orders.statuses[s] ?? s

  return (
    <div className="flex flex-col h-full max-h-[calc(100vh-140px)] overflow-y-auto">

      {/* Header */}
      <div className="flex items-start justify-between px-6 py-5 border-b border-gray-100 sticky top-0 bg-white z-10">
        <div>
          <p className="text-xs font-mono text-gray-400 mb-0.5">ND-{String(detail.id).slice(-8)}</p>
          <p className="text-sm font-bold text-gray-900">{tr.orders.orderDetails}</p>
          <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
            <Clock size={11} />
            {new Date(detail.created_at).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'long', year: 'numeric' })}
            {' · '}
            {new Date(detail.created_at).toLocaleTimeString(lang === 'fr' ? 'fr-FR' : 'en-GB', { hour: '2-digit', minute: '2-digit' })}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0 mt-0.5">
          {detail.status === 'delivered' && (
            <button
              onClick={onInvoice}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#001D39] text-white text-xs font-semibold hover:bg-[#0A4174] transition-colors"
            >
              <FileText size={12} />
              {tr.orders.invoicePdfBtn}
            </button>
          )}
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
          >
            <X size={14} />
          </button>
        </div>
      </div>

      <div className="px-6 py-5 space-y-5">

        {/* Status */}
        <div className="flex items-center gap-3 p-3.5 bg-gray-50 rounded-xl">
          <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{tr.orders.status}</span>
          <select
            value={detail.status}
            disabled={updating === detail.id}
            onChange={e => onStatusChange(detail.id, e.target.value as OrderStatus)}
            className={`ml-auto text-[11px] font-semibold px-3 py-1.5 rounded-full border cursor-pointer focus:outline-none disabled:opacity-60 transition-colors ${STATUS_COLORS[detail.status]}`}
          >
            {STATUSES.map(s => (
              <option key={s} value={s} className="bg-white text-gray-700">{statusLabel(s)}</option>
            ))}
          </select>
        </div>

        {/* Customer */}
        <Section icon={<User size={14} />} title={tr.orders.customer_lbl}>
          <Row label={lang === 'fr' ? 'Nom' : 'Name'}  value={customerName} />
          <Row label={tr.orders.phone} value={customerPhone} />
          <Row label="Email" value={customerEmail} mono />
        </Section>

        {/* Delivery address */}
        <Section icon={<MapPin size={14} />} title={tr.orders.deliveryAddr}>
          <Row label={lang === 'fr' ? 'Adresse' : 'Address'} value={deliveryLine1} />
          <Row label={lang === 'fr' ? 'Région' : 'Region'}   value={deliveryLine2} />
          <Row label={lang === 'fr' ? 'Pays' : 'Country'}    value={lang === 'fr' ? 'Cameroun' : 'Cameroon'} />
        </Section>

        {/* Payment */}
        <Section icon={<CreditCard size={14} />} title={tr.orders.paymentMethod}>
          <div className="flex items-center gap-2 mt-1">
            {detail.payment_method === 'mtn' && <Smartphone size={14} className="text-yellow-500" />}
            {detail.payment_method === 'orange' && <Smartphone size={14} className="text-orange-500" />}
            {detail.payment_method === 'pod' && <Truck size={14} className="text-green-600" />}
            {(detail.payment_method === 'card' || detail.payment_method === 'paypal') && <CreditCard size={14} className="text-blue-500" />}
            <span className="text-sm font-medium text-gray-800">
              {payLabels[detail.payment_method ?? ''] ?? detail.payment_method ?? '—'}
            </span>
          </div>
        </Section>

        {/* Order items */}
        <Section icon={<Package size={14} />} title={`${tr.orders.items} (${detail.items.length})`}>
          <div className="space-y-2.5 mt-1">
            {detail.items.length === 0 ? (
              <p className="text-xs text-gray-400">{lang === 'fr' ? 'Aucun article' : 'No items found'}</p>
            ) : detail.items.map(item => (
              <div key={item.id} className="flex items-center gap-3 p-2.5 bg-gray-50 rounded-xl">
                <div className="w-10 h-10 rounded-lg bg-white border border-gray-100 flex items-center justify-center shrink-0 overflow-hidden">
                  {item.product?.image_url ? (
                    <Image
                      src={item.product.image_url}
                      alt={item.product.name}
                      width={40}
                      height={40}
                      className="object-contain w-full h-full p-0.5"
                    />
                  ) : (
                    <Package size={14} className="text-gray-300" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-semibold text-gray-800 truncate">
                    {item.product?.name ?? `Product #${item.id}`}
                  </p>
                  <p className="text-[11px] text-gray-400">
                    {fmt(item.price_at_purchase)} × {item.qty}
                  </p>
                </div>
                <p className="text-xs font-bold text-gray-900 shrink-0">
                  {fmt(item.price_at_purchase * item.qty)}
                </p>
              </div>
            ))}
          </div>
        </Section>

        {/* Financial summary */}
        <div className="border-t border-gray-100 pt-4 space-y-2">
          <SummaryRow label={tr.orders.subtotal}  value={fmt(detail.subtotal)} />
          <SummaryRow label={tr.orders.shipping}  value={fmt(detail.shipping_cost)} />
          <SummaryRow label={tr.orders.tax}       value={fmt(detail.tax)} />
          <div className="flex items-center justify-between pt-2 border-t border-gray-100">
            <span className="text-sm font-bold text-gray-900">{tr.orders.orderTotal}</span>
            <span className="text-base font-extrabold text-[#001D39]">{fmt(detail.total)}</span>
          </div>
        </div>

      </div>
    </div>
  )
}

function Section({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-1.5 mb-2.5">
        <span className="text-gray-400">{icon}</span>
        <h4 className="text-xs font-bold text-gray-500 uppercase tracking-wider">{title}</h4>
      </div>
      {children}
    </div>
  )
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-start justify-between gap-4 py-1.5 border-b border-gray-50 last:border-0">
      <span className="text-xs text-gray-400 shrink-0">{label}</span>
      <span className={`text-xs font-medium text-gray-800 text-right ${mono ? 'font-mono' : ''}`}>{value}</span>
    </div>
  )
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-gray-500">{label}</span>
      <span className="text-xs font-semibold text-gray-800">{value}</span>
    </div>
  )
}
