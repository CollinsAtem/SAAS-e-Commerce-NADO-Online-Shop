'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { Plus, ArrowRight } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { useLanguage } from '@/lib/language-context'
import { useCart } from '@/lib/cart-context'

type Product = { id: number; name: string; tagline: string; price_fcfa: number; badge: string | null; image_url: string; alt: string }

export default function ProductsStrip({ products }: { products: Product[] }) {
  const { d } = useLanguage()
  const { items: cartItems, addItem } = useCart()
  return (
    <section id="products" className="py-24">
      {/* Header — single line */}
      <AnimatedSection className="flex flex-col items-center text-center gap-3 mb-10 px-1">
        <h2 className="font-display text-3xl md:text-4xl font-bold text-navy tracking-tight">
          {d.products.title}
        </h2>
        <Link
          href="/categories"
          className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-muted hover:text-navy transition-colors group"
        >
          {d.products.viewAll}
          <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" aria-hidden />
        </Link>
      </AnimatedSection>

      {/* Cards strip */}
      <div className="overflow-x-auto pb-4 hide-scrollbar">
      <div className="flex gap-5 snap-x snap-mandatory w-fit mx-auto px-4 md:px-0">
        {products.map((p, i) => {
          const inCart = cartItems.some(c => c.id === p.id)
          const price = p.price_fcfa.toLocaleString('fr-CM') + ' FCFA'
          return (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.55, delay: i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
            className="snap-start shrink-0 w-[240px] md:w-[272px] bg-cream rounded-2xl shadow-card overflow-hidden group cursor-pointer flex flex-col"
          >
            <Link href={`/products/${p.id}`} className="contents">
            <div className="relative w-full aspect-square bg-cream-mid overflow-hidden">
              <Image
                src={p.image_url}
                alt={p.alt}
                fill
                loading="lazy"
                className="object-contain p-8 mix-blend-darken group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 768px) 240px, 272px"
              />
              {p.badge && (
                <span className="absolute top-3 left-3 bg-deep-blue text-cream text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full">
                  {p.badge}
                </span>
              )}
            </div>
            <div className="p-5 flex flex-col flex-grow">
              <h3 className="font-display text-base font-bold text-navy mb-1 leading-snug">{p.name}</h3>
              <p className="text-xs text-muted leading-relaxed flex-grow">{p.tagline}</p>
              <div className="flex justify-between items-center pt-4 mt-3 border-t border-cream-mid">
                <span className="font-bold text-sm text-navy leading-none">{price}</span>
                <motion.button
                  type="button"
                  aria-label={`Add ${p.name} to cart`}
                  onClick={e => { e.preventDefault(); if (!inCart) addItem(p.id, 1) }}
                  whileHover={{ scale: 1.12 }}
                  whileTap={{ scale: 0.9 }}
                  className={`w-8 h-8 rounded-full border flex items-center justify-center transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-blue ${inCart ? 'bg-deep-blue border-deep-blue text-cream' : 'border-deep-blue text-deep-blue hover:bg-deep-blue hover:text-cream'}`}
                >
                  <Plus size={15} aria-hidden />
                </motion.button>
              </div>
            </div>
            </Link>
          </motion.div>
          )
        })}
      </div>
      </div>
    </section>
  )
}
