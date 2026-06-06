'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { useLanguage } from '@/lib/language-context'

export default function BrandAmbassador() {
  const { d } = useLanguage()
  return (
    <section className="py-16 max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge">
      <AnimatedSection>
        <div className="bg-cream-mid rounded-3xl overflow-hidden shadow-bento flex flex-col lg:flex-row items-stretch">
          {/* Image */}
          <div className="w-full lg:w-3/5 relative h-[360px] md:h-[520px] lg:h-auto overflow-hidden">
            <Image
              src="https://images.unsplash.com/photo-1589156229687-496a31ad1d1f?w=1200&q=80&auto=format&fit=crop"
              alt="Aissatou Keita — NADO Brand Ambassador"
              fill
              loading="lazy"
              className="object-cover object-center hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 1024px) 100vw, 60vw"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-navy/30 to-transparent lg:bg-none" />
          </div>

          {/* Quote */}
          <div className="w-full lg:w-2/5 p-10 lg:p-16 xl:p-20 flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-sky-blue mb-8"
            >
              <svg width="48" height="36" viewBox="0 0 48 36" fill="currentColor" aria-hidden>
                <path d="M0 36V22.5C0 10.1 7.2 2.7 21.6 0l3.6 5.4C16.8 7.5 12 12 11.4 19.5H18V36H0zm27 0V22.5C27 10.1 34.2 2.7 48.6 0l3.6 5.4C43.8 7.5 39 12 38.4 19.5H45V36H27z"/>
              </svg>
            </motion.div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-navy mb-10 leading-snug">
              {d.ambassador.quote}
            </h2>
            <div className="flex items-center gap-4">
              <div className="w-12 h-px bg-muted-light" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted">
                {d.ambassador.name}
              </p>
            </div>
          </div>
        </div>
      </AnimatedSection>
    </section>
  )
}
