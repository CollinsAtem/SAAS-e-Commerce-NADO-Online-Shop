'use client'

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, Info, AlertCircle } from 'lucide-react'

type ToastType = 'success' | 'info' | 'error'

interface Toast {
  id: number
  message: string
  type: ToastType
}

interface ToastContextValue {
  showToast: (message: string, type?: ToastType) => void
}

const ToastContext = createContext<ToastContextValue>({ showToast: () => {} })

let counter = 0

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const [mounted, setMounted] = useState(false)

  useEffect(() => setMounted(true), [])

  const showToast = useCallback((message: string, type: ToastType = 'success') => {
    const id = ++counter
    setToasts(prev => [...prev, { id, message, type }])
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3800)
  }, [])

  const icons: Record<ToastType, React.ReactNode> = {
    success: <CheckCircle size={16} className="shrink-0" />,
    info:    <Info size={16} className="shrink-0" />,
    error:   <AlertCircle size={16} className="shrink-0" />,
  }

  const styles: Record<ToastType, string> = {
    success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
    info:    'bg-white border-gray-200 text-gray-800',
    error:   'bg-red-50 border-red-200 text-red-700',
  }

  const toastContainer = (
    <div
      style={{ position: 'fixed', top: '80px', right: '24px', zIndex: 99999 }}
      className="flex flex-col gap-2 pointer-events-none"
    >
      <AnimatePresence>
        {toasts.map(toast => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, x: 60, scale: 0.92 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 40, scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 420, damping: 30 }}
            className={`flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-lg border text-sm font-medium pointer-events-auto max-w-[320px] ${styles[toast.type]}`}
          >
            {icons[toast.type]}
            {toast.message}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      {mounted && createPortal(toastContainer, document.body)}
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
