'use client'

import { createContext, useContext, useState, useEffect } from 'react'

export type Lang = 'en' | 'fr'
type Ctx = { lang: Lang; toggle: () => void }

const LangCtx = createContext<Ctx>({ lang: 'en', toggle: () => {} })

export function AdminLangProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')

  useEffect(() => {
    const s = localStorage.getItem('admin-lang') as Lang | null
    if (s === 'en' || s === 'fr') setLang(s)
  }, [])

  const toggle = () =>
    setLang(l => {
      const n: Lang = l === 'en' ? 'fr' : 'en'
      localStorage.setItem('admin-lang', n)
      return n
    })

  return <LangCtx.Provider value={{ lang, toggle }}>{children}</LangCtx.Provider>
}

export const useAdminLang = () => useContext(LangCtx)
