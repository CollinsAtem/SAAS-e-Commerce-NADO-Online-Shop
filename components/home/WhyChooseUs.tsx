'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'
import { useLanguage } from '@/lib/language-context'

// Lucide icons mapped from material symbol names
const icons: Record<string, React.ReactNode> = {
  workspace_premium: (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/>
    </svg>
  ),
  precision_manufacturing: (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M19 17v4"/><path d="M3 5h4"/><path d="M17 19h4"/>
    </svg>
  ),
  eco: (
    <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M2 20a8.5 8.5 0 0 0 13 0"/><path d="M17 8a5 5 0 0 0-8.446 3.577c-.485 2.017-.17 4.136.974 5.843"/>
      <path d="M2 20c0-7 4-12 12-14"/><path d="M14 6a5 5 0 0 0-2 9.464"/>
    </svg>
  ),
}

const iconKeys = ['workspace_premium', 'precision_manufacturing', 'eco']

export default function WhyChooseUs() {
  const { d } = useLanguage()
  return (
    <section className="py-24 bg-cream-mid">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge">
        {/* Row 1: Text + Image */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center mb-20">
          <AnimatedSection>
            <span className="text-[10px] font-semibold text-muted uppercase tracking-[0.3em] block mb-6">{d.why.eyebrow}</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-navy mb-12 leading-tight tracking-tight uppercase">
              {d.why.title}
            </h2>
            <div className="space-y-10">
              {d.why.features.map((f, i) => (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55, delay: i * 0.1 }}
                  className="flex gap-5"
                >
                  <div className="text-sky-blue shrink-0 mt-0.5">{icons[iconKeys[i]]}</div>
                  <div>
                    <h4 className="font-display text-lg font-bold text-navy mb-1">{f.title}</h4>
                    <p className="text-sm text-muted leading-relaxed">{f.body}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <motion.div
              whileHover={{ scale: 1.02, transition: { duration: 0.4 } }}
              className="relative rounded-2xl overflow-hidden shadow-bento h-[500px] md:h-[600px]"
            >
              <Image
                src="https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&q=80&auto=format&fit=crop"
                alt="African terracotta art"
                fill
                loading="lazy"
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              <div className="absolute bottom-6 left-6">
                <span className="bg-cream/90 backdrop-blur px-4 py-2 rounded-full text-[10px] font-semibold uppercase tracking-widest text-navy">MAISON & DÉCOR</span>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>

        {/* Row 2: Bento */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-bento">
          <AnimatedSection className="md:col-span-8">
            <motion.div
              whileHover={{ scale: 1.01, transition: { duration: 0.4 } }}
              className="relative rounded-2xl overflow-hidden shadow-bento h-[360px] group"
            >
              <Image
                src="https://images.unsplash.com/photo-1612817288484-6f916006741a?w=1200&q=80&auto=format&fit=crop"
                alt="Luxury skincare lifestyle"
                fill
                loading="lazy"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 66vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy/60 to-transparent flex flex-col justify-end p-10">
                <h3 className="font-display text-3xl text-cream font-bold mb-2">{d.why.bento1Title}</h3>
                <p className="text-sm text-cream/80 max-w-md">{d.why.bento1Desc}</p>
              </div>
            </motion.div>
          </AnimatedSection>

          <AnimatedSection className="md:col-span-4" delay={0.12}>
            <motion.div
              whileHover={{ scale: 1.02, transition: { duration: 0.4 } }}
              className="relative rounded-2xl overflow-hidden shadow-bento h-[360px] group"
            >
              <Image
                src="https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&q=80&auto=format&fit=crop"
                alt="Heritage furniture — Héritage"
                fill
                loading="lazy"
                className="object-cover group-hover:scale-105 transition-transform duration-700"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              <div className="absolute inset-0 bg-navy/20 flex items-center justify-center">
                <div className="bg-cream/90 backdrop-blur-sm p-6 text-center rounded-xl">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-muted mb-2">{d.why.bento2Label}</p>
                  <h4 className="font-display text-xl font-bold text-navy">{d.why.bento2Title}</h4>
                </div>
              </div>
            </motion.div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  )
}
