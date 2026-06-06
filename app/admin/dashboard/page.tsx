'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { ShoppingBag, Users, Package, TrendingUp, ArrowUpRight, Tag, Clock } from 'lucide-react'
import { getAdminStats, getRecentOrders } from '../actions'
import { useAdminLang } from '../lang-context'
import { t } from '../i18n'

type Stats = { orders: number; revenue: number; products: number; users: number; categories: number }
type RecentOrder = { id: number; created_at: string; status: string; total: number; profiles: { full_name: string | null } | null }

const STATUS_COLORS: Record<string, string> = {
  pending:    'bg-amber-100 text-amber-700',
  processing: 'bg-blue-100 text-blue-700',
  shipped:    'bg-sky-100 text-sky-700',
  delivered:  'bg-emerald-100 text-emerald-700',
  cancelled:  'bg-red-100 text-red-500',
}

function fmtRevenue(n: number): { main: string; unit: string } {
  if (n >= 1_000_000) return { main: (n / 1_000_000).toFixed(1).replace('.0', ''), unit: 'M FCFA' }
  if (n >= 1_000)     return { main: Math.round(n / 1_000).toString(), unit: 'K FCFA' }
  return { main: n.toLocaleString('fr-CM'), unit: 'FCFA' }
}

export default function AdminDashboard() {
  const { lang } = useAdminLang()
  const tr = t(lang)

  const [stats, setStats]               = useState<Stats>({ orders: 0, revenue: 0, products: 0, users: 0, categories: 0 })
  const [recentOrders, setRecentOrders] = useState<RecentOrder[]>([])
  const [loading, setLoading]           = useState(true)
  const [error, setError]               = useState('')

  useEffect(() => {
    Promise.all([getAdminStats(), getRecentOrders()])
      .then(([s, orders]) => { setStats(s); setRecentOrders(orders); setLoading(false) })
      .catch(err => { setError(err?.message ?? 'Failed to load data'); setLoading(false) })
  }, [])

  const fmt = (n: number) => n.toLocaleString('fr-CM') + ' FCFA'
  const rev = fmtRevenue(stats.revenue)

  const CARDS = [
    { label: tr.dashboard.revenue,      main: rev.main,                 unit: rev.unit,     icon: TrendingUp,  gradient: 'from-emerald-400 to-teal-500',  href: '/admin/orders' },
    { label: tr.dashboard.totalOrders,  main: String(stats.orders),     unit: lang === 'fr' ? 'total' : 'total', icon: ShoppingBag, gradient: 'from-blue-400 to-indigo-500', href: '/admin/orders' },
    { label: tr.dashboard.products,     main: String(stats.products),   unit: lang === 'fr' ? 'actifs' : 'active', icon: Package, gradient: 'from-violet-400 to-purple-500', href: '/admin/products' },
    { label: tr.dashboard.categories,   main: String(stats.categories), unit: lang === 'fr' ? 'listées' : 'listed', icon: Tag, gradient: 'from-orange-400 to-rose-500', href: '/admin/categories' },
    { label: tr.dashboard.users,        main: String(stats.users),      unit: lang === 'fr' ? 'inscrits' : 'registered', icon: Users, gradient: 'from-sky-400 to-cyan-500', href: '/admin/users' },
  ]

  return (
    <div className="max-w-6xl space-y-8">

      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 text-sm rounded-2xl px-5 py-4">
          <p className="font-semibold mb-0.5">Database connection error</p>
          <p className="text-red-500 text-xs font-mono">{error}</p>
        </div>
      )}

      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-slate-900">{lang === 'fr' ? 'Vue d\'ensemble' : 'Overview'}</h2>
        <p className="text-sm text-slate-500 mt-1">
          {new Date().toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 xl:grid-cols-5 gap-4">
        {CARDS.map(({ label, main, unit, icon: Icon, gradient, href }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.07, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Link href={href}
              className="group flex flex-col bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all duration-250"
            >
              {/* Icon + gradient pill */}
              <div className={`w-9 h-9 rounded-xl bg-gradient-to-br ${gradient} flex items-center justify-center mb-4 shadow-sm group-hover:scale-110 transition-transform duration-200`}>
                <Icon size={15} className="text-white" />
              </div>

              {/* Value */}
              {loading ? (
                <div className="h-7 w-14 bg-slate-100 rounded-lg animate-pulse mb-1" />
              ) : (
                <div className="flex items-baseline gap-1 mb-0.5">
                  <span className="text-[1.6rem] font-extrabold text-slate-900 leading-none tabular-nums tracking-tight">
                    {main}
                  </span>
                  <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wide leading-none">
                    {unit}
                  </span>
                </div>
              )}

              {/* Label */}
              <p className="text-[11px] font-medium text-slate-400 uppercase tracking-[0.12em] mt-1">{label}</p>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Recent orders */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.38 }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Clock size={15} className="text-slate-400" />
            <h3 className="font-semibold text-slate-800 text-sm">{tr.dashboard.recentOrders}</h3>
          </div>
          <Link href="/admin/orders" className="flex items-center gap-1 text-xs font-medium text-[#7BBDE8] hover:text-[#4a9fd4] transition-colors">
            {lang === 'fr' ? 'Voir tout' : 'View all'} <ArrowUpRight size={12} />
          </Link>
        </div>

        {loading ? (
          <div className="p-8 space-y-3">
            {[...Array(4)].map((_, i) => (
              <div key={i} className="h-10 bg-slate-100 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : recentOrders.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <ShoppingBag size={32} className="text-slate-200 mx-auto mb-3" />
            <p className="text-slate-400 text-sm">{tr.dashboard.noOrders}</p>
          </div>
        ) : (
          <div className="divide-y divide-slate-50">
            {recentOrders.map(o => (
              <div key={o.id} className="flex items-center gap-4 px-6 py-3.5 hover:bg-slate-50/70 transition-colors">
                <div className="w-8 h-8 rounded-xl bg-slate-100 flex items-center justify-center shrink-0">
                  <ShoppingBag size={13} className="text-slate-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-slate-800">{o.profiles?.full_name ?? (lang === 'fr' ? 'Invité' : 'Guest')}</p>
                  <p className="text-[11px] text-slate-400 font-mono">ND-{String(o.id).slice(-8)}</p>
                </div>
                <div className="hidden sm:block text-right">
                  <p className="text-sm font-bold text-slate-900">{fmt(o.total)}</p>
                  <p className="text-[11px] text-slate-400">
                    {new Date(o.created_at).toLocaleDateString(lang === 'fr' ? 'fr-FR' : 'en-GB', { day: 'numeric', month: 'short' })}
                  </p>
                </div>
                <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-semibold capitalize ${STATUS_COLORS[o.status] ?? 'bg-slate-100 text-slate-500'}`}>
                  {lang === 'fr' ? (t('fr').orders.statuses as any)[o.status] ?? o.status : o.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </motion.div>

      {/* Quick actions */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.46 }}
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        {(lang === 'fr' ? [
          { href: '/admin/products',   label: 'Ajouter un produit',    desc: 'Créer une fiche produit',         icon: Package, color: 'text-violet-500 bg-violet-50' },
          { href: '/admin/categories', label: 'Ajouter une catégorie', desc: 'Organiser le catalogue',          icon: Tag,     color: 'text-orange-500 bg-orange-50' },
          { href: '/admin/users',      label: 'Créer un utilisateur',  desc: 'Ajouter un admin ou un client',   icon: Users,   color: 'text-sky-500 bg-sky-50' },
        ] : [
          { href: '/admin/products',   label: 'Add New Product',    desc: 'Create a product listing',    icon: Package, color: 'text-violet-500 bg-violet-50' },
          { href: '/admin/categories', label: 'Add Category',       desc: 'Organise your catalogue',     icon: Tag,     color: 'text-orange-500 bg-orange-50' },
          { href: '/admin/users',      label: 'Create User',        desc: 'Add a new admin or customer', icon: Users,   color: 'text-sky-500 bg-sky-50' },
        ]).map(({ href, label, desc, icon: Icon, color }) => (
          <Link key={href} href={href}
            className="flex items-center gap-4 bg-white rounded-2xl border border-slate-100 shadow-sm p-5 hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 group"
          >
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${color} group-hover:scale-110 transition-transform`}>
              <Icon size={17} />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-800">{label}</p>
              <p className="text-xs text-slate-400 mt-0.5">{desc}</p>
            </div>
            <ArrowUpRight size={14} className="ml-auto text-slate-300 group-hover:text-slate-500 transition-colors shrink-0" />
          </Link>
        ))}
      </motion.div>
    </div>
  )
}
