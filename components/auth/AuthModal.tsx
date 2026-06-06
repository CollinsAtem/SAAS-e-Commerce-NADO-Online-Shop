'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import { ImageSlider } from '@/components/ui/image-slider'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useLanguage, AuthDict } from '@/lib/language-context'
import { createClient } from '@/lib/supabase/client'

// ── African lifestyle & shopping images ───────────────────────────────────────
const LOGIN_IMAGES = [
  'https://images.unsplash.com/photo-1709912453702-8aa5b9a42640?w=900&h=660&auto=format&fit=crop&crop=faces,center&q=85',
  'https://images.unsplash.com/photo-1643753608789-64a36bcbaf72?w=900&h=660&auto=format&fit=crop&crop=faces,center&q=85',
  'https://images.unsplash.com/photo-1701887714717-0321aa2382a5?w=900&h=660&auto=format&fit=crop&crop=faces,center&q=85',
  'https://images.unsplash.com/photo-1654272722375-b9af4d02d56e?w=900&h=660&auto=format&fit=crop&crop=faces,center&q=85',
]

const SIGNUP_IMAGES = [
  'https://images.unsplash.com/photo-1643753608789-64a36bcbaf72?w=900&h=660&auto=format&fit=crop&crop=faces,center&q=85',
  'https://images.unsplash.com/photo-1701887714717-0321aa2382a5?w=900&h=660&auto=format&fit=crop&crop=faces,center&q=85',
  'https://images.unsplash.com/photo-1654272722375-b9af4d02d56e?w=900&h=660&auto=format&fit=crop&crop=faces,center&q=85',
  'https://images.unsplash.com/photo-1709912453702-8aa5b9a42640?w=900&h=660&auto=format&fit=crop&crop=faces,center&q=85',
]

const SPRING = { type: 'tween' as const, duration: 0.65, ease: [0.32, 0.72, 0, 1] }

const stagger = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
}
const row = {
  hidden: { y: 16, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 120, damping: 14 } },
}

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  onSignedIn?: () => void
}

export default function AuthModal({ isOpen, onClose, onSignedIn }: AuthModalProps) {
  const { d } = useLanguage()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [showPwd, setShowPwd] = useState(false)
  const [showConfirm, setShowConfirm] = useState(false)

  useEffect(() => {
    if (isOpen) { setMode('login'); setShowPwd(false); setShowConfirm(false) }
  }, [isOpen])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    document.addEventListener('keydown', fn)
    return () => document.removeEventListener('keydown', fn)
  }, [onClose])

  const isLogin = mode === 'login'

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="bd"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200]"
            style={{ backgroundColor: 'rgba(0,29,57,0.55)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)' }}
            onClick={onClose}
          />

          {/* Modal wrapper */}
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.98, y: 8 }}
            transition={{ type: 'tween', duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
            className="fixed inset-0 z-[201] flex items-end lg:items-center justify-center p-0 lg:p-6 pointer-events-none"
          >
            {/* Card */}
            <div className="relative w-full lg:max-w-[1000px] h-[94vh] lg:h-[660px] rounded-t-3xl lg:rounded-2xl overflow-hidden shadow-[0_24px_80px_rgba(0,29,57,0.30)] bg-cream pointer-events-auto">

              {/* Close */}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute top-4 right-4 z-30 w-8 h-8 rounded-full bg-navy/[0.07] hover:bg-navy/[0.14] flex items-center justify-center text-navy/50 hover:text-navy transition-all"
              >
                <X size={14} />
              </button>

              {/* MOBILE */}
              <div className="lg:hidden absolute inset-0 bg-cream flex items-center justify-center px-7 py-10 overflow-y-auto">
                <AnimatePresence mode="wait">
                  {isLogin ? (
                    <motion.div key="m-login" className="w-full max-w-sm"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <LoginForm onSignUp={() => setMode('signup')} showPwd={showPwd} onTogglePwd={() => setShowPwd(v => !v)} s={d.auth} onSuccess={onClose} onSignedIn={onSignedIn} />
                    </motion.div>
                  ) : (
                    <motion.div key="m-signup" className="w-full max-w-sm"
                      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <SignupForm onLogin={() => setMode('login')} showPwd={showConfirm} onTogglePwd={() => setShowConfirm(v => !v)} s={d.auth} onSuccess={onClose} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* DESKTOP LEFT HALF */}
              <div className="hidden lg:block absolute inset-y-0 left-0 w-1/2 overflow-hidden">
                <AnimatePresence initial={false}>
                  {isLogin ? (
                    <motion.div key="d-li" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={SPRING} className="absolute inset-0">
                      <ImageSlider images={LOGIN_IMAGES} interval={4000} className="w-full h-full" />
                      <div className="absolute inset-0 bg-gradient-to-br from-navy/40 via-navy/10 to-transparent pointer-events-none" />
                      <div className="absolute bottom-10 left-9 text-cream select-none pointer-events-none">
                        <p className="font-display text-[2.1rem] font-bold tracking-tighter leading-none">NADO</p>
                        <p className="text-[10px] text-cream/55 tracking-[0.22em] uppercase mt-2">{d.auth.premiumStore}</p>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div key="d-sf" initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={SPRING} className="absolute inset-0 bg-cream flex items-center justify-center px-10 xl:px-14 py-10 overflow-y-auto">
                      <div className="w-full max-w-[320px]">
                        <SignupForm onLogin={() => setMode('login')} showPwd={showConfirm} onTogglePwd={() => setShowConfirm(v => !v)} s={d.auth} onSuccess={onClose} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* DESKTOP RIGHT HALF */}
              <div className="hidden lg:block absolute inset-y-0 right-0 w-1/2 overflow-hidden">
                <AnimatePresence initial={false}>
                  {isLogin ? (
                    <motion.div key="d-lf" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={SPRING} className="absolute inset-0 bg-cream flex items-center justify-center px-10 xl:px-14 py-10 overflow-y-auto">
                      <div className="w-full max-w-[320px]">
                        <LoginForm onSignUp={() => setMode('signup')} showPwd={showPwd} onTogglePwd={() => setShowPwd(v => !v)} s={d.auth} onSuccess={onClose} onSignedIn={onSignedIn} />
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div key="d-si" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={SPRING} className="absolute inset-0">
                      <ImageSlider images={SIGNUP_IMAGES} interval={4800} className="w-full h-full" />
                      <div className="absolute inset-0 bg-gradient-to-bl from-navy/40 via-navy/10 to-transparent pointer-events-none" />
                      <div className="absolute top-9 right-9 text-right text-cream select-none pointer-events-none">
                        <p className="text-[10px] text-cream/55 tracking-[0.22em] uppercase mb-1.5">{d.auth.welcomeTo}</p>
                        <p className="font-display text-2xl font-bold tracking-tighter">NADO</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Login form
// ─────────────────────────────────────────────────────────────────────────────
function LoginForm({ onSignUp, showPwd, onTogglePwd, s, onSuccess, onSignedIn }: {
  onSignUp: () => void; showPwd: boolean; onTogglePwd: () => void; s: AuthDict; onSuccess: () => void; onSignedIn?: () => void
}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    setLoading(false)
    if (error) { setError(error.message); return }
    onSignedIn?.()
    onSuccess()
  }

  const handleOAuth = async (provider: 'google' | 'apple') => {
    const supabase = createClient()
    await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    })
  }

  return (
    <motion.form variants={stagger} initial="hidden" animate="visible" className="w-full" onSubmit={handleSubmit}>
      <motion.h1 variants={row} className="font-display text-[1.8rem] font-bold tracking-tight text-navy leading-tight mb-1.5">
        {s.welcomeBack}
      </motion.h1>
      <motion.p variants={row} className="text-sm text-muted mb-7">{s.loginSubtitle}</motion.p>

      <motion.div variants={row} className="grid grid-cols-2 gap-2.5 mb-5">
        <Button variant="outline" type="button" size="sm" onClick={() => handleOAuth('google')}><GoogleIcon /> Google</Button>
        <Button variant="outline" type="button" size="sm" onClick={() => handleOAuth('apple')}><AppleIcon /> Apple</Button>
      </motion.div>

      <motion.div variants={row} className="relative mb-5">
        <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-navy/[0.09]" /></div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-cream px-3 text-muted/60 tracking-widest">{s.orContinueWith}</span>
        </div>
      </motion.div>

      <motion.div variants={row} className="space-y-1.5 mb-3">
        <Label htmlFor="l-email">{s.email}</Label>
        <Input id="l-email" type="email" placeholder={s.emailPlaceholder} value={email} onChange={e => setEmail(e.target.value)} required />
      </motion.div>

      <motion.div variants={row} className="space-y-1.5 mb-5">
        <div className="flex items-center justify-between">
          <Label htmlFor="l-pwd">{s.password}</Label>
          <button type="button" className="text-xs text-sky-blue hover:underline">{s.forgotPassword}</button>
        </div>
        <div className="relative">
          <Input id="l-pwd" type={showPwd ? 'text' : 'password'} placeholder={s.passwordPlaceholder} value={password} onChange={e => setPassword(e.target.value)} required />
          <button type="button" onClick={onTogglePwd} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] text-muted hover:text-navy transition-colors">
            {showPwd ? s.hide : s.show}
          </button>
        </div>
      </motion.div>

      {error && (
        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-red-500 mb-4 bg-red-50/60 border border-red-100 rounded-lg px-3 py-2">
          {error}
        </motion.p>
      )}

      <motion.div variants={row}>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? '...' : s.logIn}
        </Button>
      </motion.div>

      <motion.p variants={row} className="text-center text-sm text-muted mt-5">
        {s.noAccount}{' '}
        <button type="button" onClick={onSignUp} className="font-semibold text-sky-blue hover:underline">{s.signUp}</button>
      </motion.p>
    </motion.form>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// Sign-up form
// ─────────────────────────────────────────────────────────────────────────────
function SignupForm({ onLogin, showPwd, onTogglePwd, s, onSuccess }: {
  onLogin: () => void; showPwd: boolean; onTogglePwd: () => void; s: AuthDict; onSuccess: () => void
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [verifyMsg, setVerifyMsg] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    const supabase = createClient()
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: { full_name: name },
        emailRedirectTo: `${window.location.origin}/auth/callback`,
      },
    })
    setLoading(false)
    if (error) { setError(error.message); return }
    setVerifyMsg(true)
  }

  const handleOAuth = async (provider: 'google' | 'apple') => {
    const supabase = createClient()
    await supabase.auth.signInWithOAuth({
      provider,
      options: { redirectTo: `${window.location.origin}/auth/callback` },
    })
  }

  if (verifyMsg) {
    return (
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="w-full text-center py-8">
        <div className="w-14 h-14 rounded-full bg-sky-blue/10 flex items-center justify-center mx-auto mb-4">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-sky-blue">
            <path d="M20 6L9 17l-5-5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
        <h2 className="font-display text-xl font-bold text-navy mb-2">Check your email</h2>
        <p className="text-sm text-muted">We sent a confirmation link to <strong>{email}</strong>. Click it to activate your account.</p>
        <button type="button" onClick={onLogin} className="mt-6 text-sm font-semibold text-sky-blue hover:underline">Back to sign in</button>
      </motion.div>
    )
  }

  return (
    <motion.form variants={stagger} initial="hidden" animate="visible" className="w-full" onSubmit={handleSubmit}>
      <motion.h1 variants={row} className="font-display text-[1.8rem] font-bold tracking-tight text-navy leading-tight mb-1.5">
        {s.createAccount}
      </motion.h1>
      <motion.p variants={row} className="text-sm text-muted mb-7">{s.signupSubtitle}</motion.p>

      <motion.div variants={row} className="grid grid-cols-2 gap-2.5 mb-5">
        <Button variant="outline" type="button" size="sm" onClick={() => handleOAuth('google')}><GoogleIcon /> Google</Button>
        <Button variant="outline" type="button" size="sm" onClick={() => handleOAuth('apple')}><AppleIcon /> Apple</Button>
      </motion.div>

      <motion.div variants={row} className="relative mb-5">
        <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-navy/[0.09]" /></div>
        <div className="relative flex justify-center text-xs uppercase">
          <span className="bg-cream px-3 text-muted/60 tracking-widest">{s.orContinueWith}</span>
        </div>
      </motion.div>

      <motion.div variants={row} className="space-y-1.5 mb-3">
        <Label htmlFor="s-name">{s.fullName}</Label>
        <Input id="s-name" type="text" placeholder={s.namePlaceholder} value={name} onChange={e => setName(e.target.value)} required />
      </motion.div>

      <motion.div variants={row} className="space-y-1.5 mb-3">
        <Label htmlFor="s-email">{s.email}</Label>
        <Input id="s-email" type="email" placeholder={s.emailPlaceholder} value={email} onChange={e => setEmail(e.target.value)} required />
      </motion.div>

      <motion.div variants={row} className="space-y-1.5 mb-5">
        <Label htmlFor="s-pwd">{s.password}</Label>
        <div className="relative">
          <Input id="s-pwd" type={showPwd ? 'text' : 'password'} placeholder={s.passwordMin} value={password} onChange={e => setPassword(e.target.value)} required minLength={8} />
          <button type="button" onClick={onTogglePwd} className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[11px] text-muted hover:text-navy transition-colors">
            {showPwd ? s.hide : s.show}
          </button>
        </div>
      </motion.div>

      {error && (
        <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="text-sm text-red-500 mb-4 bg-red-50/60 border border-red-100 rounded-lg px-3 py-2">
          {error}
        </motion.p>
      )}

      <motion.div variants={row}>
        <Button type="submit" className="w-full" disabled={loading}>
          {loading ? '...' : s.createAccount}
        </Button>
      </motion.div>

      <motion.p variants={row} className="text-center text-sm text-muted mt-5">
        {s.alreadyHaveAccount}{' '}
        <button type="button" onClick={onLogin} className="font-semibold text-sky-blue hover:underline">{s.logInLink}</button>
      </motion.p>
    </motion.form>
  )
}

// ─── Inline icons ─────────────────────────────────────────────────────────────
function GoogleIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
    </svg>
  )
}
