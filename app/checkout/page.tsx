'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronRight, Shield, Lock, RotateCcw, Check, CreditCard,
  Smartphone, User, MapPin, Package, CheckCircle,
} from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import AuthModal from '@/components/auth/AuthModal'
import { useCart } from '@/lib/cart-context'
import { useLanguage } from '@/lib/language-context'
import { useAuth } from '@/lib/auth-context'
import { getCartProducts } from '@/app/cart/actions'
import { placeOrder } from './actions'

type DBProduct = { id: number; name: string; brand: string; price_fcfa: number; image_url: string; alt: string }

const TAX_RATE = 0.05

type Step = 'shipping' | 'payment' | 'summary' | 'confirmation'
type PaymentMethod = 'card' | 'mtn' | 'orange' | 'paypal' | 'pod'
type ShippingMethod = 'standard' | 'express' | 'nextday'

interface ShippingForm {
  firstName: string; lastName: string; address: string
  email: string; zip: string; region: string; phone: string
}

const CAMEROON_CITIES: { region: string; regionFR: string; cities: string[] }[] = [
  { region: 'Centre',    regionFR: 'Centre',        cities: ['Yaoundé', 'Obala', 'Mbalmayo', 'Eseka'] },
  { region: 'Littoral',  regionFR: 'Littoral',      cities: ['Douala', 'Nkongsamba', 'Édéa'] },
  { region: 'West',      regionFR: 'Ouest',          cities: ['Bafoussam', 'Dschang', 'Foumban', 'Mbouda'] },
  { region: 'North West',regionFR: 'Nord-Ouest',     cities: ['Bamenda', 'Kumbo', 'Wum'] },
  { region: 'South West',regionFR: 'Sud-Ouest',      cities: ['Buea', 'Limbe', 'Kumba'] },
  { region: 'Adamawa',   regionFR: 'Adamaoua',       cities: ['Ngaoundéré', 'Meiganga', 'Tibati'] },
  { region: 'North',     regionFR: 'Nord',           cities: ['Garoua', 'Guider', 'Figuil'] },
  { region: 'Far North', regionFR: 'Extrême-Nord',   cities: ['Maroua', 'Kousseri', 'Mokolo'] },
  { region: 'East',      regionFR: 'Est',            cities: ['Bertoua', 'Batouri', 'Abong-Mbang'] },
  { region: 'South',     regionFR: 'Sud',            cities: ['Ebolowa', 'Kribi', 'Sangmélima'] },
]

const STEP_ORDER: Step[] = ['shipping', 'payment', 'summary', 'confirmation']

// Payment method logos (SVG inline)
function IconMTN() {
  return (
    <svg width="28" height="20" viewBox="0 0 60 40" fill="none" aria-hidden>
      <rect width="60" height="40" rx="6" fill="#FFCC00"/>
      <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#000">MTN</text>
    </svg>
  )
}
function IconOrange() {
  return (
    <Image
      src="/images/logo/orange-money-seeklogo.png"
      alt="Orange Money"
      width={40}
      height={28}
      className="object-contain rounded shrink-0"
    />
  )
}
function IconPOD() {
  return (
    <svg width="36" height="26" viewBox="0 0 80 56" fill="none" aria-hidden>
      <rect width="80" height="56" rx="8" fill="#F0FDF4" stroke="#86EFAC" strokeWidth="1.5"/>
      {/* Head */}
      <circle cx="22" cy="14" r="6" fill="#16A34A"/>
      {/* Body */}
      <path d="M22 20 L22 34" stroke="#16A34A" strokeWidth="3" strokeLinecap="round"/>
      {/* Right arm — extended forward holding box */}
      <path d="M22 25 L36 23" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Left arm */}
      <path d="M22 25 L14 29" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Legs */}
      <path d="M22 34 L17 44" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M22 34 L27 44" stroke="#16A34A" strokeWidth="2.5" strokeLinecap="round"/>
      {/* Package */}
      <rect x="36" y="16" width="20" height="16" rx="3" fill="#16A34A"/>
      <line x1="36" y1="24" x2="56" y2="24" stroke="#86EFAC" strokeWidth="1.2"/>
      <line x1="46" y1="16" x2="46" y2="32" stroke="#86EFAC" strokeWidth="1.2"/>
      {/* Motion lines */}
      <path d="M60 22 L66 20" stroke="#86EFAC" strokeWidth="1.5" strokeLinecap="round"/>
      <path d="M60 28 L68 28" stroke="#86EFAC" strokeWidth="1.5" strokeLinecap="round"/>
    </svg>
  )
}
function IconMastercard() {
  return (
    <svg width="28" height="20" viewBox="0 0 60 40" fill="none" aria-hidden>
      <rect width="60" height="40" rx="6" fill="#fff" stroke="#e5e5e5"/>
      <circle cx="23" cy="20" r="10" fill="#EB001B"/>
      <circle cx="37" cy="20" r="10" fill="#F79E1B"/>
      <path d="M30 12.7A10 10 0 0 1 37 20a10 10 0 0 1-7 7.3A10 10 0 0 1 23 20a10 10 0 0 1 7-7.3z" fill="#FF5F00"/>
    </svg>
  )
}
function IconPayPal() {
  return (
    <svg width="28" height="20" viewBox="0 0 60 40" fill="none" aria-hidden>
      <rect width="60" height="40" rx="6" fill="#fff" stroke="#e5e5e5"/>
      <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#003087">Pay</text>
      <text x="50%" y="58%" dominantBaseline="middle" textAnchor="middle" fontSize="10" fontWeight="bold" fill="#009cde" dx="13">Pal</text>
    </svg>
  )
}

const stepIndex = (s: Step) => STEP_ORDER.indexOf(s)

export default function CheckoutPage() {
  const { items, clearCart } = useCart()
  const { d, lang } = useLanguage()
  const { user } = useAuth()
  const [productMap, setProductMap] = useState<Record<number, DBProduct>>({})

  useEffect(() => {
    if (items.length === 0) return
    const ids = items.map(i => i.id)
    getCartProducts(ids).then(data => {
      setProductMap(Object.fromEntries(data.map((p: DBProduct) => [p.id, p])))
    })
  }, [items])

  const [step, setStep] = useState<Step>('shipping')
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('card')
  const [shippingMethod, setShippingMethod] = useState<ShippingMethod>('standard')
  const [authOpen, setAuthOpen] = useState(false)
  const [shipping, setShipping] = useState<ShippingForm>({
    firstName: '', lastName: '', address: '',
    email: '', zip: '', region: '', phone: '',
  })
  const [card, setCard] = useState({ number: '', expiry: '', cvc: '', name: '' })
  const [mobilePhone, setMobilePhone] = useState('')
  const [confirmedOrderId, setConfirmedOrderId] = useState('ND-' + Date.now().toString().slice(-8))
  const [confirmedTotal, setConfirmedTotal] = useState(0)
  type SnapshotItem = { id: number; qty: number; product: DBProduct }
  const [confirmedItems, setConfirmedItems] = useState<SnapshotItem[]>([])

  const cartItems = items
    .map(item => ({ ...item, product: productMap[item.id] as DBProduct | undefined }))
    .filter(i => i.product != null)

  const subtotal = cartItems.reduce((s, { product, qty }) => s + product!.price_fcfa * qty, 0)
  const shippingCost =
    shippingMethod === 'standard' ? (subtotal >= 50000 ? 0 : 1750) :
    shippingMethod === 'express' ? 3250 : 6000
  const tax = Math.round(subtotal * TAX_RATE)
  const total = subtotal + shippingCost + tax
  const fmt = (n: number) => n.toLocaleString('fr-FR') + ' FCFA'

  const addBusinessDays = (start: Date, days: number) => {
    const d = new Date(start)
    let added = 0
    while (added < days) {
      d.setDate(d.getDate() + 1)
      const dow = d.getDay()
      if (dow !== 0 && dow !== 6) added++
    }
    return d
  }
  const today = new Date()
  const fmtDate = (d: Date) =>
    d.toLocaleDateString(lang === 'FR' ? 'fr-FR' : 'en-US', { month: 'short', day: 'numeric' })
  const deliveryRanges: Record<ShippingMethod, string> = {
    standard: `${fmtDate(addBusinessDays(today, 5))} – ${fmtDate(addBusinessDays(today, 7))}`,
    express:  `${fmtDate(addBusinessDays(today, 2))} – ${fmtDate(addBusinessDays(today, 3))}`,
    nextday:  fmtDate(addBusinessDays(today, 1)),
  }
  const SHIPPING_OPTIONS: { key: ShippingMethod; label: string; desc: string; cost: number }[] = [
    {
      key: 'standard',
      label: lang === 'FR' ? 'Livraison standard' : 'Standard Delivery',
      desc:  lang === 'FR' ? '5–7 jours ouvrables' : '5–7 business days',
      cost:  subtotal >= 50000 ? 0 : 1750,
    },
    {
      key: 'express',
      label: lang === 'FR' ? 'Livraison express' : 'Express Delivery',
      desc:  lang === 'FR' ? '2–3 jours ouvrables' : '2–3 business days',
      cost:  3250,
    },
    {
      key: 'nextday',
      label: lang === 'FR' ? 'Livraison le lendemain' : 'Next Day Delivery',
      desc:  lang === 'FR' ? '1 jour ouvrable' : '1 business day',
      cost:  6000,
    },
  ]

  const paymentLabels: Record<PaymentMethod, string> = {
    card: d.checkout.payment.methods.card,
    mtn: d.checkout.payment.methods.mtn,
    orange: d.checkout.payment.methods.orange,
    paypal: d.checkout.payment.methods.paypal,
    pod: d.checkout.payment.methods.pod,
  }

  const handlePlaceOrder = async () => {
    // Snapshot BEFORE clearing cart — cartItems becomes empty after clearCart()
    const snapshotTotal = total
    const snapshotItems = cartItems.filter(ci => ci.product != null) as SnapshotItem[]

    if (user) {
      const orderId = await placeOrder({
        userId: user.id,
        shippingAddress: {
          firstName: shipping.firstName, lastName: shipping.lastName,
          address: shipping.address, region: shipping.region,
          zip: shipping.zip, phone: shipping.phone, email: shipping.email,
          country: lang === 'FR' ? 'Cameroun' : 'Cameroon',
        },
        paymentMethod,
        subtotal,
        shippingCost,
        tax,
        total,
        items: snapshotItems.map(ci => ({
          productId: ci.id,
          qty: ci.qty,
          price: ci.product.price_fcfa,
        })),
      })
      if (orderId) setConfirmedOrderId('ND-' + String(orderId).slice(-8))
    }

    setConfirmedTotal(snapshotTotal)
    setConfirmedItems(snapshotItems)
    clearCart()
    setStep('confirmation')
  }

  const currentStepIndex = stepIndex(step)

  return (
    <>
      <Navbar />
      <main className="bg-cream min-h-screen">

        {/* Background blobs */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div className="absolute -top-48 -right-48 w-[820px] h-[820px] rounded-full opacity-[0.18] blur-[100px]"
            style={{ background: 'radial-gradient(circle, #7BBDE8 0%, #5ba8d8 35%, transparent 70%)' }} />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge pt-28 pb-20">

          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-muted mb-8">
            <Link href="/" className="hover:text-navy transition-colors">Home</Link>
            <ChevronRight size={11} className="text-muted-light" />
            <Link href="/cart" className="hover:text-navy transition-colors">{d.cart.title}</Link>
            <ChevronRight size={11} className="text-muted-light" />
            <span className="text-navy font-medium">{d.checkout.secureCheckout}</span>
          </div>

          {/* Progress stepper */}
          {step !== 'confirmation' && (
            <div className="flex items-center justify-center gap-0 mb-12 max-w-lg mx-auto">
              {(['shipping', 'payment', 'summary'] as Step[]).map((s, idx) => {
                const done = stepIndex(s) < currentStepIndex
                const active = s === step
                return (
                  <div key={s} className="flex items-center flex-1 last:flex-none">
                    <div className="flex flex-col items-center gap-1.5">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all text-xs font-bold ${
                        done ? 'bg-navy border-navy text-cream' :
                        active ? 'bg-navy border-navy text-cream shadow-[0_0_0_4px_rgba(0,29,57,0.12)]' :
                        'bg-white border-muted-light text-muted-light'
                      }`}>
                        {done ? <Check size={13} /> : idx + 1}
                      </div>
                      <p className={`text-[10px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap ${
                        active ? 'text-navy' : done ? 'text-navy/50' : 'text-muted-light'
                      }`}>{d.checkout.steps[idx + 1]}</p>
                    </div>
                    {idx < 2 && (
                      <div className={`flex-1 h-0.5 mx-2 mb-5 rounded-full transition-all ${
                        stepIndex(s) < currentStepIndex - 1 ? 'bg-navy' : 'bg-muted-light/40'
                      }`} />
                    )}
                  </div>
                )
              })}
            </div>
          )}

          {/* ── Confirmation step (full width) ──────────────────────── */}
          <AnimatePresence mode="wait">
            {step === 'confirmation' && (
              <motion.div key="confirm"
                initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
                className="max-w-2xl mx-auto"
              >
                {/* Success icon */}
                <div className="text-center mb-10">
                  <motion.div
                    initial={{ scale: 0 }} animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20, delay: 0.15 }}
                    className="w-20 h-20 rounded-full bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center mx-auto mb-5"
                  >
                    <CheckCircle size={36} className="text-emerald-500" />
                  </motion.div>
                  <h1 className="font-display text-3xl md:text-4xl font-bold text-navy mb-2">{d.checkout.confirmation.title}</h1>
                  <p className="text-sm text-muted">{d.checkout.confirmation.subtitle}</p>
                </div>

                {/* Order meta */}
                <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_12px_56px_rgba(10,18,35,0.10),inset_0_1px_0_rgba(255,255,255,0.85)] p-6 mb-5">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-5 mb-6">
                    {[
                      { icon: <Package size={15} className="text-sky-blue" />, label: d.checkout.confirmation.orderId, value: confirmedOrderId },
                      { icon: <CheckCircle size={15} className="text-sky-blue" />, label: d.checkout.confirmation.date, value: new Date().toLocaleDateString('fr-FR') },
                      { icon: <CreditCard size={15} className="text-sky-blue" />, label: d.checkout.confirmation.paymentMethod, value: paymentLabels[paymentMethod] },
                      { icon: <MapPin size={15} className="text-sky-blue" />, label: d.checkout.confirmation.address, value: `${shipping.region || 'Yaoundé'}, ${lang === 'FR' ? 'Cameroun' : 'Cameroon'}` },
                    ].map(({ icon, label, value }) => (
                      <div key={label}>
                        <div className="flex items-center gap-1.5 mb-1">{icon}<p className="text-[10px] font-bold uppercase tracking-[0.18em] text-muted">{label}</p></div>
                        <p className="text-sm font-semibold text-navy truncate">{value}</p>
                      </div>
                    ))}
                  </div>

                  <div className="h-px bg-navy/8 mb-5" />

                  {/* Items */}
                  <div className="flex flex-col gap-3 mb-5">
                    {confirmedItems.map(({ product, qty, id }) => (
                      <div key={id} className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-[#F0EBE3] overflow-hidden shrink-0">
                          <Image src={product.image_url} alt={product.alt} width={48} height={48}
                            className="object-contain p-1.5 mix-blend-darken w-full h-full" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-display font-bold text-sm text-navy truncate">{product.name}</p>
                          <p className="text-xs text-muted">×{qty}</p>
                        </div>
                        <p className="text-sm font-bold text-navy shrink-0">{fmt(product.price_fcfa * qty)}</p>
                      </div>
                    ))}
                  </div>

                  <div className="bg-navy rounded-2xl px-5 py-4 flex justify-between items-center">
                    <p className="text-sm font-semibold text-cream/70">{d.checkout.total}</p>
                    <p className="font-display font-bold text-cream text-lg">{fmt(confirmedTotal)}</p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <Link href="/" className="flex-1 py-4 rounded-xl border border-navy/20 text-sm font-semibold text-navy text-center hover:bg-navy/[0.04] transition-colors">
                    {d.checkout.confirmation.continueShopping}
                  </Link>
                  <Link href="/orders" className="flex-1 py-4 rounded-xl bg-navy text-cream text-sm font-semibold text-center hover:bg-deep-blue transition-colors shadow-sm">
                    {d.checkout.confirmation.trackOrder}
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Two-column layout for shipping/payment/summary ──────── */}
          {step !== 'confirmation' && (
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] xl:grid-cols-[1fr_400px] gap-8">

              {/* ── Left: form steps ───────────────────────────────── */}
              <div>
                <AnimatePresence mode="wait">

                  {/* STEP 1: Shipping */}
                  {step === 'shipping' && (
                    <motion.div key="shipping"
                      initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Guest note — only shown when not logged in */}
                      {!user && (
                        <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_8px_36px_rgba(10,18,35,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] p-5 mb-5 flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-sm text-navy">{d.checkout.guestTitle}</p>
                            <p className="text-xs text-muted mt-0.5">{d.checkout.guestSubtitle}</p>
                          </div>
                          <button
                            onClick={() => setAuthOpen(true)}
                            className="shrink-0 px-4 py-2 rounded-xl border border-navy/20 text-xs font-bold text-navy hover:bg-navy/[0.05] transition-colors"
                          >
                            {d.checkout.signIn}
                          </button>
                        </div>
                      )}

                      <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_8px_36px_rgba(10,18,35,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] p-6 md:p-8">
                        <h2 className="font-display text-xl font-bold text-navy mb-6">{d.checkout.shipping.title}</h2>

                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <CheckoutField label={d.checkout.shipping.firstName} value={shipping.firstName}
                            onChange={v => setShipping(s => ({ ...s, firstName: v }))} placeholder="Aissatou" />
                          <CheckoutField label={d.checkout.shipping.lastName} value={shipping.lastName}
                            onChange={v => setShipping(s => ({ ...s, lastName: v }))} placeholder="Keita" />
                        </div>
                        <div className="mb-4">
                          <CheckoutField label={d.checkout.shipping.address} value={shipping.address}
                            onChange={v => setShipping(s => ({ ...s, address: v }))} placeholder="Bastos, Rue 1234" full />
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <CheckoutField label={d.checkout.shipping.email} value={shipping.email}
                            onChange={v => setShipping(s => ({ ...s, email: v }))} placeholder="vous@exemple.com" type="email" />
                          <CheckoutField label={d.checkout.shipping.zip} value={shipping.zip}
                            onChange={v => setShipping(s => ({ ...s, zip: v }))} placeholder="00000" />
                        </div>
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          {/* Region / City dropdown */}
                          <div>
                            <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted mb-2">
                              {d.checkout.shipping.region}
                            </label>
                            <div className="relative">
                              <select
                                value={shipping.region}
                                onChange={e => setShipping(s => ({ ...s, region: e.target.value }))}
                                className="w-full bg-white/50 backdrop-blur-sm border border-white/70 rounded-xl px-4 py-3 text-sm text-navy focus:outline-none focus:ring-2 focus:ring-sky-blue/40 focus:border-sky-blue/50 transition-all appearance-none cursor-pointer"
                              >
                                <option value="" disabled>
                                  {lang === 'FR' ? 'Sélectionner...' : 'Select...'}
                                </option>
                                {CAMEROON_CITIES.map(({ region, regionFR, cities }) => (
                                  <optgroup key={region} label={lang === 'FR' ? regionFR : region}>
                                    {cities.map(city => (
                                      <option key={city} value={city}>{city}</option>
                                    ))}
                                  </optgroup>
                                ))}
                              </select>
                              <svg className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted pointer-events-none" width="12" height="12" viewBox="0 0 12 12" fill="none"><path d="M2 4l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            </div>
                          </div>
                          {/* Country — fixed */}
                          <div>
                            <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted mb-2">
                              {lang === 'FR' ? 'Pays' : 'Country'}
                            </label>
                            <div className="w-full bg-navy/[0.04] border border-white/70 rounded-xl px-4 py-3 text-sm font-semibold text-navy/60 select-none flex items-center gap-2">
                              <span>🇨🇲</span>
                              <span>{lang === 'FR' ? 'Cameroun' : 'Cameroon'}</span>
                            </div>
                          </div>
                        </div>
                        <div className="mb-6">
                          <CheckoutField label={d.checkout.shipping.phone} value={shipping.phone}
                            onChange={v => setShipping(s => ({ ...s, phone: v }))} placeholder="+237 6XX XXX XXX" full />
                        </div>

                        {/* Delivery method */}
                        <div className="mb-6">
                          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted mb-3">
                            {lang === 'FR' ? 'Mode de livraison' : 'Delivery Method'}
                          </p>
                          <div className="flex flex-col gap-2">
                            {SHIPPING_OPTIONS.map(({ key, label, desc, cost }) => (
                              <button
                                key={key}
                                type="button"
                                onClick={() => setShippingMethod(key)}
                                className={`flex items-center gap-3 px-4 py-3 rounded-2xl border-2 text-left transition-all ${
                                  shippingMethod === key
                                    ? 'border-navy bg-navy/[0.03]'
                                    : 'border-white/70 bg-white/30 hover:border-navy/20'
                                }`}
                              >
                                <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                  shippingMethod === key ? 'border-navy' : 'border-muted-light'
                                }`}>
                                  {shippingMethod === key && <div className="w-2 h-2 rounded-full bg-navy" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <p className="text-sm font-semibold text-navy">{label}</p>
                                  <p className="text-xs text-muted">
                                    {desc} · {lang === 'FR' ? 'Livraison estimée' : 'Est. delivery'} {deliveryRanges[key]}
                                  </p>
                                </div>
                                <span className={`text-sm font-bold shrink-0 ${cost === 0 ? 'text-emerald-600' : 'text-navy'}`}>
                                  {cost === 0 ? (lang === 'FR' ? 'Gratuit' : 'Free') : fmt(cost)}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>

                        <label className="flex items-center gap-3 cursor-pointer mb-6 select-none">
                          <input
                            type="checkbox"
                            className="w-4 h-4 rounded accent-navy cursor-pointer shrink-0"
                          />
                          <span className="text-sm text-navy/70">{d.checkout.shipping.saveInfo}</span>
                        </label>

                        <motion.button whileHover={{ scale: 1.012 }} whileTap={{ scale: 0.988 }}
                          onClick={() => user ? setStep('payment') : setAuthOpen(true)}
                          className="w-full bg-navy text-cream py-4 rounded-xl text-base font-bold tracking-wide hover:bg-deep-blue transition-colors shadow-[0_6px_24px_rgba(10,18,35,0.18)]"
                        >
                          {d.checkout.shipping.continue}
                        </motion.button>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 2: Payment */}
                  {step === 'payment' && (
                    <motion.div key="payment"
                      initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_8px_36px_rgba(10,18,35,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] p-6 md:p-8">
                        <h2 className="font-display text-xl font-bold text-navy mb-6">{d.checkout.payment.title}</h2>

                        {/* Method selector */}
                        <div className="flex flex-col gap-3 mb-6">
                          {([
                            { key: 'card' as PaymentMethod, label: d.checkout.payment.methods.card, icon: <IconMastercard /> },
                            { key: 'mtn' as PaymentMethod, label: d.checkout.payment.methods.mtn, icon: <IconMTN /> },
                            { key: 'orange' as PaymentMethod, label: d.checkout.payment.methods.orange, icon: <IconOrange /> },
                            { key: 'paypal' as PaymentMethod, label: d.checkout.payment.methods.paypal, icon: <IconPayPal /> },
                            { key: 'pod' as PaymentMethod, label: d.checkout.payment.methods.pod, icon: <IconPOD /> },
                          ]).map(({ key, label, icon }) => (
                            <button key={key} onClick={() => setPaymentMethod(key)}
                              className={`flex items-center gap-4 px-5 py-4 rounded-2xl border-2 text-left transition-all ${
                                paymentMethod === key
                                  ? 'border-navy bg-navy/[0.03] shadow-sm'
                                  : 'border-white/70 bg-white/30 hover:border-navy/20'
                              }`}
                            >
                              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                                paymentMethod === key ? 'border-navy' : 'border-muted-light'
                              }`}>
                                {paymentMethod === key && <div className="w-2.5 h-2.5 rounded-full bg-navy" />}
                              </div>
                              {icon}
                              <span className="text-sm font-semibold text-navy">{label}</span>
                            </button>
                          ))}
                        </div>

                        {/* Dynamic fields */}
                        <AnimatePresence mode="wait">
                          {paymentMethod === 'card' && (
                            <motion.div key="card-fields"
                              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                              className="flex flex-col gap-4 mb-6"
                            >
                              <CheckoutField label={d.checkout.payment.cardNumber} value={card.number}
                                onChange={v => setCard(c => ({ ...c, number: v }))} placeholder="1234 5678 9012 3456" full icon={<CreditCard size={13} />} />
                              <div className="grid grid-cols-2 gap-4">
                                <CheckoutField label={d.checkout.payment.expiry} value={card.expiry}
                                  onChange={v => setCard(c => ({ ...c, expiry: v }))} placeholder="MM/YY" />
                                <CheckoutField label={d.checkout.payment.cvc} value={card.cvc}
                                  onChange={v => setCard(c => ({ ...c, cvc: v }))} placeholder="123" />
                              </div>
                              <CheckoutField label={d.checkout.payment.nameOnCard} value={card.name}
                                onChange={v => setCard(c => ({ ...c, name: v }))} placeholder="Aissatou Keita" full icon={<User size={13} />} />
                            </motion.div>
                          )}
                          {(paymentMethod === 'mtn' || paymentMethod === 'orange') && (
                            <motion.div key="mobile-fields"
                              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                              className="mb-6"
                            >
                              <CheckoutField
                                label={`${paymentLabels[paymentMethod]} — ${d.checkout.payment.phoneNumber}`}
                                value={mobilePhone}
                                onChange={setMobilePhone}
                                placeholder="+237 6XX XXX XXX"
                                full
                                icon={<Smartphone size={13} />}
                              />
                              <p className="text-xs text-muted mt-2">
                                {paymentMethod === 'mtn'
                                  ? 'You will receive a push notification on your MTN line to confirm payment.'
                                  : 'You will receive a push notification on your Orange line to confirm payment.'}
                              </p>
                            </motion.div>
                          )}
                          {paymentMethod === 'paypal' && (
                            <motion.div key="paypal-note"
                              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                              className="bg-sky-blue/8 rounded-2xl px-4 py-4 mb-6 flex items-start gap-3"
                            >
                              <IconPayPal />
                              <p className="text-sm text-muted">{d.checkout.payment.paypalNote}</p>
                            </motion.div>
                          )}
                          {paymentMethod === 'pod' && (
                            <motion.div key="pod-note"
                              initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}
                              className="bg-emerald-50/60 border border-emerald-200/60 rounded-2xl px-4 py-4 mb-6 flex items-start gap-3"
                            >
                              <Check size={16} className="text-emerald-600 shrink-0 mt-0.5" />
                              <p className="text-sm text-emerald-800">{d.checkout.payment.podNote}</p>
                            </motion.div>
                          )}
                        </AnimatePresence>

                        <div className="flex gap-3">
                          <button onClick={() => setStep('shipping')}
                            className="flex-1 py-3.5 rounded-xl border border-navy/20 text-sm font-semibold text-navy hover:bg-navy/[0.04] transition-colors">
                            {d.checkout.payment.back}
                          </button>
                          <motion.button whileHover={{ scale: 1.012 }} whileTap={{ scale: 0.988 }}
                            onClick={() => setStep('summary')}
                            className="flex-[2] bg-navy text-cream py-3.5 rounded-xl font-bold text-sm hover:bg-deep-blue transition-colors shadow-[0_6px_24px_rgba(10,18,35,0.18)]"
                          >
                            {d.checkout.payment.continue}
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {/* STEP 3: Summary */}
                  {step === 'summary' && (
                    <motion.div key="summary"
                      initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_8px_36px_rgba(10,18,35,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] p-6 md:p-8">
                        <h2 className="font-display text-xl font-bold text-navy mb-6">{d.checkout.summary.title}</h2>

                        {/* Shipping summary */}
                        <div className="flex items-start gap-3 mb-4 p-4 rounded-2xl bg-white/50 border border-white/70">
                          <div className="w-8 h-8 rounded-xl bg-sky-blue/10 flex items-center justify-center shrink-0">
                            <MapPin size={14} className="text-sky-blue" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted mb-1">{d.checkout.summary.shippingTo}</p>
                            <p className="text-sm font-semibold text-navy">
                              {shipping.firstName} {shipping.lastName}
                            </p>
                            <p className="text-xs text-muted">{shipping.address || '—'}, {shipping.region || '—'}, {lang === 'FR' ? 'Cameroun' : 'Cameroon'}</p>
                          </div>
                        </div>

                        {/* Delivery method summary */}
                        <div className="flex items-center gap-3 mb-5 p-4 rounded-2xl bg-white/50 border border-white/70">
                          <div className="w-8 h-8 rounded-xl bg-sky-blue/10 flex items-center justify-center shrink-0">
                            <Package size={14} className="text-sky-blue" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted mb-1">
                              {lang === 'FR' ? 'Mode de livraison' : 'Delivery Method'}
                            </p>
                            <p className="text-sm font-semibold text-navy">
                              {SHIPPING_OPTIONS.find(o => o.key === shippingMethod)?.label}
                            </p>
                            <p className="text-xs text-muted">
                              {lang === 'FR' ? 'Livraison estimée' : 'Est. arrival'} {deliveryRanges[shippingMethod]}
                            </p>
                          </div>
                        </div>

                        {/* Payment summary */}
                        <div className="flex items-center gap-3 mb-6 p-4 rounded-2xl bg-white/50 border border-white/70">
                          <div className="w-8 h-8 rounded-xl bg-sky-blue/10 flex items-center justify-center shrink-0">
                            <CreditCard size={14} className="text-sky-blue" />
                          </div>
                          <div>
                            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-muted mb-1">{d.checkout.summary.paymentVia}</p>
                            <p className="text-sm font-semibold text-navy">{paymentLabels[paymentMethod]}</p>
                          </div>
                        </div>

                        {/* Items */}
                        <div className="flex flex-col gap-3 mb-6">
                          {cartItems.map(({ product, qty, id }) => (
                            <div key={id} className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl bg-[#F0EBE3] overflow-hidden shrink-0">
                                <Image src={product!.image_url} alt={product!.alt} width={48} height={48}
                                  className="object-contain p-1.5 mix-blend-darken w-full h-full" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="font-display font-bold text-sm text-navy truncate">{product!.name}</p>
                                <p className="text-xs text-muted">×{qty}</p>
                              </div>
                              <p className="text-sm font-bold text-navy shrink-0">{fmt(product!.price_fcfa * qty)}</p>
                            </div>
                          ))}
                        </div>

                        <div className="flex gap-3">
                          <button onClick={() => setStep('payment')}
                            className="flex-1 py-3.5 rounded-xl border border-navy/20 text-sm font-semibold text-navy hover:bg-navy/[0.04] transition-colors">
                            {d.checkout.summary.back}
                          </button>
                          <motion.button whileHover={{ scale: 1.012 }} whileTap={{ scale: 0.988 }}
                            onClick={handlePlaceOrder}
                            className="flex-[2] bg-navy text-cream py-3.5 rounded-xl font-bold text-sm hover:bg-deep-blue transition-colors shadow-[0_6px_24px_rgba(10,18,35,0.18)]"
                          >
                            {d.checkout.summary.placeOrder}
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                </AnimatePresence>
              </div>

              {/* ── Right: persistent order summary ────────────────── */}
              <div>
                <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_12px_56px_rgba(10,18,35,0.10),inset_0_1px_0_rgba(255,255,255,0.85)] p-6 sticky top-[84px]">
                  <h3 className="font-display text-lg font-bold text-navy mb-5">{d.checkout.orderSummary}</h3>

                  {/* Items */}
                  <div className="flex flex-col gap-3 mb-5">
                    {cartItems.map(({ product, qty, id }) => (
                      <div key={id} className="flex items-center gap-3">
                        <div className="relative shrink-0">
                          <div className="w-12 h-12 rounded-xl bg-[#F0EBE3] overflow-hidden">
                            <Image src={product!.image_url} alt={product!.alt} width={48} height={48}
                              className="object-contain p-1.5 mix-blend-darken w-full h-full" />
                          </div>
                          <span className="absolute -top-1.5 -right-1.5 w-5 h-5 rounded-full bg-navy text-cream text-[9px] font-bold flex items-center justify-center shadow-sm">
                            {qty}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-semibold text-navy truncate">{product!.name}</p>
                          <p className="text-[11px] text-muted">{product!.brand}</p>
                        </div>
                        <p className="text-xs font-bold text-navy shrink-0">{fmt(product!.price_fcfa * qty)}</p>
                      </div>
                    ))}
                  </div>

                  <div className="h-px bg-navy/8 mb-4" />

                  <div className="flex flex-col gap-2.5 mb-4 text-sm">
                    <div className="flex justify-between">
                      <span className="text-muted">{d.checkout.subtotal}</span>
                      <span className="font-semibold text-navy">{fmt(subtotal)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">{d.checkout.shippingLabel}</span>
                      <span className={`font-semibold ${shippingCost === 0 ? 'text-emerald-600' : 'text-navy'}`}>
                        {shippingCost === 0 ? d.checkout.free : fmt(shippingCost)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-muted">{d.checkout.tax}</span>
                      <span className="font-semibold text-navy">{fmt(tax)}</span>
                    </div>
                  </div>

                  <div className="h-px bg-navy/8 mb-4" />

                  <div className="flex justify-between items-baseline mb-5">
                    <span className="font-display font-bold text-navy">{d.checkout.total}</span>
                    <span className="font-display text-xl font-bold text-navy">{fmt(total)}</span>
                  </div>

                  <div className="flex items-center justify-center gap-4">
                    {[
                      { icon: <Shield size={11} />, label: d.checkout.securePayment },
                      { icon: <Lock size={11} />, label: d.checkout.sslEncrypted },
                      { icon: <RotateCcw size={11} />, label: d.checkout.freeReturns },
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

      <AuthModal
        isOpen={authOpen}
        onClose={() => { setAuthOpen(false); setStep('payment') }}
      />
    </>
  )
}

function CheckoutField({
  label, value, onChange, placeholder, full, icon, type = 'text',
}: {
  label: string; value: string; onChange: (v: string) => void
  placeholder?: string; full?: boolean; icon?: React.ReactNode; type?: string
}) {
  return (
    <div className={full ? 'w-full' : ''}>
      <label className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted mb-1.5">{label}</label>
      <div className="relative">
        {icon && <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-light pointer-events-none">{icon}</span>}
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          className={`w-full bg-white/60 border border-white/80 rounded-xl py-3 text-sm text-navy placeholder:text-muted-light focus:outline-none focus:ring-2 focus:ring-sky-blue/30 focus:border-sky-blue/50 transition-all ${icon ? 'pl-9 pr-4' : 'px-4'}`}
        />
      </div>
    </div>
  )
}
