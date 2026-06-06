'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Package, ShoppingBag, Users,
  LogOut, Menu, X, Tag, ChevronRight, ChevronLeft, ExternalLink,
} from 'lucide-react'
import { createClient } from '@/lib/supabase/client'
import { AdminLangProvider, useAdminLang } from './lang-context'
import { t } from './i18n'

const NAV_KEYS = [
  { href: '/admin/dashboard',  key: 'dashboard'  as const, icon: LayoutDashboard },
  { href: '/admin/products',   key: 'products'   as const, icon: Package },
  { href: '/admin/categories', key: 'categories' as const, icon: Tag },
  { href: '/admin/orders',     key: 'orders'     as const, icon: ShoppingBag },
  { href: '/admin/users',      key: 'users'      as const, icon: Users },
]

const sidebarVariants = {
  hidden:  { x: '-100%', transition: { type: 'spring' as const, stiffness: 420, damping: 42 } },
  visible: { x: 0,       transition: { type: 'spring' as const, stiffness: 340, damping: 30, mass: 0.9 } },
}

const backdropVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.2 } },
}

const navItemVariants = {
  hidden:  { x: -20, opacity: 0 },
  visible: (i: number) => ({
    x: 0,
    opacity: 1,
    transition: { delay: 0.06 + i * 0.06, type: 'spring' as const, stiffness: 480, damping: 30 },
  }),
}

const logoVariants = {
  hidden:  { y: -12, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { delay: 0.05, type: 'spring' as const, stiffness: 460, damping: 28 } },
}

const footerVariants = {
  hidden:  { y: 12, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { delay: 0.34, type: 'spring' as const, stiffness: 400, damping: 28 } },
}

function SidebarContent({
  email, pathname, onClose, onSignOut, animated,
}: {
  email: string
  pathname: string
  onClose: () => void
  onSignOut: () => void
  animated?: boolean
}) {
  const { lang } = useAdminLang()
  const tr = t(lang)

  const anim = (variants: object) =>
    animated ? { variants, initial: 'hidden' as const, animate: 'visible' as const } : {}

  return (
    <div className="flex flex-col h-full bg-[#0A1628]">

      {/* Logo */}
      <motion.div {...anim(logoVariants)}>
        <div className="flex items-center justify-between px-5 py-5 border-b border-white/[0.07]">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#7BBDE8] to-[#4a9fd4] flex items-center justify-center shadow-lg ring-1 ring-white/20">
              <span className="text-white font-black text-xs">N</span>
            </div>
            <div>
              <p className="text-white font-bold text-sm leading-none">NADO</p>
              <p className="text-white/35 text-[10px] mt-0.5 tracking-wide">Admin Console</p>
            </div>
          </div>
          <button
            className="lg:hidden w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-white/50 hover:text-white hover:bg-white/20 transition-all active:scale-90"
            onClick={onClose}
          >
            <X size={14} />
          </button>
        </div>
      </motion.div>

      {/* Nav */}
      <nav className="flex-1 py-5 space-y-0.5 overflow-y-auto">
        <p className="text-[9px] font-bold uppercase tracking-[0.22em] text-white/20 px-5 mb-3.5">
          Navigation
        </p>

        {NAV_KEYS.map(({ href, key, icon: Icon }, i) => {
          const active = pathname.startsWith(href)
          const label = tr.nav[key as keyof typeof tr.nav] ?? key
          return (
            <motion.div
              key={href}
              {...(animated ? {
                custom: i,
                variants: navItemVariants,
                initial: 'hidden',
                animate: 'visible',
              } : {})}
            >
              <div className="relative px-3">
                {active && (
                  <motion.span
                    layoutId="adminNavActive"
                    className="absolute left-0 inset-y-0 my-auto w-[3px] h-4 bg-[#7BBDE8] rounded-r-full"
                    transition={{ type: 'spring', stiffness: 500, damping: 36 }}
                  />
                )}
                <Link
                  href={href}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 group ${
                    active
                      ? 'bg-white/[0.10] text-white'
                      : 'text-white/45 hover:text-white/90 hover:bg-white/[0.06]'
                  }`}
                >
                  <Icon
                    size={15}
                    className={`shrink-0 transition-colors ${
                      active ? 'text-[#7BBDE8]' : 'text-white/35 group-hover:text-white/60'
                    }`}
                  />
                  <span className="flex-1">{label}</span>
                  {active && (
                    <ChevronRight size={12} className="text-white/25 shrink-0" />
                  )}
                </Link>
              </div>
            </motion.div>
          )
        })}
      </nav>

      {/* Footer */}
      <motion.div {...anim(footerVariants)}>
        <div className="px-3 py-4 border-t border-white/[0.07] space-y-1">
          {/* User badge */}
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl bg-white/[0.04] mb-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#7BBDE8]/40 to-[#4a9fd4]/30 border border-[#7BBDE8]/30 flex items-center justify-center shrink-0">
              <span className="text-[11px] font-bold text-[#7BBDE8]">{(email || 'A').charAt(0).toUpperCase()}</span>
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-semibold text-white/80 truncate">{email || 'Admin'}</p>
              <p className="text-[9px] text-white/25 tracking-wide">Administrator</p>
            </div>
          </div>

          {/* View store */}
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-white/35 hover:text-white/70 hover:bg-white/[0.05] transition-all group"
          >
            <ExternalLink size={14} />
            <span>{tr.nav.viewStore}</span>
            <ChevronRight size={11} className="ml-auto opacity-0 group-hover:opacity-100 transition-opacity" />
          </Link>

          {/* Sign out */}
          <button
            onClick={onSignOut}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium text-white/35 hover:text-red-400 hover:bg-red-500/10 transition-all"
          >
            <LogOut size={14} />
            <span>{tr.nav.signOut}</span>
          </button>
        </div>
      </motion.div>
    </div>
  )
}

function AdminLayoutShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router   = useRouter()
  const { lang, toggle } = useAdminLang()
  const tr = t(lang)

  const [open, setOpen]               = useState(false)
  const [desktopOpen, setDesktopOpen] = useState(true)
  const [email, setEmail]             = useState('')

  useEffect(() => {
    const saved = localStorage.getItem('admin-sidebar-open')
    if (saved === 'false') setDesktopOpen(false)
  }, [])

  const toggleDesktop = () =>
    setDesktopOpen(prev => {
      localStorage.setItem('admin-sidebar-open', String(!prev))
      return !prev
    })

  useEffect(() => {
    if (pathname === '/admin/login') return
    const supabase = createClient()
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session) { router.replace('/admin/login'); return }
      setEmail(session.user.email ?? '')
    })
  }, [pathname, router])

  useEffect(() => { setOpen(false) }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  const handleSignOut = async () => {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.replace('/admin/login')
  }

  if (pathname === '/admin/login') return <>{children}</>

  const activeKey  = NAV_KEYS.find(n => pathname.startsWith(n.href))?.key
  const activeLabel = activeKey ? (tr.nav[activeKey as keyof typeof tr.nav] ?? 'Admin') : 'Admin'

  return (
    <div className="min-h-screen bg-slate-50 flex">

      {/* Backdrop */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="backdrop"
            variants={backdropVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-0 bg-black/60 backdrop-blur-[2px] z-40 lg:hidden"
            onClick={() => setOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Mobile sidebar */}
      <AnimatePresence>
        {open && (
          <motion.aside
            key="mobile-sidebar"
            variants={sidebarVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            className="fixed inset-y-0 left-0 w-64 z-50 shadow-2xl lg:hidden"
            style={{ willChange: 'transform' }}
          >
            <SidebarContent
              email={email}
              pathname={pathname}
              onClose={() => setOpen(false)}
              onSignOut={handleSignOut}
              animated
            />
          </motion.aside>
        )}
      </AnimatePresence>

      {/* Desktop sidebar — flex row: animated panel + always-visible pull tab */}
      <div className="hidden lg:flex shrink-0 sticky top-0 h-screen">
        <motion.div
          initial={false}
          animate={{ width: desktopOpen ? 256 : 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 34, mass: 0.85 }}
          className="overflow-hidden h-full"
        >
          <div className="w-64 h-full shadow-xl">
            <SidebarContent
              email={email}
              pathname={pathname}
              onClose={() => {}}
              onSignOut={handleSignOut}
            />
          </div>
        </motion.div>

        {/* Pull-tab toggle — always visible on the right edge */}
        <div className="h-full flex items-center">
          <motion.button
            onClick={toggleDesktop}
            whileHover={{ x: 1 }}
            whileTap={{ scale: 0.93 }}
            title={desktopOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            className="group w-[14px] h-12 bg-[#0A1628] rounded-r-lg border border-white/[0.08] border-l-0 flex items-center justify-center shadow-md hover:bg-[#1a2d4a] transition-colors"
          >
            <motion.span
              animate={{ rotate: desktopOpen ? 0 : 180 }}
              transition={{ type: 'spring', stiffness: 400, damping: 28 }}
              className="flex"
            >
              <ChevronLeft size={9} className="text-white/30 group-hover:text-[#7BBDE8] transition-colors" />
            </motion.span>
          </motion.button>
        </div>
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0">

        {/* Top bar */}
        <header className="bg-white/90 backdrop-blur-sm border-b border-slate-200/60 px-4 sm:px-8 py-4 flex items-center gap-3 sticky top-0 z-30">

          {/* Mobile drawer toggle */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.92 }}
            className="lg:hidden w-9 h-9 rounded-xl border border-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 hover:bg-slate-50 transition-colors shadow-sm"
            onClick={() => setOpen(o => !o)}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? 'x' : 'menu'}
                initial={{ rotate: -90, opacity: 0, scale: 0.7 }}
                animate={{ rotate: 0,   opacity: 1, scale: 1 }}
                exit={{    rotate:  90, opacity: 0, scale: 0.7 }}
                transition={{ duration: 0.16, ease: 'easeOut' }}
              >
                {open ? <X size={17} /> : <Menu size={17} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          <div className="flex-1 min-w-0">
            <AnimatePresence mode="wait">
              <motion.h1
                key={activeLabel}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{    opacity: 0, y: -6 }}
                transition={{ duration: 0.18, ease: 'easeOut' }}
                className="text-base font-semibold text-slate-800"
              >
                {activeLabel}
              </motion.h1>
            </AnimatePresence>
          </div>

          {/* EN / FR toggle */}
          <button
            onClick={toggle}
            className="flex items-center gap-0.5 rounded-lg border border-slate-200 overflow-hidden text-xs font-bold shadow-sm shrink-0"
            title="Toggle language / Changer la langue"
          >
            <span className={`px-2.5 py-1.5 transition-colors ${lang === 'en' ? 'bg-[#001D39] text-white' : 'text-slate-400 hover:text-slate-600'}`}>
              EN
            </span>
            <span className={`px-2.5 py-1.5 transition-colors ${lang === 'fr' ? 'bg-[#001D39] text-white' : 'text-slate-400 hover:text-slate-600'}`}>
              FR
            </span>
          </button>
        </header>

        <main className="flex-1 px-4 sm:px-8 py-8 overflow-auto">
          {children}
        </main>
      </div>
    </div>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminLangProvider>
      <AdminLayoutShell>{children}</AdminLayoutShell>
    </AdminLangProvider>
  )
}
