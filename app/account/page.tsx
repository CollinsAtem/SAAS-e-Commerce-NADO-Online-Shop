'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  User, Package, Heart, Bell, Shield, ChevronRight,
  Camera, Check, LogOut, Mail, Phone, MapPin, Star,
} from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { useLanguage } from '@/lib/language-context'
import { useAuth } from '@/lib/auth-context'
import { useWishlist } from '@/lib/wishlist-context'
import { useToast } from '@/lib/toast-context'
import { getProfile, saveProfile, getOrdersCount } from './actions'

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

export default function AccountPage() {
  const { d } = useLanguage()
  const { user, signOut } = useAuth()
  const { ids: wishlistIds } = useWishlist()
  const { showToast } = useToast()
  const router = useRouter()

  const [saved, setSaved] = useState(false)
  const [notifs, setNotifs] = useState([true, false, true])
  const [signOutConfirm, setSignOutConfirm] = useState(false)

  // Controlled form state
  const [fullName, setFullName] = useState('')
  const [phone, setPhone] = useState('')
  const [city, setCity] = useState('')
  const [address, setAddress] = useState('')

  // Real stats
  const [ordersCount, setOrdersCount] = useState(0)

  // Load profile and stats on mount
  useEffect(() => {
    if (!user) return
    getProfile(user.id).then(profile => {
      if (profile) {
        setFullName(profile.full_name ?? '')
        setPhone(profile.phone ?? '')
      } else {
        setFullName(user.user_metadata?.full_name ?? '')
      }
    })
    getOrdersCount(user.id).then(n => setOrdersCount(n))
  }, [user])

  const displayName = fullName || user?.user_metadata?.full_name || user?.email?.split('@')[0] || '—'
  const displayEmail = user?.email ?? '—'

  const stats = [
    { key: 'orders' as const, value: String(ordersCount), icon: Package },
    { key: 'favourites' as const, value: String(wishlistIds.size), icon: Heart },
    { key: 'reviews' as const, value: '0', icon: Star },
  ]

  const sideNav = [
    { label: d.account.sideNav.account, icon: User, href: '/account', active: true },
    { label: d.account.sideNav.orders, icon: Package, href: '/orders', active: false },
    { label: d.account.sideNav.favourites, icon: Heart, href: '/favourites', active: false },
  ]

  const handleSave = async () => {
    if (!user) return
    await saveProfile(user.id, { full_name: fullName, phone })
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const handleSignOut = async () => {
    setSignOutConfirm(false)
    showToast("You've been signed out. See you soon!")
    await signOut()
    router.refresh()
    router.push('/')
  }

  return (
    <>
      <Navbar />
      <main className="bg-cream min-h-screen">

        {/* Background blobs */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div
            className="absolute -top-48 -right-48 w-[820px] h-[820px] rounded-full opacity-[0.25] blur-[100px]"
            style={{ background: 'radial-gradient(circle, #7BBDE8 0%, #5ba8d8 35%, transparent 70%)' }}
          />
          <div
            className="absolute top-[40%] -left-48 w-[550px] h-[550px] rounded-full opacity-[0.10] blur-[120px]"
            style={{ background: 'radial-gradient(circle, #001D39 0%, transparent 70%)' }}
          />
          <div
            className="absolute top-[60%] right-[10%] w-[400px] h-[400px] rounded-full opacity-[0.09] blur-[140px]"
            style={{ background: 'radial-gradient(circle, #C9A84C 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge pt-28 pb-20">

          {/* Breadcrumb */}
          <motion.div {...fadeUp(0)} className="flex items-center gap-1.5 text-xs text-muted mb-10">
            <Link href="/" className="hover:text-navy transition-colors">Home</Link>
            <ChevronRight size={11} className="text-muted-light" />
            <span className="text-navy font-medium">{d.account.title}</span>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-8">

            {/* ── Side nav ─────────────────────────────────────────── */}
            <motion.aside {...fadeUp(0.05)}>
              <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_12px_56px_rgba(10,18,35,0.10),inset_0_1px_0_rgba(255,255,255,0.85)] p-5 sticky top-[84px]">

                {/* Avatar */}
                <div className="flex flex-col items-center mb-6 pt-2">
                  <div className="relative mb-3">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-sky-blue/30 to-deep-blue/20 border-2 border-white/70 flex items-center justify-center shadow-md">
                      <User size={28} className="text-navy/50" />
                    </div>
                    <button
                      className="absolute bottom-0 right-0 w-6 h-6 rounded-full bg-navy border-2 border-white flex items-center justify-center shadow-sm hover:bg-deep-blue transition-colors"
                      aria-label="Change profile photo"
                    >
                      <Camera size={10} className="text-cream" />
                    </button>
                  </div>
                  <p className="font-display text-sm font-bold text-navy">{displayName}</p>
                  <p className="text-[11px] text-muted mt-0.5">{displayEmail}</p>
                </div>

                <div className="h-px bg-navy/8 mb-4" />

                {/* Nav links */}
                <nav className="flex flex-col gap-0.5">
                  {sideNav.map(({ label, icon: Icon, href, active }) => (
                    <Link
                      key={href}
                      href={href}
                      className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-[13px] font-medium transition-all ${
                        active
                          ? 'bg-navy text-cream shadow-sm'
                          : 'text-navy/60 hover:text-navy hover:bg-navy/[0.05]'
                      }`}
                    >
                      <Icon size={14} className="shrink-0" />
                      {label}
                    </Link>
                  ))}
                </nav>

                <div className="h-px bg-navy/8 my-4" />

                <button
                  onClick={() => setSignOutConfirm(true)}
                  className="flex items-center gap-3 px-3.5 py-2.5 w-full rounded-xl text-[13px] font-medium text-red-400/80 hover:text-red-500 hover:bg-red-50/50 transition-all"
                >
                  <LogOut size={14} className="shrink-0" />
                  {d.account.sideNav.signOut}
                </button>
              </div>
            </motion.aside>

            {/* ── Main content ─────────────────────────────────────── */}
            <div className="flex flex-col gap-6">

              {/* Stats strip */}
              <motion.div {...fadeUp(0.1)} className="grid grid-cols-3 gap-4">
                {stats.map(({ key, value, icon: Icon }) => (
                  <Link
                    key={key}
                    href={key === 'orders' ? '/orders' : key === 'favourites' ? '/favourites' : '#'}
                    className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-2xl shadow-[0_8px_32px_rgba(10,18,35,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] p-5 flex flex-col items-center gap-1.5 hover:shadow-[0_12px_40px_rgba(10,18,35,0.12)] transition-shadow"
                  >
                    <Icon size={16} className="text-sky-blue mb-1" />
                    <p className="font-display text-2xl font-bold text-navy">{value}</p>
                    <p className="text-[11px] text-muted uppercase tracking-[0.16em] font-semibold">{d.account.stats[key]}</p>
                  </Link>
                ))}
              </motion.div>

              {/* Profile form */}
              <motion.div
                {...fadeUp(0.15)}
                className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_12px_56px_rgba(10,18,35,0.10),inset_0_1px_0_rgba(255,255,255,0.85)] p-6 md:p-8"
              >
                <h2 className="font-display text-xl font-bold text-navy mb-6">{d.account.profile.title}</h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                  <Field
                    label={d.account.profile.fullName}
                    icon={User}
                    value={fullName}
                    onChange={setFullName}
                    type="text"
                  />
                  {/* Email is read-only — set by Supabase Auth, cannot be changed here */}
                  <Field
                    label={d.account.profile.email}
                    icon={Mail}
                    value={displayEmail}
                    onChange={() => {}}
                    type="email"
                    readOnly
                  />
                  <Field
                    label={d.account.profile.phone}
                    icon={Phone}
                    value={phone}
                    onChange={setPhone}
                    type="tel"
                    placeholder="+237 6XX XXX XXX"
                  />
                  <Field
                    label={d.account.profile.city}
                    icon={MapPin}
                    value={city}
                    onChange={setCity}
                    type="text"
                    placeholder="Yaoundé, Cameroon"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted mb-2">
                    {d.account.profile.deliveryAddress}
                  </label>
                  <textarea
                    rows={3}
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    placeholder="Bastos, Yaoundé, Cameroon"
                    className="w-full bg-white/50 backdrop-blur-sm border border-white/70 rounded-xl px-4 py-3 text-sm text-navy placeholder:text-muted-light focus:outline-none focus:ring-2 focus:ring-sky-blue/40 focus:border-sky-blue/50 transition-all resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={handleSave}
                  className={`flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 ${
                    saved
                      ? 'bg-sky-blue/15 border-2 border-sky-blue text-sky-blue'
                      : 'bg-navy text-cream hover:bg-deep-blue shadow-[0_4px_20px_rgba(10,18,35,0.16)]'
                  }`}
                >
                  {saved ? <><Check size={14} /> {d.account.profile.saved}</> : d.account.profile.saveChanges}
                </motion.button>
              </motion.div>

              {/* Security */}
              <motion.div
                {...fadeUp(0.2)}
                className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_12px_56px_rgba(10,18,35,0.10),inset_0_1px_0_rgba(255,255,255,0.85)] p-6 md:p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Shield size={16} className="text-sky-blue" />
                  <h2 className="font-display text-xl font-bold text-navy">{d.account.security.title}</h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Field label={d.account.security.currentPassword} icon={Shield} value="" onChange={() => {}} type="password" placeholder="••••••••" />
                  <Field label={d.account.security.newPassword} icon={Shield} value="" onChange={() => {}} type="password" placeholder="Min. 8 characters" />
                </div>

                <button className="mt-5 text-sm font-semibold text-sky-blue hover:text-navy transition-colors">
                  {d.account.security.updatePassword}
                </button>
              </motion.div>

              {/* Notifications */}
              <motion.div
                {...fadeUp(0.25)}
                className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_12px_56px_rgba(10,18,35,0.10),inset_0_1px_0_rgba(255,255,255,0.85)] p-6 md:p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Bell size={16} className="text-sky-blue" />
                  <h2 className="font-display text-xl font-bold text-navy">{d.account.notifications.title}</h2>
                </div>

                <div className="flex flex-col gap-4">
                  {d.account.notifications.items.map((n, i) => (
                    <div key={n.label} className="flex items-center justify-between gap-4">
                      <div>
                        <p className="text-sm font-semibold text-navy">{n.label}</p>
                        <p className="text-xs text-muted mt-0.5">{n.desc}</p>
                      </div>
                      <button
                        onClick={() => setNotifs(prev => prev.map((v, j) => j === i ? !v : v))}
                        className={`relative shrink-0 rounded-full transition-colors duration-200 focus:outline-none ${
                          notifs[i] ? 'bg-sky-blue' : 'bg-navy/20'
                        }`}
                        aria-label={`Toggle ${n.label}`}
                        style={{ width: '40px', height: '22px' }}
                      >
                        <span
                          className={`absolute top-[2px] w-[18px] h-[18px] rounded-full bg-white shadow-sm transition-all duration-200 ${
                            notifs[i] ? 'left-[20px]' : 'left-[2px]'
                          }`}
                        />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>

            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* ── Sign-out confirmation ──────────────────────────────────────── */}
      <AnimatePresence>
        {signOutConfirm && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-navy/40 backdrop-blur-sm z-[300] flex items-center justify-center p-4"
            onClick={() => setSignOutConfirm(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 10 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="w-full max-w-sm bg-cream rounded-3xl shadow-[0_24px_80px_rgba(0,29,57,0.22)] p-8"
              onClick={e => e.stopPropagation()}
            >
              <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center mx-auto mb-5">
                <LogOut size={20} className="text-red-400" />
              </div>
              <p className="font-display text-xl font-bold text-navy text-center mb-2">Sign out?</p>
              <p className="text-sm text-muted text-center mb-6">You'll need to sign back in to access your account and orders.</p>
              <div className="flex gap-3">
                <button
                  onClick={() => setSignOutConfirm(false)}
                  className="flex-1 py-3 rounded-xl border border-navy/20 text-sm font-semibold text-navy hover:bg-navy/[0.04] transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSignOut}
                  className="flex-1 py-3 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors shadow-sm"
                >
                  Sign out
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

function Field({
  label, icon: Icon, value, onChange, type, placeholder, readOnly,
}: {
  label: string
  icon: React.ElementType
  value: string
  onChange: (v: string) => void
  type: string
  placeholder?: string
  readOnly?: boolean
}) {
  return (
    <div>
      <label className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-muted mb-2">
        {label}
      </label>
      <div className="relative">
        <Icon size={13} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted-light pointer-events-none" />
        <input
          type={type}
          value={value}
          onChange={e => onChange(e.target.value)}
          placeholder={placeholder}
          readOnly={readOnly}
          className={`w-full border border-white/70 rounded-xl pl-9 pr-4 py-3 text-sm text-navy placeholder:text-muted-light focus:outline-none focus:ring-2 focus:ring-sky-blue/40 focus:border-sky-blue/50 transition-all ${
            readOnly
              ? 'bg-navy/[0.04] cursor-default text-navy/60'
              : 'bg-white/50 backdrop-blur-sm'
          }`}
        />
      </div>
    </div>
  )
}
