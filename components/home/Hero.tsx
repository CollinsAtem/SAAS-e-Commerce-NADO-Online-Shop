'use client'
import Image from 'next/image'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowDown } from 'lucide-react'
import { useLanguage } from '@/lib/language-context'

export default function Hero() {
  const { d } = useLanguage()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])

  return (
    <section
      ref={ref}
      className="relative w-full h-[100svh] min-h-[600px] overflow-hidden"
    >
      {/* Parallax image */}
      <motion.div className="absolute inset-0 scale-110" style={{ y }}>
        <Image
          src="https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=2560&q=80&auto=format&fit=crop"
          alt="Luxury phone on marble"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/75 via-navy/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col justify-center px-4 sm:px-8 md:px-edge max-w-[1440px] mx-auto"
      >
        {/* Eyebrow */}
        <motion.span
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-sky-blue text-xs font-semibold uppercase tracking-[0.35em] mb-6 block"
        >
          {d.hero.eyebrow}
        </motion.span>

        {/* Headline */}
        <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold leading-[1.05] text-cream mb-8 max-w-3xl">
          {d.hero.lines.map((line, lineI) => (
            <span key={line} className="block overflow-hidden">
              <motion.span
                className="block"
                initial={{ y: '110%' }}
                animate={{ y: '0%' }}
                transition={{
                  duration: 0.8,
                  ease: [0.76, 0, 0.24, 1],
                  delay: 0.4 + lineI * 0.12,
                }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Subhead */}
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="text-cream/70 text-lg font-light max-w-md mb-10 leading-relaxed"
        >
          {d.hero.subhead}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05 }}
          className="flex flex-wrap gap-4"
        >
          <motion.a
            href="#products"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 bg-sky-blue text-navy text-sm font-semibold uppercase tracking-[0.1em] px-8 py-4 rounded-full hover:bg-cream transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cream"
          >
            {d.hero.shopNow}
          </motion.a>
          <motion.a
            href="#collections"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 border border-cream/40 text-cream text-sm font-semibold uppercase tracking-[0.1em] px-8 py-4 rounded-full hover:border-cream hover:bg-cream/10 transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-cream"
          >
            {d.hero.explore}
          </motion.a>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-cream/40"
        >
          <span className="text-[10px] uppercase tracking-[0.25em]">{d.hero.scroll}</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}>
            <ArrowDown size={14} />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* ── Soft cloudy transition into page content ───────────────── */}
      {/* Layer 1: progressive backdrop blur — masked so it only thickens near bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 h-52 pointer-events-none z-20 backdrop-blur-[8px]"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 45%, black 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.4) 45%, black 100%)',
        }}
      />
      {/* Layer 2: soft colour mist — fades image colours into page cream */}
      <div className="absolute bottom-0 left-0 right-0 h-64 pointer-events-none z-20 bg-gradient-to-b from-transparent via-cream/25 to-cream" />
      {/* Layer 3: thin bloom at the very edge — gives a luminous halo feel */}
      <div className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none z-20 bg-cream/60 blur-[2px]" />
    </section>
  )
}
