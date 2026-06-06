'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Plus, Pencil, Trash2, X, Check } from 'lucide-react'
import { getAdminCategories, saveCategory, deleteCategory as deleteCategoryAction } from '../actions'
import { useAdminLang } from '../lang-context'
import { t } from '../i18n'

type Category = {
  id: number; slug: string; name_en: string; name_fr: string
  description_en: string | null; description_fr: string | null
  image_url: string | null; sort_order: number
}
type CategoryForm = Omit<Category, 'id'>

const EMPTY_FORM: CategoryForm = {
  slug: '', name_en: '', name_fr: '', description_en: '', description_fr: '',
  image_url: '', sort_order: 0,
}

export default function AdminCategoriesPage() {
  const { lang } = useAdminLang()
  const tr = t(lang)

  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading]       = useState(true)
  const [modal, setModal]           = useState<'add' | 'edit' | null>(null)
  const [form, setForm]             = useState<CategoryForm>(EMPTY_FORM)
  const [editId, setEditId]         = useState<number | null>(null)
  const [saving, setSaving]         = useState(false)
  const [deleteId, setDeleteId]     = useState<number | null>(null)

  const load = async () => {
    setLoading(true)
    const data = await getAdminCategories()
    setCategories(data)
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const openAdd = () => { setForm(EMPTY_FORM); setEditId(null); setModal('add') }

  const openEdit = (c: Category) => {
    setForm({ slug: c.slug, name_en: c.name_en, name_fr: c.name_fr, description_en: c.description_en ?? '', description_fr: c.description_fr ?? '', image_url: c.image_url ?? '', sort_order: c.sort_order })
    setEditId(c.id)
    setModal('edit')
  }

  const save = async () => {
    setSaving(true)
    try {
      await saveCategory(form as Record<string, unknown>, modal === 'edit' ? editId ?? undefined : undefined)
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
    try { await deleteCategoryAction(deleteId) } catch (e: any) { alert('Error: ' + e.message) }
    setDeleteId(null)
    load()
  }

  const F = (key: keyof CategoryForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm(f => ({ ...f, [key]: e.target.value }))

  return (
    <div className="max-w-5xl">
      <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{tr.categories.title}</h2>
          <p className="text-sm text-gray-500 mt-0.5">{categories.length} {lang === 'fr' ? 'catégories' : 'categories'}</p>
        </div>
        <button onClick={openAdd}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#001D39] text-white text-sm font-semibold rounded-xl hover:bg-[#0A4174] transition-colors">
          <Plus size={15} /> {tr.categories.addCategory}
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(3)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden animate-pulse">
              <div className="h-36 bg-gray-100" />
              <div className="p-4 space-y-2">
                <div className="h-4 bg-gray-100 rounded w-3/4" />
                <div className="h-3 bg-gray-100 rounded w-1/2" />
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 20, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.32, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
            >
              <div className="relative h-36 bg-gray-100">
                {c.image_url ? (
                  <Image src={c.image_url} alt={c.name_en} fill className="object-cover" />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-300 text-xs">No image</div>
                )}
              </div>
              <div className="p-4">
                <p className="font-bold text-gray-900 text-sm">{c.name_en}</p>
                <p className="text-xs text-gray-400 mt-0.5 mb-1">{c.name_fr}</p>
                <p className="text-[11px] font-mono text-gray-400 bg-gray-50 rounded px-2 py-0.5 inline-block">{c.slug}</p>
                {c.description_en && (
                  <p className="text-xs text-gray-500 mt-2 line-clamp-2">{c.description_en}</p>
                )}
                <div className="flex gap-2 mt-4">
                  <button onClick={() => openEdit(c)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-gray-200 text-xs font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                    <Pencil size={12} /> {tr.categories.edit}
                  </button>
                  <button onClick={() => setDeleteId(c.id)}
                    className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-xl border border-red-100 text-xs font-semibold text-red-400 hover:bg-red-50 transition-colors">
                    <Trash2 size={12} /> {tr.categories.delete}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Add / Edit Modal */}
      {modal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl w-full max-w-xl shadow-2xl my-8">
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <h3 className="font-bold text-gray-900 text-lg">{modal === 'add' ? tr.categories.addCategory : (lang === 'fr' ? 'Modifier la catégorie' : 'Edit Category')}</h3>
              <button onClick={() => setModal(null)} className="w-8 h-8 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <X size={15} />
              </button>
            </div>

            <div className="px-6 py-6 grid grid-cols-2 gap-4">
              <Field label="Slug *" hint="URL-safe, e.g. electronics" colSpan>
                <input value={form.slug} onChange={F('slug')} placeholder="electronics" className={INPUT} />
              </Field>
              <Field label="Name (English) *">
                <input value={form.name_en} onChange={F('name_en')} placeholder="Electronics" className={INPUT} />
              </Field>
              <Field label="Name (French) *">
                <input value={form.name_fr} onChange={F('name_fr')} placeholder="Électronique" className={INPUT} />
              </Field>
              <Field label="Description (English)" colSpan>
                <textarea value={form.description_en ?? ''} onChange={F('description_en')} rows={2} placeholder="Short category description…" className={INPUT + ' resize-none'} />
              </Field>
              <Field label="Description (French)" colSpan>
                <textarea value={form.description_fr ?? ''} onChange={F('description_fr')} rows={2} placeholder="Description courte…" className={INPUT + ' resize-none'} />
              </Field>
              <Field label="Image URL" colSpan>
                <input value={form.image_url ?? ''} onChange={F('image_url')} placeholder="https://…/category.jpg" className={INPUT} />
              </Field>
              <Field label="Sort Order">
                <input type="number" value={form.sort_order} onChange={e => setForm(f => ({ ...f, sort_order: Number(e.target.value) }))} placeholder="0" className={INPUT} />
              </Field>
            </div>

            <div className="px-6 py-4 border-t border-gray-100 flex gap-3 justify-end">
              <button onClick={() => setModal(null)} className="px-5 py-2.5 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">
                {lang === 'fr' ? 'Annuler' : 'Cancel'}
              </button>
              <button onClick={save} disabled={saving || !form.slug || !form.name_en || !form.name_fr}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#001D39] text-white text-sm font-semibold rounded-xl hover:bg-[#0A4174] transition-colors disabled:opacity-50">
                <Check size={14} /> {saving ? (lang === 'fr' ? 'Enregistrement…' : 'Saving…') : modal === 'add' ? tr.categories.addCategory : (lang === 'fr' ? 'Enregistrer' : 'Save Changes')}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete confirm */}
      {deleteId && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl p-8 max-w-sm w-full shadow-2xl">
            <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 flex items-center justify-center mx-auto mb-4">
              <Trash2 size={20} className="text-red-400" />
            </div>
            <h3 className="font-bold text-gray-900 text-lg text-center mb-1">{lang === 'fr' ? 'Supprimer la catégorie ?' : 'Delete Category?'}</h3>
            <p className="text-sm text-gray-500 text-center mb-6">{lang === 'fr' ? 'Cette action est irréversible. Les produits de cette catégorie seront sans catégorie.' : 'This will permanently delete the category. Products in this category will become uncategorised.'}</p>
            <div className="flex gap-3">
              <button onClick={() => setDeleteId(null)} className="flex-1 py-3 rounded-xl border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-gray-50 transition-colors">{lang === 'fr' ? 'Annuler' : 'Cancel'}</button>
              <button onClick={confirmDelete} className="flex-1 py-3 rounded-xl bg-red-500 text-white text-sm font-semibold hover:bg-red-600 transition-colors">{lang === 'fr' ? 'Supprimer' : 'Delete'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

const INPUT = 'w-full border border-gray-200 rounded-xl px-3.5 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#7BBDE8]/40 focus:border-[#7BBDE8] bg-white'

function Field({ label, hint, children, colSpan }: { label: string; hint?: string; children: React.ReactNode; colSpan?: boolean }) {
  return (
    <div className={colSpan ? 'col-span-2' : ''}>
      <label className="block text-xs font-semibold uppercase tracking-wider text-gray-500 mb-1.5">
        {label} {hint && <span className="normal-case tracking-normal font-normal text-gray-400">— {hint}</span>}
      </label>
      {children}
    </div>
  )
}
