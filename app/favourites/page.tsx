'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { Heart, ShoppingCart, ChevronRight, Star, Trash2 } from 'lucide-react'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import { useCart } from '@/lib/cart-context'
import { useWishlist } from '@/lib/wishlist-context'
import { useLanguage } from '@/lib/language-context'
import { getWishlistProducts } from './actions'

type Product = {
  id: number; name: string; tagline: string; price_fcfa: number
  badge: string | null; image_url: string; alt: string; rating: number
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.45, delay, ease: [0.25, 0.46, 0.45, 0.94] },
})

export default function FavouritesPage() {
  const { addItem } = useCart()
  const { ids, toggle } = useWishlist()
  const { d } = useLanguage()
  const [products, setProducts] = useState<Product[]>([])
  const [addedIds, setAddedIds] = useState<Set<number>>(new Set())

  // Fetch product data whenever the wishlist changes
  useEffect(() => {
    if (ids.size === 0) { setProducts([]); return }
    getWishlistProducts([...ids]).then(data => setProducts(data as Product[]))
  }, [ids])

  const handleAddToCart = (id: number) => {
    addItem(id, 1)
    setAddedIds(prev => new Set(prev).add(id))
    setTimeout(() => setAddedIds(prev => { const s = new Set(prev); s.delete(id); return s }), 1800)
  }

  const fmt = (n: number) => n.toLocaleString('fr-CM') + ' FCFA'

  return (
    <>
      <Navbar />
      <main className="bg-cream min-h-screen">

        {/* Background blobs */}
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
          <div
            className="absolute -top-48 -right-48 w-[820px] h-[820px] rounded-full opacity-[0.22] blur-[100px]"
            style={{ background: 'radial-gradient(circle, #7BBDE8 0%, #5ba8d8 35%, transparent 70%)' }}
          />
          <div
            className="absolute top-[40%] -left-48 w-[550px] h-[550px] rounded-full opacity-[0.10] blur-[120px]"
            style={{ background: 'radial-gradient(circle, #001D39 0%, transparent 70%)' }}
          />
          <div
            className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] rounded-full opacity-[0.09] blur-[140px]"
            style={{ background: 'radial-gradient(circle, #C9A84C 0%, transparent 70%)' }}
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge pt-28 pb-20">

          {/* Breadcrumb */}
          <motion.div {...fadeUp(0)} className="flex items-center gap-1.5 text-xs text-muted mb-6">
            <Link href="/" className="hover:text-navy transition-colors">Home</Link>
            <ChevronRight size={11} className="text-muted-light" />
            <Link href="/account" className="hover:text-navy transition-colors">{d.account.title}</Link>
            <ChevronRight size={11} className="text-muted-light" />
            <span className="text-navy font-medium">{d.favourites.title}</span>
          </motion.div>

          {/* Header */}
          <motion.div {...fadeUp(0.05)} className="flex items-center gap-3 mb-10">
            <Heart size={22} className="text-sky-blue" />
            <h1 className="font-display text-3xl md:text-4xl font-bold text-navy tracking-tight">{d.favourites.title}</h1>
            <AnimatePresence mode="wait">
              <motion.span
                key={ids.size}
                initial={{ scale: 0.6, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.6, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="ml-1 px-2.5 py-0.5 rounded-full bg-navy/8 text-[11px] font-bold text-navy/50 uppercase tracking-wide"
              >
                {ids.size}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          {ids.size === 0 ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_12px_56px_rgba(10,18,35,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] p-20 text-center"
            >
              <Heart size={48} className="text-muted-light mx-auto mb-5" />
              <p className="font-display text-2xl font-bold text-navy mb-2">{d.favourites.emptyTitle}</p>
              <p className="text-sm text-muted mb-6 max-w-xs mx-auto">{d.favourites.emptyDesc}</p>
              <Link
                href="/categories"
                className="inline-flex items-center gap-2 bg-navy text-cream px-6 py-3 rounded-xl text-sm font-semibold hover:bg-deep-blue transition-colors shadow-[0_4px_20px_rgba(10,18,35,0.16)]"
              >
                {d.favourites.browseCta}
                <ChevronRight size={14} />
              </Link>
            </motion.div>
          ) : (
            <motion.div {...fadeUp(0.1)} className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5">
              <AnimatePresence mode="popLayout">
                {products.map((product, i) => {
                  const added = addedIds.has(product.id)
                  return (
                    <motion.div
                      key={product.id}
                      layout
                      initial={{ opacity: 0, scale: 0.92 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.88, transition: { duration: 0.25 } }}
                      transition={{ duration: 0.38, delay: i * 0.05 }}
                      className="group bg-white/40 backdrop-blur-2xl border border-white/60 rounded-3xl shadow-[0_8px_36px_rgba(10,18,35,0.08),inset_0_1px_0_rgba(255,255,255,0.85)] overflow-hidden"
                    >
                      {/* Image */}
                      <Link href={`/products/${product.id}`} className="block relative aspect-square bg-[#F0EBE3] overflow-hidden">
                        <Image
                          src={product.image_url}
                          alt={product.alt}
                          fill
                          className="object-contain p-8 group-hover:scale-105 transition-transform duration-500 mix-blend-darken"
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                        />
                        {product.badge && (
                          <span className="absolute top-3 left-3 bg-deep-blue text-cream text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full z-10">
                            {product.badge}
                          </span>
                        )}

                        {/* Remove from wishlist */}
                        <motion.button
                          whileHover={{ scale: 1.12 }}
                          whileTap={{ scale: 0.9 }}
                          onClick={(e) => { e.preventDefault(); toggle(product.id) }}
                          className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/80 backdrop-blur-sm border border-white/70 flex items-center justify-center text-red-400 hover:text-red-500 hover:bg-white transition-all shadow-sm z-10 opacity-0 group-hover:opacity-100"
                          aria-label="Remove from favourites"
                        >
                          <Trash2 size={13} />
                        </motion.button>
                      </Link>

                      {/* Info */}
                      <div className="p-4">
                        <Link href={`/products/${product.id}`}>
                          <h3 className="font-display font-bold text-sm text-navy leading-snug mb-0.5 hover:text-sky-blue transition-colors truncate">
                            {product.name}
                          </h3>
                        </Link>
                        <p className="text-xs text-muted truncate mb-2">{product.tagline}</p>

                        {/* Stars */}
                        <div className="flex gap-0.5 mb-3">
                          {Array.from({ length: 5 }).map((_, j) => (
                            <Star
                              key={j}
                              size={10}
                              className={j < (product.rating ?? 0) ? 'text-amber-400 fill-amber-400' : 'text-muted-light'}
                            />
                          ))}
                        </div>

                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display font-bold text-sm text-navy">{fmt(product.price_fcfa)}</span>

                          <motion.button
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => handleAddToCart(product.id)}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-semibold transition-all duration-300 ${
                              added
                                ? 'bg-sky-blue/15 border border-sky-blue text-sky-blue'
                                : 'bg-navy text-cream hover:bg-deep-blue shadow-sm'
                            }`}
                          >
                            <ShoppingCart size={11} />
                            {added ? d.favourites.added : d.favourites.addToCart}
                          </motion.button>
                        </div>
                      </div>
                    </motion.div>
                  )
                })}
              </AnimatePresence>
            </motion.div>
          )}

        </div>
      </main>
      <Footer />
    </>
  )
}
