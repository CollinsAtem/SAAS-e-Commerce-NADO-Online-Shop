'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { useLanguage } from '@/lib/language-context'

type Testimonial = { id: number; name: string; title_en: string; title_fr: string; quote_en: string; quote_fr: string; rating: number; image_url: string }

export default function Testimonials({ testimonials }: { testimonials: Testimonial[] }) {
  const { d, lang } = useLanguage()
  return (
    <section className="py-16 mb-8">
      <AnimatedSection className="text-center mb-12">
        <span className="text-[10px] font-semibold text-muted uppercase tracking-[0.3em] block mb-3">{d.testimonials.eyebrow}</span>
        <h2 className="font-display text-4xl md:text-5xl font-bold text-navy tracking-tight mb-3">{d.testimonials.title}</h2>
        <p className="text-sm text-muted max-w-sm mx-auto">{d.testimonials.subtitle}</p>
      </AnimatedSection>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-bento">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, delay: i * 0.12, ease: [0.25, 0.46, 0.45, 0.94] }}
            className="bg-cream-mid rounded-3xl p-8 shadow-bento flex flex-col gap-6"
          >
            {/* Stars */}
            <div className="flex gap-1" aria-label={`Rated ${t.rating} out of 5 stars`} role="img">
              {Array.from({ length: t.rating }).map((_, k) => (
                <Star key={k} size={14} className="fill-sky-blue text-sky-blue" aria-hidden />
              ))}
            </div>

            {/* Quote */}
            <p className="font-display text-lg font-medium text-navy leading-relaxed italic flex-grow">
              &ldquo;{lang === 'FR' ? t.quote_fr : t.quote_en}&rdquo;
            </p>

            {/* Author */}
            <div className="flex items-center gap-4 pt-2 border-t border-muted-light/30">
              <div className="relative w-12 h-12 rounded-full overflow-hidden shrink-0 bg-cream-dark ring-2 ring-sky-blue/20">
                <Image
                  src={t.image_url}
                  alt={t.name}
                  fill
                  loading="lazy"
                  className="object-cover"
                  sizes="48px"
                />
              </div>
              <div>
                <p className="font-semibold text-sm text-navy">{t.name}</p>
                <p className="text-xs text-muted">{lang === 'FR' ? t.title_fr : t.title_en}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}
