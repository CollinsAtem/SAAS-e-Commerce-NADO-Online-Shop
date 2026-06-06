'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Heart, ShoppingCart, ChevronLeft, ChevronRight,
  Star, Truck, Share2, Minus, Plus, Check, ArrowLeft, X,
} from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { useCart } from '@/lib/cart-context'
import { useWishlist } from '@/lib/wishlist-context'
import { getProductPageData } from './actions'

export default function ProductPage() {
  const params = useParams()
  const rawId = Array.isArray(params.id) ? params.id[0] : params.id
  const productId = Number(rawId)

  const { addItem } = useCart()
  const { toggle: toggleWishlist, has: isWishlisted } = useWishlist()

  type ProductData = {
    product: any; variants: any[]; specs: any[]; related: any[]
  }
  const [data, setData] = useState<ProductData | null>(null)

  useEffect(() => {
    setData(null)
    getProductPageData(productId).then(result => {
      if (result) setData(result)
    })
  }, [productId])

  const [activeVariant, setActiveVariant] = useState(0)
  const [activeImage,   setActiveImage]   = useState(0)
  const [hovered,       setHovered]       = useState(false)
  const [qty,           setQty]           = useState(1)
  const wishlisted = isWishlisted(productId)
  const [inCart,        setInCart]        = useState(false)
  const [addedFlash,    setAddedFlash]    = useState(false)

  const base  = data?.product
  const extra = data ? { variants: data.variants, specs: data.specs } : null

  const variants = (data?.variants?.length ?? 0) > 0
    ? data!.variants.map((v: any) => ({ name: v.name, hex: v.hex_color, images: v.images ?? [] }))
    : [{ name: 'Default', hex: '#0A1223', images: [base?.image_url ?? ''] }]
  const currentVariant = variants[activeVariant]
  const images = (currentVariant.images as string[]).filter(Boolean)
  const total  = images.length

  /* auto-advance */
  useEffect(() => {
    if (hovered || total <= 1) return
    const t = setInterval(() => setActiveImage(p => (p + 1) % total), 3800)
    return () => clearInterval(t)
  }, [hovered, total, activeVariant])

  /* reset image on variant change */
  useEffect(() => { setActiveImage(0) }, [activeVariant])

  const prev = () => setActiveImage(p => (p - 1 + total) % total)
  const next = () => setActiveImage(p => (p + 1) % total)

  const handleAddToCart = () => {
    if (inCart) return
    addItem(productId, qty)
    setInCart(true)
    setAddedFlash(true)
    setTimeout(() => setAddedFlash(false), 1800)
  }

  const catLabel = base?.categories?.name_en ?? 'Categories'
  const related  = data?.related ?? []
  const priceFormatted = base ? base.price_fcfa.toLocaleString('fr-CM') + ' FCFA' : ''

  if (!base) {
    return (
      <>
        <Navbar />
        <main className="bg-cream min-h-screen pt-28 pb-20">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge">
            {data === null ? (
              /* Loading skeleton */
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 xl:gap-14 animate-pulse">
                <div className="bg-gray-200 rounded-3xl aspect-square" />
                <div className="flex flex-col gap-4 pt-4">
                  <div className="h-4 bg-gray-200 rounded w-24" />
                  <div className="h-8 bg-gray-200 rounded w-3/4" />
                  <div className="h-6 bg-gray-200 rounded w-1/3" />
                  <div className="h-10 bg-gray-200 rounded w-1/2 mt-4" />
                </div>
              </div>
            ) : (
              <div className="text-center pt-20">
                <p className="font-display text-2xl text-navy mb-4">Product not found</p>
                <Link href="/categories" className="text-sky-blue hover:underline text-sm">← Back to Categories</Link>
              </div>
            )}
          </div>
        </main>
        <Footer />
      </>
    )
  }

  return (
    <>
      <Navbar />
      <main className="bg-cream min-h-screen">

        {/* Glassmorphism background — coloured blobs the glass card blurs over */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          {/* Sky-blue bloom — top-right, directly behind the info panel on desktop */}
          <div
            className="absolute -top-48 -right-48 w-[820px] h-[820px] rounded-full opacity-[0.30] blur-[100px]"
            style={{ background: 'radial-gradient(circle, #7BBDE8 0%, #5ba8d8 35%, transparent 70%)' }}
          />
          {/* Deep navy — centre-left */}
          <div
            className="absolute top-[30%] -left-48 w-[550px] h-[550px] rounded-full opacity-[0.14] blur-[120px]"
            style={{ background: 'radial-gradient(circle, #001D39 0%, transparent 70%)' }}
          />
          {/* Warm gold accent — lower-right */}
          <div
            className="absolute top-[55%] right-[8%] w-[480px] h-[480px] rounded-full opacity-[0.11] blur-[140px]"
            style={{ background: 'radial-gradient(circle, #C9A84C 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge pt-28 pb-10">

          {/* Breadcrumb */}
          <div className="flex items-center gap-1.5 text-xs text-muted mb-8">
            <Link href="/" className="hover:text-navy transition-colors">Home</Link>
            <ChevronRight size={11} className="text-muted-light" />
            <Link href="/categories" className="hover:text-navy transition-colors">{catLabel}</Link>
            <ChevronRight size={11} className="text-muted-light" />
            <span className="text-navy font-medium truncate max-w-[200px]">{base.name}</span>
          </div>

          {/* Back link (mobile) */}
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-navy transition-colors mb-6 md:hidden"
          >
            <ArrowLeft size={14} />
            Back
          </Link>

          {/* ── Two-panel layout ──────────────────────────────────── */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,55fr)_minmax(0,45fr)] gap-8 xl:gap-14 mb-24">

            {/* ── Gallery ─────────────────────────────────────────── */}
            <div
              className="flex flex-col gap-4"
              onMouseEnter={() => setHovered(true)}
              onMouseLeave={() => setHovered(false)}
            >
              {/* Main image */}
              <div className="relative bg-[#F0EBE3] rounded-3xl overflow-hidden aspect-square md:aspect-[5/4]">

                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${activeVariant}-${activeImage}`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.48, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={images[activeImage]}
                      alt={base.alt}
                      fill
                      priority
                      className="object-contain p-10 md:p-14"
                      sizes="(max-width: 1024px) 100vw, 55vw"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Nav arrows */}
                {total > 1 && (
                  <>
                    <motion.button
                      whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
                      onClick={prev}
                      className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm border border-white/60 flex items-center justify-center text-navy hover:bg-white transition-colors shadow-md z-10"
                      aria-label="Previous image"
                    >
                      <ChevronLeft size={17} />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.08 }} whileTap={{ scale: 0.92 }}
                      onClick={next}
                      className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm border border-white/60 flex items-center justify-center text-navy hover:bg-white transition-colors shadow-md z-10"
                      aria-label="Next image"
                    >
                      <ChevronRight size={17} />
                    </motion.button>
                  </>
                )}

                {/* Progress dots */}
                {total > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                    {images.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setActiveImage(i)}
                        className={`rounded-full transition-all duration-300 ${
                          i === activeImage
                            ? 'w-5 h-1.5 bg-navy'
                            : 'w-1.5 h-1.5 bg-navy/25 hover:bg-navy/50'
                        }`}
                      />
                    ))}
                  </div>
                )}

                {/* Badge */}
                {base.badge && (
                  <span className="absolute top-4 left-4 bg-deep-blue text-cream text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full z-10">
                    {base.badge}
                  </span>
                )}
              </div>

              {/* Thumbnail strip */}
              <div className="flex gap-3 overflow-x-auto pb-1 hide-scrollbar">
                {images.map((src, i) => (
                  <motion.button
                    key={i}
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => setActiveImage(i)}
                    className={`relative w-[72px] h-[72px] shrink-0 rounded-xl overflow-hidden transition-all duration-200 ${
                      i === activeImage
                        ? 'ring-2 ring-navy shadow-md'
                        : 'ring-1 ring-transparent hover:ring-muted-light'
                    }`}
                  >
                    <Image
                      src={src}
                      alt={`View ${i + 1}`}
                      fill
                      className="object-contain p-2 bg-[#F0EBE3]"
                      sizes="72px"
                    />
                  </motion.button>
                ))}
              </div>
            </div>

            {/* ── Info Panel (glassmorphism card) ───────────────────── */}
            <div className="lg:sticky lg:top-[84px] lg:self-start">
              <div className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_12px_56px_rgba(10,18,35,0.12),0_2px_8px_rgba(10,18,35,0.06),inset_0_1px_0_rgba(255,255,255,0.85)] p-6 md:p-8">

                {/* Brand + Share + Close (desktop) */}
                <div className="flex items-center justify-between mb-3">
                  <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-sky-blue">
                    {base.brand}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      className="w-8 h-8 rounded-full border border-white/50 bg-white/30 backdrop-blur-sm flex items-center justify-center text-muted hover:text-navy hover:bg-white/50 transition-all"
                      aria-label="Share product"
                    >
                      <Share2 size={14} />
                    </button>
                    {/* Soft close / back — desktop only */}
                    <Link
                      href="/categories"
                      className="hidden lg:flex w-8 h-8 rounded-full border border-white/50 bg-white/30 backdrop-blur-sm items-center justify-center text-muted/70 hover:text-navy hover:bg-white/60 hover:border-white/70 transition-all"
                      aria-label="Back to categories"
                    >
                      <X size={14} />
                    </Link>
                  </div>
                </div>

                {/* Name */}
                <h1 className="font-display text-2xl md:text-[1.75rem] font-bold text-navy leading-tight mb-2">
                  {base.name}
                </h1>
                {/* Stars */}
                {base.rating > 0 && (
                  <div className="flex items-center gap-2 mb-5">
                    <div className="flex gap-0.5">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i} size={13}
                          className={i < base.rating ? 'text-amber-400 fill-amber-400' : 'text-muted-light'}
                        />
                      ))}
                    </div>
                    <span className="text-sm text-muted">{base.rating}.0</span>
                  </div>
                )}

                {/* Price */}
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="font-display text-[2rem] font-bold text-navy leading-none">
                    {priceFormatted}
                  </span>
                </div>

                <div className="h-px bg-cream-mid mb-6" />

                {/* Color variants */}
                {variants.length > 1 && (
                  <div className="mb-6">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-muted mb-3">
                      Colour —{' '}
                      <span className="text-navy normal-case tracking-normal font-medium text-[13px]">
                        {currentVariant.name}
                      </span>
                    </p>
                    <div className="flex gap-2.5 flex-wrap">
                      {variants.map((v, i) => (
                        <motion.button
                          key={v.name}
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => setActiveVariant(i)}
                          title={v.name}
                          className={`w-9 h-9 rounded-full transition-all duration-200 flex items-center justify-center ${
                            i === activeVariant
                              ? 'ring-2 ring-navy ring-offset-2 ring-offset-cream shadow-md scale-110'
                              : 'ring-1 ring-[#DDD7CE] hover:ring-muted-light'
                          }`}
                          style={{ backgroundColor: v.hex }}
                        >
                          {i === activeVariant && (
                            <Check
                              size={12}
                              className="drop-shadow"
                              style={{
                                color: isLightColor(v.hex) ? '#0A1223' : '#FFFFFF',
                              }}
                            />
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </div>
                )}

                {/* Qty + Add to Cart */}
                <div className="flex gap-2.5 mb-6">
                  {/* Quantity stepper */}
                  <div className="flex items-center border border-[#D8D0C8] rounded-xl overflow-hidden bg-white/40 backdrop-blur-sm">
                    <motion.button
                      whileHover={{ scale: 1.18, color: '#7BBDE8' }}
                      whileTap={{ scale: 0.78, transition: { type: 'spring', stiffness: 600, damping: 14 } }}
                      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                      onClick={() => setQty(q => Math.max(1, q - 1))}
                      className="px-3.5 py-3.5 text-muted hover:bg-sky-blue/8 transition-colors"
                      aria-label="Decrease quantity"
                    >
                      <Minus size={13} />
                    </motion.button>
                    <motion.span
                      key={qty}
                      initial={{ scale: 1.45, opacity: 0.3 }}
                      animate={{ scale: 1, opacity: 1 }}
                      transition={{ duration: 0.09, ease: 'easeOut' }}
                      whileHover={{ scale: 1.18, color: '#001D39' }}
                      className="px-3 text-sm font-bold text-navy min-w-[2.2rem] text-center tabular-nums cursor-default select-none"
                    >
                      {qty}
                    </motion.span>
                    <motion.button
                      whileHover={{ scale: 1.18, color: '#7BBDE8' }}
                      whileTap={{ scale: 0.78, transition: { type: 'spring', stiffness: 600, damping: 14 } }}
                      transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                      onClick={() => setQty(q => q + 1)}
                      className="px-3.5 py-3.5 text-muted hover:bg-sky-blue/8 transition-colors"
                      aria-label="Increase quantity"
                    >
                      <Plus size={13} />
                    </motion.button>
                  </div>

                  {/* Add to cart */}
                  <motion.button
                    whileHover={{ scale: 1.015 }}
                    whileTap={{ scale: 0.985 }}
                    onClick={handleAddToCart}
                    className={`flex-1 flex items-center justify-center gap-2.5 py-3 px-5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                      addedFlash
                        ? 'bg-sky-blue/15 border-2 border-sky-blue text-sky-blue'
                        : inCart
                          ? 'bg-sky-blue/10 border-2 border-sky-blue/50 text-sky-blue'
                          : 'bg-navy text-cream hover:bg-deep-blue shadow-[0_4px_20px_rgba(10,18,35,0.18)]'
                    }`}
                  >
                    {addedFlash ? (
                      <>
                        <Check size={15} />
                        Added!
                      </>
                    ) : (
                      <>
                        <ShoppingCart size={15} />
                        {inCart ? 'In Cart' : 'Add to Cart'}
                      </>
                    )}
                  </motion.button>

                  {/* Wishlist */}
                  <motion.button
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.92 }}
                    onClick={() => toggleWishlist(productId)}
                    className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center transition-all duration-200 ${
                      wishlisted
                        ? 'bg-red-50 border-red-300 text-red-400 shadow-sm'
                        : 'border-[#D8D0C8] bg-white/50 text-muted hover:border-red-300 hover:text-red-400'
                    }`}
                    aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    <Heart size={17} className={wishlisted ? 'fill-current' : ''} />
                  </motion.button>
                </div>

                {/* Running total */}
                {base && (
                  <div className="flex items-center justify-between text-sm px-0.5 -mt-2 mb-5">
                    <span className="text-muted text-xs tracking-wide">
                      {qty} × {priceFormatted}
                    </span>
                    <motion.span
                      key={qty * base.price_fcfa}
                      initial={{ opacity: 0.4, y: -3 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.12, ease: 'easeOut' }}
                      className="font-display font-bold text-navy text-base"
                    >
                      {(qty * base.price_fcfa).toLocaleString('fr-CM')} FCFA
                    </motion.span>
                  </div>
                )}

                {/* Specs */}
                {extra?.specs && extra.specs.length > 0 && (
                  <>
                    <div className="h-px bg-cream-mid mb-5" />
                    <div className="mb-5">
                      <h4 className="text-[10px] font-bold uppercase tracking-[0.28em] text-muted mb-4">
                        Specifications
                      </h4>
                      <div className="space-y-3">
                        {extra.specs.map(s => (
                          <div key={s.label} className="flex gap-4 text-sm">
                            <span className="text-muted min-w-[130px] shrink-0 font-medium">{s.label}</span>
                            <span className="text-navy">{s.value}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </>
                )}

                {/* Free shipping */}
                <div className="flex items-center gap-2.5 text-sm text-muted pt-4 border-t border-cream-mid">
                  <Truck size={15} className="text-sky-blue shrink-0" />
                  <span>Free delivery on orders over 50 000 FCFA</span>
                </div>

              </div>
            </div>

          </div>

          {/* ── Related Products ──────────────────────────────────── */}
          {related.length > 0 && (
            <div className="mb-20">
              <p className="text-[10px] font-bold uppercase tracking-[0.32em] text-muted text-center mb-2">
                Explore More
              </p>
              <h2 className="font-display text-2xl md:text-3xl font-bold text-navy text-center mb-10">
                Related Products
              </h2>
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
                {related.map((p, i) => (
                  <motion.div
                    key={p.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                  >
                    <Link href={`/products/${p.id}`} className="group block">
                      <div className="relative bg-[#F0EBE3] rounded-2xl aspect-square overflow-hidden mb-3 shadow-card group-hover:shadow-bento-hover transition-shadow duration-300">
                        <Image
                          src={p.image_url}
                          alt={p.alt}
                          fill
                          className="object-contain p-6 group-hover:scale-105 transition-transform duration-500 mix-blend-darken"
                          sizes="(max-width: 640px) 50vw, 25vw"
                        />
                        {p.badge && (
                          <span className="absolute top-2.5 left-2.5 bg-deep-blue text-cream text-[9px] font-bold uppercase tracking-wider px-2 py-1 rounded-full">
                            {p.badge}
                          </span>
                        )}
                      </div>
                      <p className="font-display font-bold text-sm text-navy leading-snug mb-0.5 group-hover:text-sky-blue transition-colors">
                        {p.name}
                      </p>
                      <div className="flex items-center gap-1.5">
                        <div className="flex">
                          {Array.from({ length: 5 }).map((_, j) => (
                            <Star
                              key={j} size={9}
                              className={j < p.rating ? 'text-amber-400 fill-amber-400' : 'text-muted-light'}
                            />
                          ))}
                        </div>
                        <span className="text-xs text-muted">{p.price_fcfa.toLocaleString('fr-CM')} FCFA</span>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>
      <Footer />
    </>
  )
}

/* ── Helper: detect if a hex colour is light ─────────────────────── */
function isLightColor(hex: string): boolean {
  const h = hex.replace('#', '')
  const r = parseInt(h.slice(0, 2), 16)
  const g = parseInt(h.slice(2, 4), 16)
  const b = parseInt(h.slice(4, 6), 16)
  return (r * 0.299 + g * 0.587 + b * 0.114) > 160
}
