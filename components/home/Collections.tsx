'use client'
import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { useLanguage } from '@/lib/language-context'

const collectionsMeta = [
  {
    id: 'electronics', label: '1500+',
    image: 'https://images.unsplash.com/photo-1468495244123-6c6c332eeece?w=800&q=80&auto=format&fit=crop',
    alt: 'Electronics collection — audio and wearables', large: true,
    nameKey: 'electronics' as const, descKey: 'electronicsDesc' as const,
    itemKeys: ['audio', 'smartwatch', 'smartHome'] as const,
  },
  {
    id: 'apparel', label: '750+',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80&auto=format&fit=crop',
    alt: 'Apparel collection — linen and heritage fashion', large: false,
    nameKey: 'apparel' as const, descKey: null,
    itemKeys: ['linen', 'heritage', 'essentials'] as const,
  },
  {
    id: 'skincare', label: '450+',
    image: 'https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=800&q=80&auto=format&fit=crop',
    alt: 'Skincare collection — serums and rituals', large: false,
    nameKey: 'skincare' as const, descKey: null,
    itemKeys: ['serums', 'elixirs', 'rituals'] as const,
  },
]

export default function Collections() {
  const { d } = useLanguage()
  const collections = collectionsMeta.map(c => ({
    ...c,
    name: d.collections[c.nameKey],
    desc: c.descKey ? d.collections[c.descKey] : null,
    items: c.itemKeys.map(k => d.collections[k]),
  }))

  return (
    <section id="collections" className="py-8 mb-16">
      <AnimatedSection className="mb-10 px-1">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-navy tracking-tight">{d.collections.title}</h2>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-bento">
        {/* Large card */}
        {(() => {
          const c = collections[0]
          return (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              className="md:col-span-7 bg-cream-mid rounded-2xl overflow-hidden shadow-bento flex flex-col md:flex-row min-h-[440px] group"
            >
              <div className="w-full md:w-1/2 p-10 flex flex-col justify-start">
                <span className="text-[10px] font-semibold text-muted uppercase tracking-widest mb-4">{c.label} Items</span>
                <h3 className="font-display text-4xl font-bold text-navy mb-4">{c.name}</h3>
                <p className="text-sm text-muted leading-relaxed mb-8">{c.desc}</p>
                <ul className="space-y-2.5">
                  {c.items.map((it) => (
                    <li key={it}>
                      <Link href="#" className="text-sm text-muted hover:text-sky-blue transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-blue rounded-sm">{it}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-full md:w-1/2 relative overflow-hidden min-h-[280px] md:min-h-0">
                <Image src={c.image} alt={c.alt} fill loading="lazy" className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="(max-width: 768px) 100vw, 400px" />
              </div>
            </motion.div>
          )
        })()}

        {/* Stacked small cards */}
        <div className="md:col-span-5 flex flex-col gap-bento">
          {collections.slice(1).map((c, i) => (
            <motion.div
              key={c.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, delay: (i + 1) * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -4, transition: { duration: 0.3 } }}
              className="flex-1 bg-cream-mid rounded-2xl overflow-hidden shadow-bento flex group min-h-[200px]"
            >
              <div className="w-1/2 p-8 flex flex-col justify-start">
                <span className="text-[10px] font-semibold text-muted uppercase tracking-widest mb-2">{c.label} Items</span>
                <h3 className="font-display text-2xl font-bold text-navy mb-4">{c.name}</h3>
                <ul className="space-y-2">
                  {c.items.map((it) => (
                    <li key={it}>
                      <Link href="#" className="text-sm text-muted hover:text-sky-blue transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-sky-blue rounded-sm">{it}</Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="w-1/2 relative overflow-hidden">
                <Image src={c.image} alt={c.alt} fill loading="lazy" className="object-cover group-hover:scale-105 transition-transform duration-700" sizes="200px" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
