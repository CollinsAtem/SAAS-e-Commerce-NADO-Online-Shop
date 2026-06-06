'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Search, UserPlus, X, Check } from 'lucide-react'
import { getAdminUsers, createUser as createUserAction } from '../actions'
import { useAdminLang } from '../lang-context'
import { t } from '../i18n'

type Profile = { id: string; full_name: string | null; phone: string | null; created_at: string }

export default function AdminUsersPage() {
  const { lang } = useAdminLang()
  const tr = t(lang)

  const [profiles, setProfiles] = useState<Profile[]>([])
  const [search, setSearch]     = useState('')
  const [loading, setLoading]   = useState(true)
  const [modal, setModal]       = useState(false)
  const [email, setEmail]       = useState('')
  const [password, setPassword] = useState('')
  const [saving, setSaving]     = useState(false)
  const [result, setResult]     = useState<{ ok: boolean; msg: string } | null>(null)

  const load = async () => {
    setLoading(true)
    const data = await getAdminUsers()
    setProfiles(data)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const filtered = profiles.filter(p =>
    (p.full_name ?? '').toLowerCase().includes(search.toLowerCase())
  )

  const createUser = async () => {
    setSaving(true)
    setResult(null)
    try {
      await createUserAction(email, password)
      setResult({ ok: true, msg: `Account created for ${email}. Email verification is pre-confirmed.` })
      setEmail('')
      setPassword('')
      setTimeout(() => { setModal(false); setResult(null); load() }, 2500)
    } catch (e: any) {
      setResult({ ok: false, msg: e.message })
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{tr.users.title}</h2>
          <p className="text-sm text-gray-500 mt-0.5">{profiles.length} {tr.users.registered}</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder={tr.users.search}
              className="pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#7BBDE8]/50 w-52" />
          </div>
          <button onClick={() => { setModal(true); setResult(null) }}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#001D39] text-white text-sm font-semibold rounded-xl hover:bg-[#0A4174] transition-colors">
            <UserPlus size={15} /> {tr.users.addUser}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <th className="px-5 py-3 text-left">{tr.users.name}</th>
                <th className="px-5 py-3 text-left">{tr.users.phone}</th>
                <th className="px-5 py-3 text-left">{tr.users.joined}</th>
                <th className="px-5 py-3 text-left">{tr.users.userId}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                [...Array(4)].map((_, i) => (
                  <tr key={i}>
                    <td colSpan={4} className="px-5 py-3">
                      <div className="h-8 bg-gray-100 rounded-xl animate-pulse" />
                    </td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr><td colSpan={4} className="px-5 py-10 text-center text-gray-400">{tr.users.noUsers}</td></tr>
              ) : filtered.map((p, i) => (
                <motion.tr
                  key={p.id}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: i * 0.04, ease: 'easeOut' }}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-5 py-4 font-semibold text-gray-900">{p.full_name ?? <span className="text-gray-400 font-normal">—</span>}</td>
                  <td className="px-5 py-4 text-gray-600">{p.phone ?? <span className="text-gray-400">—</span>}</td>
                  <td className="px-5 py-4 text-gray-600">{new Date(p.created_at).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                  <td className="px-5 py-4 font-mono text-xs text-gray-400 truncate max-w-[180px]">{p.id}</td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add User Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-lg">{tr.users.createUser}</h3>
              <button onClick={() => setModal(false)} className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
                <X size={15} />
              </button>
            </div>

            <div className="px-6 py-6 flex flex-col gap-4">
              {result && (
                <div className={`rounded-xl px-4 py-3 text-sm ${result.ok ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-600 border border-red-200'}`}>
                  {result.msg}
                </div>
              )}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">{tr.users.email}</label>
                <input type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="user@example.com"
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7BBDE8]/40" />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">{tr.users.password}</label>
                <input type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder={lang === 'fr' ? 'Min. 6 caractères' : 'Min. 6 characters'}
                  className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#7BBDE8]/40" />
              </div>
            </div>

            <div className="px-6 py-4 border-t border-gray-100 flex gap-3">
              <button onClick={() => setModal(false)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">{tr.users.cancel}</button>
              <button onClick={createUser} disabled={saving || !email || password.length < 6}
                className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-[#001D39] text-white text-sm font-semibold hover:bg-[#0A4174] transition-colors disabled:opacity-50">
                <Check size={14} /> {saving ? tr.users.creating : tr.users.create}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
