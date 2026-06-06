'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Plus, Pencil, Trash2, X, Check } from 'lucide-react'
import { getAdminProducts, getAdminCategoriesSelect, saveProduct, hideProduct } from '../actions'
import { useAdminLang } from '../lang-context'
import { t } from '../i18n'

type Category = { id: number; name_en: string }
type Product = {
  id: number; name: string; tagline: string; price_fcfa: number
  badge: string | null; image_url: string; alt: string; brand: string
  subcategory: string; is_active: boolean; sort_order: number; rating: number
  category_id: number; categories: { name_en: string } | null
}
type ProductForm = Omit<Product, 'id' | 'categories'>

const EMPTY_FORM: ProductForm = {
  name: '', tagline: '', price_fcfa: 0, badge: '', image_url: '', alt: '',
  brand: '', subcategory: '', is_active: true, sort_order: 0, category_id: 0, rating: 4,
}

export default function AdminProductsPage() {
  const { lang } = useAdminLang()
  const tr = t(lang)

  const [products, setProducts]     = useState<Product[]>([])
  const [categories, setCategories] = useState<Category[]>([])
  const [search, setSearch]         = useState('')
  const [filterCat, setFilterCat]   = useState<number | 'all'>('all')
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'hidden'>('all')
  const [loading, setLoading]       = useState(true)
  const [modal, setModal]           = useState<'add' | 'edit' | null>(null)
  const [form, setForm]             = useState<ProductForm>(EMPTY_FORM)
  const [editId, setEditId]         = useState<number | null>(null)
  const [saving, setSaving]         = useState(false)
  const [deleteId, setDeleteId]     = useState<number | null>(null)

  const load = async () => {
    setLoading(true)
    const [prods, cats] = await Promise.all([getAdminProducts(), getAdminCategoriesSelect()])
    setProducts(prods)
    setCategories(cats)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const filtered = products.filter(p => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.categories?.name_en ?? '').toLowerCase().includes(search.toLowerCase())
    const matchCat    = filterCat === 'all' || p.category_id === filterCat
    const matchStatus = filterStatus === 'all' || (filterStatus === 'active' ? p.is_active : !p.is_active)
    return matchSearch && matchCat && matchStatus
  })

  const openAdd = () => {
    setForm({ ...EMPTY_FORM, category_id: categories[0]?.id ?? 0 })
    setEditId(null)
    setModal('add')
  }

  const openEdit = (p: Product) => {
    setForm({ name: p.name, tagline: p.tagline, price_fcfa: p.price_fcfa, badge: p.badge ?? '', image_url: p.image_url, alt: p.alt, brand: p.brand, subcategory: p.subcategory, is_active: p.is_active, sort_order: p.sort_order, category_id: p.category_id, rating: p.rating ?? 4 })
    setEditId(p.id)
    setModal('edit')
  }

  const save = async () => {
    setSaving(true)
    try {
      await saveProduct(form as Record<string, unknown>, modal === 'edit' ? editId ?? undefined : undefined)
      setModal(null)
      load()
    } catch (e: any) {
      alert('Error: ' + e.message)
    } finally {
      setSaving(false)
    }
  }

  const confirmDelete = async () => {
    if (!deleteId) return
    try { await hideProduct(deleteId) } catch (e: any) { alert('Error: ' + e.message) }
    setDeleteId(null)
    load()
  }

  const fmt = (n: number) => n.toLocaleString('fr-CM') + ' FCFA'
  const F = (key: keyof ProductForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [key]: e.target.value }))

  return (
    <div className="max-w-6xl">
      <div className="flex items-start justify-between mb-6 gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{tr.products.title}</h2>
          <p className="text-sm text-gray-500 mt-0.5">
            {filtered.length !== products.length
              ? `${filtered.length} / ${products.length} ${tr.products.active}`
              : `${products.length} ${tr.products.active}`}
          </p>
        </div>
        <div className="flex flex-wrap gap-2 items-center">
          {/* Search */}
          <div className="relative">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input value={search} onChange={e => setSearch(e.target.value)} placeholder={tr.products.search}
              className="pl-9 pr-4 py-2.5 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#7BBDE8]/50 w-44" />
          </div>
          {/* Category filter */}
          <select
            value={filterCat}
            onChange={e => setFilterCat(e.target.value === 'all' ? 'all' : Number(e.target.value))}
            className="py-2.5 pl-3 pr-8 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#7BBDE8]/50 text-gray-600"
          >
            <option value="all">{lang === 'fr' ? 'Toutes catégories' : 'All Categories'}</option>
            {categories.map(c => <option key={c.id} value={c.id}>{c.name_en}</option>)}
          </select>
          {/* Status filter */}
          <select
            value={filterStatus}
            onChange={e => setFilterStatus(e.target.value as 'all' | 'active' | 'hidden')}
            className="py-2.5 pl-3 pr-8 text-sm border border-gray-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-[#7BBDE8]/50 text-gray-600"
          >
            <option value="all">{lang === 'fr' ? 'Tous les statuts' : 'All Statuses'}</option>
            <option value="active">{tr.products.active_lbl}</option>
            <option value="hidden">{tr.products.hidden_lbl}</option>
          </select>
          {/* Clear filters */}
          {(filterCat !== 'all' || filterStatus !== 'all' || search) && (
            <button
              onClick={() => { setSearch(''); setFilterCat('all'); setFilterStatus('all') }}
              className="flex items-center gap-1.5 px-3 py-2.5 text-xs font-semibold text-gray-500 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
            >
              <X size={12} /> {lang === 'fr' ? 'Effacer' : 'Clear'}
            </button>
          )}
          <button onClick={openAdd}
            className="flex items-center gap-2 px-4 py-2.5 bg-[#001D39] text-white text-sm font-semibold rounded-xl hover:bg-[#0A4174] transition-colors">
            <Plus size={15} /> {tr.products.addProduct}
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                <th className="px-5 py-3 text-left w-12"></th>
                <th className="px-5 py-3 text-left">{tr.products.name}</th>
                <th className="px-5 py-3 text-left">{tr.products.category}</th>
                <th className="px-5 py-3 text-left">{tr.products.brand}</th>
                <th className="px-5 py-3 text-left">{tr.products.price}</th>
                <th className="px-5 py-3 text-left">{tr.products.status}</th>
                <th className="px-5 py-3 text-right">{tr.products.actions}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {loading ? (
                [...Array(5)].map((_, i) => (
                  <tr key={i}>
                    <td colSpan={7} className="px-5 py-3">
                      <div className="h-9 bg-gray-100 rounded-xl animate-pulse" />
                    </td>
                  </tr>
                ))
              ) : filtered.length === 0 ? (
                <tr><td colSpan={7} className="px-5 py-10 text-center text-gray-400">{tr.products.noProducts}</td></tr>
              ) : filtered.map((p, i) => (
                <motion.tr
                  key={p.id}
                  initial={{ opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: i * 0.04, ease: 'easeOut' }}
                  className="hover:bg-gray-50/50 transition-colors"
                >
                  <td className="px-5 py-3">
                    <div className="w-9 h-9 rounded-lg overflow-hidden bg-gray-100 shrink-0">
                      {p.image_url && (
                        <Image src={p.image_url} alt={p.name} width={36} height={36}
                          className="object-contain w-full h-full p-1" />
                      )}
                    </div>
                  </td>
                  <td className="px-5 py-3">
                    <p className="font-semibold text-gray-900 text-sm">{p.name}</p>
                    <p className="text-xs text-gray-400 truncate max-w-[200px]">{p.tagline}</p>
                  </td>
                  <td className="px-5 py-3 text-gray-600 text-xs">{p.categories?.name_en ?? '—'}</td>
                  <td className="px-5 py-3 text-gray-600 text-xs">{p.brand || '—'}</td>
                  <td className="px-5 py-3 font-semibold text-gray-900">{fmt(p.price_fcfa)}</td>
                  <td className="px-5 py-3">
                    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold border ${p.is_active ? 'bg-green-50 text-green-700 border-green-200' : 'bg-gray-50 text-gray-500 border-gray-200'}`}>
                      {p.is_active ? tr.products.active_lbl : tr.products.hidden_lbl}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-right">
                    <div className="flex gap-1.5 justify-end">
                      <button onClick={() => openEdit(p)} className="p-1.5 rounded-lg text-gray-400 hover:text-[#001D39] hover:bg-gray-100 transition-colors" title="Edit">
                        <Pencil size={14} />
                      </button>
                      <button onClick={() => setDeleteId(p.id)} className="p-1.5 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors" title="Hide">
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Add / Edit Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-2xl shadow-2xl my-8">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-lg">{modal === 'add' ? tr.products.addProduct : (lang === 'fr' ? 'Modifier le produit' : 'Edit Product')}</h3>
              <button onClick={() => setModal(null)} className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <X size={15} />
              </button>
            </div>

            <div className="px-6 py-6 grid grid-cols-2 gap-4">
              <Field label="Product Name *" colSpan>
                <input value={form.name} onChange={F('name')} placeholder="Aura Buds Pro" className={INPUT} />
              </Field>
              <Field label="Tagline *" colSpan>
                <input value={form.tagline} onChange={F('tagline')} placeholder="Short product description" className={INPUT} />
              </Field>
              <Field label="Category *">
                <select value={form.category_id} onChange={e => setForm(f => ({ ...f, category_id: Number(e.target.value) }))} className={INPUT}>
                  <option value={0} disabled>Select category</option>
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name_en}</option>)}
                </select>
              </Field>
              <Field label="Brand">
                <input value={form.brand} onChange={F('brand')} placeholder="NADO" className={INPUT} />
              </Field>
              <Field label="Price (FCFA) *">
                <input type="number" value={form.price_fcfa || ''} onChange={e => setForm(f => ({ ...f, price_fcfa: Number(e.target.value) }))} placeholder="179000" className={INPUT} />
              </Field>
              <Field label="Badge (optional)">
                <input value={form.badge ?? ''} onChange={F('badge')} placeholder="New · Sale · Hot" className={INPUT} />
              </Field>
              <Field label="Image URL *" colSpan>
                <input value={form.image_url} onChange={F('image_url')} placeholder="https://…/product.jpg" className={INPUT} />
              </Field>
              <Field label="Image Alt Text">
                <input value={form.alt} onChange={F('alt')} placeholder="Product image description" className={INPUT} />
              </Field>
              <Field label="Subcategory">
                <input value={form.subcategory} onChange={F('subcategory')} placeholder="Wireless Earbuds" className={INPUT} />
              </Field>
              <Field label="Rating (1–5)">
                <select value={form.rating} onChange={e => setForm(f => ({ ...f, rating: Number(e.target.value) }))} className={INPUT}>
                  {[1,2,3,4,5].map(r => <option key={r} value={r}>{r} star{r > 1 ? 's' : ''}</option>)}
                </select>
              </Field>
              <Field label="Sort Order">
                <input type="number" value={form.sort_order} onChange={e => setForm(f => ({ ...f, sort_order: Number(e.target.value) }))} placeholder="0" className={INPUT} />
              </Field>
              <Field label="Status">
                <label className="flex items-center gap-3 cursor-pointer mt-1">
                  <input type="checkbox" checked={form.is_active} onChange={e => setForm(f => ({ ...f, is_active: e.target.checked }))} className="w-4 h-4 accent-[#001D39]" />
                  <span className="text-sm text-gray-700">Active (visible on storefront)</span>
                </label>
              </Field>
            </div>

            <div className="px-6 py-4 border-t border-gray-100 flex gap-3 justify-end">
              <button onClick={() => setModal(null)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button onClick={save} disabled={saving || !form.name || !form.price_fcfa || !form.image_url}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#001D39] text-white text-sm font-semibold rounded-xl hover:bg-[#0A4174] transition-colors disabled:opacity-50">
                <Check size={14} /> {saving ? 'Saving…' : modal === 'add' ? 'Create Product' : 'Save Changes'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete / Hide confirm */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center mx-auto mb-4">
              <Trash2 size={20} className="text-red-400" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg text-center mb-1">Hide Product?</h3>
            <p className="text-sm text-gray-500 text-center mb-6">The product will be hidden from the storefront. You can re-activate it by editing it.</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">Cancel</button>
              <button onClick={confirmDelete} className="flex-1 py-3 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors">Hide</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const INPUT = 'w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#7BBDE8]/40 focus:border-[#7BBDE8] bg-white'

function Field({ label, children, colSpan }: { label: string; children: React.ReactNode; colSpan?: boolean }) {
  return (
    <div className={colSpan ? 'col-span-2' : ''}>
      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">{label}</label>
      {children}
    </div>
  )
}
