'use client'

import { useState, useMemo, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart, ShoppingCart, Eye, SlidersHorizontal,
  ChevronDown, ChevronRight, Star, Search, X, ArrowUpRight,
} from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { useCart } from '@/lib/cart-context'
import { useWishlist } from '@/lib/wishlist-context'
import { useLanguage } from '@/lib/language-context'
import { getCategoriesPageData } from './actions'

type CategoryProduct = {
  id: number; name: string; tagline: string; price: string; priceVal: number
  badge: string | null; image: string; alt: string; subcategory: string; brand: string; rating: number
}
type CategoryMeta = {
  id: string; label: string; heroImage: string; heroTitle: string; heroTagline: string
  subcategories: { label: string; count: number }[]; brands: string[]
}

/* ─────────────────────────────────────────────────────────────────── */
/*  Page                                                               */
/* ─────────────────────────────────────────────────────────────────── */

export default function CategoriesPage() {
  const { lang } = useLanguage()
  const [activeCatId, setActiveCatId]           = useState('electronics')
  const [activeSub, setActiveSub]               = useState('All')
  const { items: cartItemsCtx, addItem, removeItem } = useCart()
  const { toggle: toggleWishlistCtx, has: isWishlisted } = useWishlist()
  const [sortBy, setSortBy]                     = useState('popular')
  const [maxPrice, setMaxPrice]                 = useState(1500000)
  const [selectedBrands, setSelectedBrands]     = useState<Set<string>>(new Set())
  const [searchQuery, setSearchQuery]           = useState('')
  const [sidebarOpen, setSidebarOpen]           = useState(false)
  const [quickViewProduct, setQuickViewProduct] = useState<CategoryProduct | null>(null)
  const [categoryMeta, setCategoryMeta]         = useState<CategoryMeta[]>([])
  const [categoryProducts, setCategoryProducts] = useState<Record<string, CategoryProduct[]>>({})
  const [loading, setLoading]                   = useState(true)

  useEffect(() => {
    async function load() {
      const { cats, prods } = await getCategoriesPageData()
      if (!cats.length && !prods.length) { setLoading(false); return }

      // Build categoryMeta
      const meta: CategoryMeta[] = cats.map(c => {
        const catProds = prods.filter((p: any) => p.categories?.slug === c.slug)
        const subCounts: Record<string, number> = {}
        const brandsSet = new Set<string>()
        catProds.forEach((p: any) => {
          subCounts[p.subcategory] = (subCounts[p.subcategory] ?? 0) + 1
          if (p.brand) brandsSet.add(p.brand)
        })
        const subcategories = [
          { label: 'All', count: catProds.length },
          ...Object.entries(subCounts).map(([label, count]) => ({ label, count })),
        ]
        return {
          id: c.slug,
          label: lang === 'FR' ? c.name_fr : c.name_en,
          heroImage: c.image_url,
          heroTitle: lang === 'FR' ? c.name_fr : c.name_en,
          heroTagline: lang === 'FR' ? (c.description_fr ?? '') : (c.description_en ?? ''),
          subcategories,
          brands: Array.from(brandsSet),
        }
      })
      setCategoryMeta(meta)
      if (meta.length > 0) setActiveCatId(prev => prev === 'electronics' && !meta.find(m => m.id === 'electronics') ? meta[0].id : prev)

      // Build categoryProducts
      const bySlug: Record<string, CategoryProduct[]> = {}
      prods.forEach((p: any) => {
        const slug = p.categories?.slug
        if (!slug) return
        if (!bySlug[slug]) bySlug[slug] = []
        bySlug[slug].push({
          id: p.id,
          name: p.name,
          tagline: p.tagline,
          price: p.price_fcfa.toLocaleString('fr-CM') + ' FCFA',
          priceVal: p.price_fcfa,
          badge: p.badge,
          image: p.image_url,
          alt: p.alt,
          subcategory: p.subcategory,
          brand: p.brand,
          rating: p.rating,
        })
      })
      setCategoryProducts(bySlug)
      setLoading(false)
    }
    load()
  }, [lang])

  const currentCat   = categoryMeta.find(c => c.id === activeCatId) ?? {
    id: activeCatId, label: '', heroImage: '', heroTitle: '', heroTagline: '', subcategories: [{ label: 'All', count: 0 }], brands: [],
  }
  const rawProducts  = categoryProducts[activeCatId] ?? []

  const filtered = useMemo(() => {
    let list = [...rawProducts]
    if (activeSub !== 'All')       list = list.filter(p => p.subcategory === activeSub)
    if (maxPrice < 1500000)        list = list.filter(p => p.priceVal <= maxPrice)
    if (selectedBrands.size > 0)   list = list.filter(p => selectedBrands.has(p.brand))
    if (searchQuery.trim())        list = list.filter(p =>
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.tagline.toLowerCase().includes(searchQuery.toLowerCase())
    )
    if (sortBy === 'price-asc')    list.sort((a, b) => a.priceVal - b.priceVal)
    if (sortBy === 'price-desc')   list.sort((a, b) => b.priceVal - a.priceVal)
    if (sortBy === 'rating')       list.sort((a, b) => b.rating - a.rating)
    return list
  }, [rawProducts, activeSub, maxPrice, selectedBrands, searchQuery, sortBy])

  const handleCategoryChange = (id: string) => {
    setActiveCatId(id)
    setActiveSub('All')
    setSelectedBrands(new Set())
    setMaxPrice(1500000)
    setSearchQuery('')
  }

  const toggleWishlist = (id: number) => toggleWishlistCtx(id)

  const toggleCart = (id: number) => {
    if (cartItemsCtx.some(ci => ci.id === id)) removeItem(id)
    else addItem(id, 1)
  }

  const toggleBrand = (brand: string) =>
    setSelectedBrands(prev => { const s = new Set(prev); s.has(brand) ? s.delete(brand) : s.add(brand); return s })

  const clearFilters = () => {
    setActiveSub('All')
    setSelectedBrands(new Set())
    setMaxPrice(1500000)
    setSearchQuery('')
  }

  const hasActiveFilters = activeSub !== 'All' || selectedBrands.size > 0 || maxPrice < 1500000 || searchQuery.trim() !== ''

  return (
    <>
      <Navbar />
      <main className="flex-grow bg-cream min-h-screen">

        {/* ── Hero ──────────────────────────────────────────────────── */}
        <div className="relative h-[56vh] min-h-[360px] overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCatId + '-bg'}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {currentCat.heroImage && (
                <Image
                  src={currentCat.heroImage}
                  alt={currentCat.heroTitle}
                  fill
                  priority
                  className="object-cover"
                  sizes="100vw"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-r from-navy/85 via-navy/55 to-navy/20" />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent" />
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 h-full max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge flex flex-col justify-end pb-14">
            {/* Breadcrumb */}
            <div className="flex items-center gap-1.5 text-cream/50 text-xs mb-5 tracking-wide">
              <Link href="/" className="hover:text-cream transition-colors">Home</Link>
              <ChevronRight size={11} />
              <span className="text-cream/80">Collections</span>
              <ChevronRight size={11} />
              <span className="text-sky-blue">{currentCat.label}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCatId + '-text'}
                initial={{ opacity: 0, y: 22 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                <p className="text-sky-blue text-[11px] font-semibold uppercase tracking-[0.32em] mb-3">
                  — Collections
                </p>
                <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold text-cream leading-[1.08] mb-4 max-w-xl">
                  {currentCat.heroTitle}
                </h1>
                <p className="text-cream/65 text-sm md:text-base max-w-sm leading-relaxed">
                  {currentCat.heroTagline}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* ── Category Tabs ─────────────────────────────────────────── */}
        <div className="sticky top-0 z-20 bg-cream/95 backdrop-blur-md border-b border-muted-light/30 shadow-nav">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge">
            <div className="flex items-center gap-1 overflow-x-auto hide-scrollbar">
              {categoryMeta.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`relative shrink-0 px-5 py-4 text-sm font-semibold transition-colors whitespace-nowrap
                    ${activeCatId === cat.id ? 'text-navy' : 'text-muted hover:text-navy'}`}
                >
                  {cat.label}
                  {activeCatId === cat.id && (
                    <motion.span
                      layoutId="catUnderline"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-navy rounded-full"
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ── Main layout ───────────────────────────────────────────── */}
        <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge py-10">

          {/* Mobile: filter trigger */}
          <div className="flex items-center justify-between mb-6 md:hidden">
            <span className="text-sm text-muted">{filtered.length} products</span>
            <button
              onClick={() => setSidebarOpen(true)}
              className="flex items-center gap-2 px-4 py-2 rounded-full border border-muted-light text-sm font-medium text-muted hover:border-navy hover:text-navy transition-colors"
            >
              <SlidersHorizontal size={14} />
              Filters {hasActiveFilters && <span className="w-2 h-2 rounded-full bg-sky-blue" />}
            </button>
          </div>

          <div className="flex gap-10">

            {/* ── Sidebar overlay (mobile) ─────────────────────────── */}
            <AnimatePresence>
              {sidebarOpen && (
                <>
                  <motion.div
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="fixed inset-0 bg-navy/40 backdrop-blur-sm z-30 md:hidden"
                    onClick={() => setSidebarOpen(false)}
                  />
                  <motion.aside
                    initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
                    transition={{ type: 'spring', damping: 28, stiffness: 300 }}
                    className="fixed left-0 top-0 bottom-0 w-72 bg-cream z-40 overflow-y-auto p-6 shadow-2xl md:hidden"
                  >
                    <div className="flex items-center justify-between mb-7">
                      <h3 className="font-display font-bold text-lg text-navy">Filters</h3>
                      <button onClick={() => setSidebarOpen(false)} className="text-muted hover:text-navy p-1">
                        <X size={20} />
                      </button>
                    </div>
                    <SidebarContent
                      category={currentCat}
                      activeSub={activeSub} setActiveSub={setActiveSub}
                      selectedBrands={selectedBrands} toggleBrand={toggleBrand}
                      maxPrice={maxPrice} setMaxPrice={setMaxPrice}
                      hasActiveFilters={hasActiveFilters} onClear={clearFilters}
                    />
                  </motion.aside>
                </>
              )}
            </AnimatePresence>

            {/* ── Sidebar (desktop) ────────────────────────────────── */}
            <aside className="hidden md:block w-56 lg:w-60 shrink-0">
              <SidebarContent
                category={currentCat}
                activeSub={activeSub} setActiveSub={setActiveSub}
                selectedBrands={selectedBrands} toggleBrand={toggleBrand}
                maxPrice={maxPrice} setMaxPrice={setMaxPrice}
                hasActiveFilters={hasActiveFilters} onClear={clearFilters}
              />
            </aside>

            {/* ── Product area ─────────────────────────────────────── */}
            <div className="flex-1 min-w-0">

              {/* Sort / search bar */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
                <p className="text-sm text-muted">
                  Showing <span className="font-semibold text-navy">{filtered.length}</span> products
                </p>
                <div className="flex items-center gap-2.5 flex-wrap">
                  {/* Search */}
                  <div className="relative">
                    <Search size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
                    <input
                      type="text"
                      placeholder="Search…"
                      value={searchQuery}
                      onChange={e => setSearchQuery(e.target.value)}
                      className="pl-8 pr-3 py-2 text-sm rounded-full border border-muted-light focus:border-sky-blue focus:outline-none bg-white w-40 sm:w-48 transition-colors"
                    />
                    {searchQuery && (
                      <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-navy">
                        <X size={12} />
                      </button>
                    )}
                  </div>
                  {/* Sort */}
                  <div className="relative">
                    <select
                      value={sortBy}
                      onChange={e => setSortBy(e.target.value)}
                      className="appearance-none pl-4 pr-8 py-2 text-sm rounded-full border border-muted-light focus:border-sky-blue focus:outline-none bg-white cursor-pointer text-navy"
                    >
                      <option value="popular">Most Popular</option>
                      <option value="newest">Newest</option>
                      <option value="price-asc">Price: Low → High</option>
                      <option value="price-desc">Price: High → Low</option>
                      <option value="rating">Top Rated</option>
                    </select>
                    <ChevronDown size={13} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Grid */}
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div
                    key="skeleton"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                  >
                    {[1, 2, 3, 4, 5, 6].map(i => (
                      <div key={i} className="bg-cream rounded-2xl overflow-hidden shadow-card animate-pulse">
                        <div className="aspect-[4/5] bg-navy/8" />
                        <div className="p-4 flex flex-col gap-2.5">
                          <div className="h-2.5 w-16 bg-navy/8 rounded-full" />
                          <div className="h-4 w-full bg-navy/8 rounded-full" />
                          <div className="h-3 w-3/4 bg-navy/8 rounded-full" />
                          <div className="h-px bg-cream-mid my-0.5" />
                          <div className="flex justify-between items-center">
                            <div className="h-4 w-24 bg-navy/8 rounded-full" />
                            <div className="h-7 w-14 bg-navy/8 rounded-full" />
                          </div>
                        </div>
                      </div>
                    ))}
                  </motion.div>
                ) : (
                  <motion.div
                    key={activeCatId + activeSub + sortBy}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5"
                  >
                    {filtered.map((p, i) => (
                      <ProductCard
                        key={p.id}
                        product={p}
                        index={i}
                        isWishlisted={isWishlisted(p.id)}
                        isInCart={cartItemsCtx.some(ci => ci.id === p.id)}
                        onWishlist={() => toggleWishlist(p.id)}
                        onCart={() => toggleCart(p.id)}
                        onQuickView={() => setQuickViewProduct(p)}
                      />
                    ))}

                    {filtered.length === 0 && (
                      <div className="col-span-3 py-24 text-center">
                        <p className="text-muted text-sm mb-4">No products match your current filters.</p>
                        <button onClick={clearFilters} className="text-sm text-sky-blue font-medium hover:underline">
                          Clear all filters
                        </button>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </main>
      <Footer />

      {/* ── Quick View Panel ──────────────────────────────────────────── */}
      <AnimatePresence>
        {quickViewProduct && (
          <>
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              className="fixed inset-0 bg-navy/40 backdrop-blur-sm z-50"
              onClick={() => setQuickViewProduct(null)}
            />
            <motion.aside
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 340, damping: 34 }}
              className="fixed right-0 top-0 bottom-0 w-full max-w-[420px] bg-cream z-50 overflow-y-auto"
            >
              {/* Header */}
              <div className="sticky top-0 bg-cream/95 backdrop-blur-md border-b border-muted-light/30 px-5 py-4 flex items-center justify-between z-10">
                <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-muted">Quick View</p>
                <button
                  onClick={() => setQuickViewProduct(null)}
                  className="w-8 h-8 rounded-xl bg-navy/8 hover:bg-navy/15 flex items-center justify-center text-navy/50 hover:text-navy transition-colors"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="p-5 flex flex-col gap-5">
                {/* Image */}
                <div className="relative aspect-square bg-[#F0EBE3] rounded-2xl overflow-hidden">
                  <Image
                    src={quickViewProduct.image}
                    alt={quickViewProduct.alt}
                    fill
                    className="object-contain p-10 mix-blend-darken"
                    sizes="420px"
                  />
                  {quickViewProduct.badge && (
                    <span className="absolute top-3 left-3 bg-deep-blue text-cream text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                      {quickViewProduct.badge}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div>
                  {/* Brand + subcategory chips */}
                  <div className="flex items-center gap-2 mb-2 flex-wrap">
                    <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-sky-blue">{quickViewProduct.brand}</span>
                    <span className="w-1 h-1 rounded-full bg-muted-light" />
                    <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-muted">{quickViewProduct.subcategory}</span>
                  </div>

                  <h2 className="font-display text-2xl font-bold text-navy leading-tight mb-1">{quickViewProduct.name}</h2>
                  <p className="text-sm text-muted mb-4 leading-relaxed">{quickViewProduct.tagline}</p>

                  {/* Stars */}
                  <div className="flex items-center gap-2 mb-5">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star key={j} size={13}
                          className={j < quickViewProduct.rating ? 'text-amber-400 fill-amber-400' : 'text-muted-light'} />
                      ))}
                    </div>
                    <span className="text-xs text-muted font-medium">{quickViewProduct.rating}.0 / 5</span>
                  </div>

                  {/* Price */}
                  <div className="bg-cream-mid rounded-2xl px-4 py-3 mb-5 flex items-center justify-between">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Price</span>
                    <span className="font-display text-xl font-bold text-navy">{quickViewProduct.price}</span>
                  </div>

                  {/* Key info row */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="bg-cream-mid rounded-xl px-3 py-2.5 text-center">
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-muted mb-0.5">Category</p>
                      <p className="text-[12px] font-semibold text-navy truncate">{quickViewProduct.subcategory}</p>
                    </div>
                    <div className="bg-cream-mid rounded-xl px-3 py-2.5 text-center">
                      <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-muted mb-0.5">Rating</p>
                      <p className="text-[12px] font-semibold text-navy">{quickViewProduct.rating} / 5 ★</p>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3 mb-3">
                    <button
                      onClick={() => toggleCart(quickViewProduct.id)}
                      className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-all ${
                        cartItemsCtx.some(ci => ci.id === quickViewProduct.id)
                          ? 'bg-sky-blue/15 border-2 border-sky-blue text-sky-blue'
                          : 'bg-navy text-cream hover:bg-deep-blue shadow-[0_4px_20px_rgba(10,18,35,0.16)]'
                      }`}
                    >
                      <ShoppingCart size={15} />
                      {cartItemsCtx.some(ci => ci.id === quickViewProduct.id) ? 'In Cart' : 'Add to Cart'}
                    </button>
                    <button
                      onClick={() => toggleWishlist(quickViewProduct.id)}
                      className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all ${
                        isWishlisted(quickViewProduct.id)
                          ? 'bg-red-50 border-red-300 text-red-400'
                          : 'border-[#D8D0C8] bg-white/50 text-muted hover:border-red-300 hover:text-red-400'
                      }`}
                      aria-label="Add to wishlist"
                    >
                      <Heart size={17} className={isWishlisted(quickViewProduct.id) ? 'fill-current' : ''} />
                    </button>
                  </div>

                  <Link
                    href={`/products/${quickViewProduct.id}`}
                    className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border border-navy/20 text-sm font-semibold text-navy hover:bg-navy/[0.04] transition-colors"
                    onClick={() => setQuickViewProduct(null)}
                  >
                    View Full Details
                    <ArrowUpRight size={14} />
                  </Link>
                </div>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

/* ─────────────────────────────────────────────────────────────────── */
/*  Sidebar                                                            */
/* ─────────────────────────────────────────────────────────────────── */

function SidebarContent({
  category, activeSub, setActiveSub,
  selectedBrands, toggleBrand,
  maxPrice, setMaxPrice,
  hasActiveFilters, onClear,
}: {
  category: CategoryMeta
  activeSub: string
  setActiveSub: (s: string) => void
  selectedBrands: Set<string>
  toggleBrand: (b: string) => void
  maxPrice: number
  setMaxPrice: (n: number) => void
  hasActiveFilters: boolean
  onClear: () => void
}) {
  return (
    <div className="space-y-8">

      {/* Subcategories */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted">Category</h4>
          {activeSub !== 'All' && (
            <button onClick={() => setActiveSub('All')} className="text-[10px] text-sky-blue font-semibold hover:underline">Reset</button>
          )}
        </div>
        <ul className="space-y-0.5">
          {category.subcategories.map(sub => (
            <li key={sub.label}>
              <button
                onClick={() => setActiveSub(sub.label)}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm transition-all text-left
                  ${activeSub === sub.label
                    ? 'bg-navy text-cream font-semibold shadow-sm'
                    : 'text-muted hover:bg-cream-mid hover:text-navy'
                  }`}
              >
                <span>{sub.label}</span>
                <span className={`text-[10px] font-bold tabular-nums ${activeSub === sub.label ? 'text-cream/50' : 'text-muted-light'}`}>
                  {sub.count}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </div>

      {/* Price range */}
      <div>
        <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted mb-4">Price Range</h4>
        <div className="px-1">
          <input
            type="range"
            min={0}
            max={1500000}
            step={10000}
            value={maxPrice}
            onChange={e => setMaxPrice(Number(e.target.value))}
            className="w-full cursor-pointer accent-navy"
          />
          <div className="flex justify-between mt-2.5">
            <span className="text-[11px] text-muted">0</span>
            <span className="text-[11px] font-semibold text-navy">{maxPrice.toLocaleString()} FCFA</span>
          </div>
        </div>
      </div>

      {/* Brand */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted">Brand</h4>
        </div>
        <ul className="space-y-2.5">
          {category.brands.map(brand => {
            const checked = selectedBrands.has(brand)
            return (
              <li key={brand}>
                <label className="flex items-center gap-3 cursor-pointer group select-none">
                  <div
                    onClick={() => toggleBrand(brand)}
                    className={`w-4 h-4 rounded border-2 flex items-center justify-center transition-all shrink-0
                      ${checked ? 'bg-navy border-navy' : 'border-muted-light group-hover:border-sky-blue'}`}
                  >
                    {checked && (
                      <svg width="8" height="6" viewBox="0 0 8 6" fill="none">
                        <path d="M1 3L3 5L7 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    )}
                  </div>
                  <span
                    onClick={() => toggleBrand(brand)}
                    className={`text-sm transition-colors ${checked ? 'text-navy font-medium' : 'text-muted group-hover:text-navy'}`}
                  >
                    {brand}
                  </span>
                </label>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Rating */}
      <div>
        <h4 className="text-[10px] font-bold uppercase tracking-[0.22em] text-muted mb-4">Rating</h4>
        <div className="space-y-2">
          {[5, 4, 3].map(r => (
            <button key={r} className="flex items-center gap-1.5 group">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={12}
                  className={i < r ? 'text-amber-400 fill-amber-400' : 'text-muted-light'}
                />
              ))}
              <span className="text-xs text-muted group-hover:text-navy transition-colors ml-1">& up</span>
            </button>
          ))}
        </div>
      </div>

      {/* Clear */}
      {hasActiveFilters && (
        <button
          onClick={onClear}
          className="w-full py-2.5 text-sm font-semibold text-muted border border-muted-light rounded-full hover:border-navy hover:text-navy transition-colors"
        >
          Clear All Filters
        </button>
      )}
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────────── */
/*  Product Card                                                        */
/* ─────────────────────────────────────────────────────────────────── */

function ProductCard({
  product, index, isWishlisted, isInCart, onWishlist, onCart, onQuickView,
}: {
  product: CategoryProduct
  index: number
  isWishlisted: boolean
  isInCart: boolean
  onWishlist: () => void
  onCart: () => void
  onQuickView: () => void
}) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, delay: index * 0.055, ease: [0.25, 0.46, 0.45, 0.94] }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="group bg-cream rounded-2xl overflow-hidden shadow-card hover:shadow-bento-hover transition-all duration-300 flex flex-col"
    >
      {/* Image area — click navigates to product page */}
      <Link
        href={`/products/${product.id}`}
        className="relative aspect-[4/5] bg-cream-mid overflow-hidden block"
      >
        <Image
          src={product.image}
          alt={product.alt}
          fill
          loading="lazy"
          className="object-contain p-6 group-hover:scale-105 transition-transform duration-500 mix-blend-darken"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />

        {/* Badge */}
        {product.badge && (
          <span className="absolute top-3 left-3 bg-deep-blue text-cream text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full z-10">
            {product.badge}
          </span>
        )}

        {/* Hover action strip */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
          transition={{ duration: 0.2 }}
          className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 z-10"
        >
          {/* Eye — opens quick-view, stops link navigation */}
          <button
            onClick={e => { e.preventDefault(); e.stopPropagation(); onQuickView() }}
            className="w-9 h-9 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-navy hover:bg-sky-blue hover:text-white transition-colors shadow-md"
            aria-label="Quick view"
          >
            <Eye size={15} />
          </button>
          {/* Heart — wishlist only, no navigation */}
          <button
            onClick={e => { e.preventDefault(); e.stopPropagation(); onWishlist() }}
            className={`w-9 h-9 rounded-full backdrop-blur-sm flex items-center justify-center transition-colors shadow-md
              ${isWishlisted
                ? 'bg-red-50 border border-red-200 text-red-400'
                : 'bg-white/90 text-navy hover:bg-red-50 hover:text-red-400'
              }`}
            aria-label="Add to wishlist"
          >
            <Heart size={15} className={isWishlisted ? 'fill-current' : ''} />
          </button>
          {/* Cart */}
          <button
            onClick={e => { e.preventDefault(); e.stopPropagation(); onCart() }}
            className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors shadow-md
              ${isInCart ? 'bg-sky-blue text-navy' : 'bg-navy text-cream hover:bg-deep-blue'}`}
            aria-label="Add to cart"
          >
            <ShoppingCart size={15} />
          </button>
        </motion.div>
      </Link>

      {/* Info */}
      <div className="p-4 flex flex-col flex-grow">
        {/* Stars */}
        <div className="flex items-center gap-0.5 mb-2">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={10}
              className={i < product.rating ? 'text-amber-400 fill-amber-400' : 'text-muted-light'} />
          ))}
          <span className="text-[10px] text-muted ml-1">({product.rating}.0)</span>
        </div>

        {/* Name → navigates to product page */}
        <Link href={`/products/${product.id}`}>
          <h3 className="font-display text-sm font-bold text-navy leading-snug mb-1 hover:text-sky-blue transition-colors">
            {product.name}
          </h3>
        </Link>
        <p className="text-xs text-muted leading-relaxed flex-grow mb-3">{product.tagline}</p>

        {/* Price + actions */}
        <div className="flex items-center justify-between pt-3 border-t border-cream-mid">
          <span className="font-bold text-sm text-navy">{product.price}</span>
          <div className="flex items-center gap-1.5">
            {/* Heart — only wishlist, no popup */}
            <motion.button
              whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }}
              onClick={e => { e.stopPropagation(); onWishlist() }}
              className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors
                ${isWishlisted
                  ? 'bg-red-50 border-red-300 text-red-400'
                  : 'border-cream-dark text-muted hover:border-red-300 hover:text-red-400'
                }`}
              aria-label="Wishlist"
            >
              <Heart size={12} className={isWishlisted ? 'fill-current' : ''} />
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.12 }} whileTap={{ scale: 0.9 }}
              onClick={e => { e.stopPropagation(); onCart() }}
              className={`w-7 h-7 rounded-full flex items-center justify-center transition-colors
                ${isInCart ? 'bg-sky-blue text-navy' : 'bg-navy text-cream hover:bg-deep-blue'}`}
              aria-label="Add to cart"
            >
              <ShoppingCart size={12} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
