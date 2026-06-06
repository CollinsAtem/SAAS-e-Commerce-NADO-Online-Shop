'use client'
import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingCart, User, Menu, X, Package, Heart, ChevronDown, LogOut } from 'lucide-react'
import { useCart } from '@/lib/cart-context'
import { useLanguage } from '@/lib/language-context'
import { useAuth } from '@/lib/auth-context'
import { useToast } from '@/lib/toast-context'
import AuthModal from '@/components/auth/AuthModal'

const navHrefs = ['/', '/categories', '/about', '/blog']

const languages = [
  { code: 'EN' as const, label: 'English', Flag: FlagGB },
  { code: 'FR' as const, label: 'Français', Flag: FlagFR },
]

const accountIcons = [User, Package, Heart]

export default function Navbar() {
  const pathname = usePathname()
  const router = useRouter()
  const { totalItems } = useCart()
  const { lang, setLang, d } = useLanguage()
  const { user, signOut } = useAuth()
  const { showToast } = useToast()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [signOutConfirm, setSignOutConfirm] = useState(false)
  const accountRef = useRef<HTMLDivElement>(null)
  const langRef = useRef<HTMLDivElement>(null)

  const navLinks = [
    { label: d.nav.home, href: '/' },
    { label: d.nav.categories, href: '/categories' },
    { label: d.nav.about, href: '/about' },
    { label: d.nav.blog, href: '/blog' },
  ]

  const accountItems = [
    { label: d.nav.myAccount, icon: User, href: '/account' },
    { label: d.nav.myOrders, icon: Package, href: '/orders' },
    { label: d.nav.favorite, icon: Heart, href: '/favourites' },
  ]

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (accountRef.current && !accountRef.current.contains(e.target as Node)) {
        setAccountOpen(false)
      }
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const openAuth = () => {
    setAccountOpen(false)
    setMenuOpen(false)
    setAuthOpen(true)
  }

  const confirmSignOut = () => {
    setAccountOpen(false)
    setMenuOpen(false)
    setSignOutConfirm(true)
  }

  const handleSignOut = async () => {
    setSignOutConfirm(false)
    showToast("You've been signed out. See you soon!")
    await signOut()
    router.refresh()  // bust the Next.js router cache so middleware re-checks auth on protected pages
    router.push('/')
  }

  const currentLang = languages.find(l => l.code === lang)!

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-cream/95 backdrop-blur-md shadow-nav'
            : 'bg-cream/80 backdrop-blur-sm'
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between px-4 sm:px-8 md:px-edge py-5">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-2xl font-bold tracking-tighter text-navy"
          >
            NADO
          </Link>

          {/* Desktop nav */}
          <ul className="hidden md:flex gap-8 items-center">
            {navLinks.map((l) => (
              <li key={l.label}>
                <Link
                  href={l.href}
                  aria-current={isActive(l.href) ? 'page' : undefined}
                  className={`relative text-xs font-medium uppercase tracking-[0.2em] transition-colors group ${
                    isActive(l.href) ? 'text-sky-blue' : 'text-muted hover:text-navy'
                  }`}
                >
                  {l.label}
                  <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-current transition-all duration-300 group-hover:w-full" />
                </Link>
              </li>
            ))}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-3.5">

            {/* Language selector (desktop) */}
            <div
              ref={langRef}
              className="relative hidden md:block"
              onMouseEnter={() => setLangOpen(true)}
              onMouseLeave={() => setLangOpen(false)}
            >
              <button
                type="button"
                onClick={() => setLangOpen(o => !o)}
                aria-label="Select language"
                aria-expanded={langOpen}
                className="flex items-center gap-1.5 text-navy/70 hover:text-navy transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-blue rounded-sm"
              >
                <currentLang.Flag />
                <span className="text-[11px] font-semibold tracking-[0.12em] uppercase">{lang}</span>
                <motion.span
                  animate={{ rotate: langOpen ? 180 : 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ChevronDown size={12} className="text-muted" />
                </motion.span>
              </button>

              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -7, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -5, scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 500, damping: 28 }}
                    className="absolute right-0 top-[calc(100%+10px)] w-36 rounded-2xl bg-cream/96 backdrop-blur-xl border border-navy/[0.07] shadow-[0_8px_36px_rgba(0,29,57,0.11),0_2px_8px_rgba(0,29,57,0.06)] overflow-hidden"
                  >
                    {languages.map(({ code, label, Flag }) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => { setLang(code); setLangOpen(false) }}
                        className={`w-full flex items-center gap-2.5 px-4 py-3 text-[12px] font-medium transition-colors text-left first:pt-4 last:pb-4 ${
                          lang === code
                            ? 'text-sky-blue bg-sky-blue/[0.06]'
                            : 'text-navy/65 hover:text-navy hover:bg-navy/[0.04]'
                        }`}
                      >
                        <Flag />
                        <span className="tracking-wide">{label}</span>
                        {lang === code && (
                          <span className="ml-auto w-1.5 h-1.5 rounded-full bg-sky-blue shrink-0" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Divider (desktop) */}
            <span className="hidden md:block w-px h-4 bg-navy/10" />

            {/* Cart */}
            <Link
              href="/cart"
              aria-label={`Shopping cart${totalItems > 0 ? `, ${totalItems} item${totalItems > 1 ? 's' : ''}` : ''}`}
              className="relative text-navy hover:text-sky-blue transition-colors hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-blue rounded-sm"
            >
              <ShoppingCart size={20} aria-hidden />
              <AnimatePresence>
                {totalItems > 0 && (
                  <motion.span
                    key={totalItems}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 520, damping: 18 }}
                    className="absolute -top-2 -right-2 min-w-[16px] h-4 px-0.5 rounded-full bg-sky-blue text-[9px] font-bold text-navy flex items-center justify-center leading-none shadow-sm"
                  >
                    {totalItems > 99 ? '99+' : totalItems}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Account button + dropdown (desktop) */}
            <div
              ref={accountRef}
              className="relative hidden md:block"
              onMouseEnter={() => setAccountOpen(true)}
              onMouseLeave={() => setAccountOpen(false)}
            >
              <button
                type="button"
                aria-label="My account"
                aria-expanded={accountOpen}
                aria-haspopup="true"
                onClick={() => user ? setAccountOpen(o => !o) : openAuth()}
                className={`transition-colors hover:scale-105 focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-blue rounded-sm ${
                  accountOpen ? 'text-sky-blue' : 'text-navy hover:text-sky-blue'
                }`}
              >
                {user ? (
                  <div className="w-7 h-7 rounded-full bg-sky-blue/20 border border-sky-blue/40 flex items-center justify-center">
                    <span className="text-[11px] font-bold text-sky-blue">
                      {(user.user_metadata?.full_name ?? user.email ?? 'U').charAt(0).toUpperCase()}
                    </span>
                  </div>
                ) : (
                  <User size={20} aria-hidden />
                )}
              </button>

              <AnimatePresence>
                {accountOpen && user && (
                  <motion.div
                    initial={{ opacity: 0, y: -7, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -5, scale: 0.97 }}
                    transition={{ type: 'spring', stiffness: 480, damping: 28 }}
                    className="absolute right-0 top-[calc(100%+10px)] w-52 rounded-2xl bg-cream border border-navy/[0.10] shadow-[0_8px_36px_rgba(0,29,57,0.12),0_2px_8px_rgba(0,29,57,0.06)] overflow-hidden"
                  >
                    <div className="px-4 py-3 border-b border-navy/[0.07]">
                      <p className="text-[12px] font-semibold text-navy truncate">{user.user_metadata?.full_name ?? 'Account'}</p>
                      <p className="text-[11px] text-muted truncate">{user.email}</p>
                    </div>
                    {accountItems.map(({ label, icon: Icon, href }, i) => (
                      <Link
                        key={label}
                        href={href}
                        onClick={() => setAccountOpen(false)}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-[13px] text-navy/65 hover:text-navy hover:bg-navy/[0.04] transition-colors ${
                          i === 0 ? 'pt-3' : ''
                        }`}
                      >
                        <Icon size={13} className="shrink-0 text-muted" />
                        {label}
                      </Link>
                    ))}
                    <div className="border-t border-navy/[0.07]">
                      <button
                        type="button"
                        onClick={confirmSignOut}
                        className="w-full flex items-center gap-3 px-4 py-3 pb-4 text-[13px] text-red-400/80 hover:text-red-500 hover:bg-red-50/30 transition-colors"
                      >
                        <LogOut size={13} className="shrink-0" />
                        {d.account.sideNav.signOut}
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Mobile menu toggle */}
            <button
              type="button"
              aria-label={menuOpen ? 'Close menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((o) => !o)}
              className="md:hidden text-navy hover:text-sky-blue transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-blue rounded-sm"
            >
              {menuOpen ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-nav"
              role="navigation"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="md:hidden bg-cream/97 backdrop-blur-md border-t border-muted-light/30 px-4 py-6 flex flex-col gap-1"
            >
              {navLinks.map((l) => (
                <Link
                  key={l.label}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  className={`text-sm font-medium uppercase tracking-[0.2em] py-2.5 border-b border-muted-light/20 transition-colors ${
                    isActive(l.href) ? 'text-sky-blue' : 'text-muted hover:text-navy'
                  }`}
                >
                  {l.label}
                </Link>
              ))}

              {/* Mobile language toggle */}
              <div className="flex items-center gap-3 pt-4 pb-1">
                <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted/50">{d.nav.language}</span>
                <div className="flex gap-1.5">
                  {languages.map(({ code, Flag }) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setLang(code)}
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-semibold tracking-wide transition-all ${
                        lang === code
                          ? 'bg-sky-blue/15 text-sky-blue'
                          : 'text-muted hover:text-navy'
                      }`}
                    >
                      <Flag />
                      {code}
                    </button>
                  ))}
                </div>
              </div>

              {/* Mobile account section */}
              <div className="pt-3 mt-1 border-t border-muted-light/20">
                <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-muted/50 mb-2">{d.nav.account}</p>
                {user ? (
                  <>
                    <p className="text-xs text-navy/50 mb-2 truncate">{user.email}</p>
                    {accountItems.map(({ label, icon: Icon, href }) => (
                      <Link
                        key={label}
                        href={href}
                        onClick={() => setMenuOpen(false)}
                        className="w-full flex items-center gap-3 py-2.5 text-sm text-muted hover:text-navy transition-colors"
                      >
                        <Icon size={15} className="shrink-0" />
                        {label}
                      </Link>
                    ))}
                    <button
                      type="button"
                      onClick={confirmSignOut}
                      className="w-full flex items-center gap-3 py-2.5 text-sm text-red-400/80 hover:text-red-500 transition-colors"
                    >
                      <LogOut size={15} className="shrink-0" />
                      {d.account.sideNav.signOut}
                    </button>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={openAuth}
                    className="w-full flex items-center gap-3 py-2.5 text-sm text-sky-blue font-semibold"
                  >
                    <User size={15} className="shrink-0" />
                    {d.auth.logIn}
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        onSignedIn={() => showToast('Welcome back! Great to have you.')}
      />

      {/* ── Sign-out confirmation ───────────────────────────────────────── */}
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

// ─── Flag SVGs ────────────────────────────────────────────────────────────────

function FlagGB() {
  return (
    <svg width="18" height="13" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden className="rounded-[2px] shrink-0 shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)]">
      <rect width="60" height="40" fill="#012169"/>
      {/* White diagonals */}
      <line x1="0" y1="0" x2="60" y2="40" stroke="white" strokeWidth="8"/>
      <line x1="60" y1="0" x2="0" y2="40" stroke="white" strokeWidth="8"/>
      {/* Red diagonals */}
      <line x1="0" y1="0" x2="60" y2="40" stroke="#C8102E" strokeWidth="4.8"/>
      <line x1="60" y1="0" x2="0" y2="40" stroke="#C8102E" strokeWidth="4.8"/>
      {/* White cross */}
      <rect x="24" y="0" width="12" height="40" fill="white"/>
      <rect x="0" y="14" width="60" height="12" fill="white"/>
      {/* Red cross */}
      <rect x="26" y="0" width="8" height="40" fill="#C8102E"/>
      <rect x="0" y="16" width="60" height="8" fill="#C8102E"/>
    </svg>
  )
}

function FlagFR() {
  return (
    <svg width="18" height="13" viewBox="0 0 60 40" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden className="rounded-[2px] shrink-0 shadow-[0_0_0_0.5px_rgba(0,0,0,0.12)]">
      <rect width="20" height="40" fill="#002395"/>
      <rect x="20" width="20" height="40" fill="#EDEDED"/>
      <rect x="40" width="20" height="40" fill="#ED2939"/>
    </svg>
  )
}
