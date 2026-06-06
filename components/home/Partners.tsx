'use client'
import Image from 'next/image'
import { motion } from 'framer-motion'
import AnimatedSection from '@/components/ui/AnimatedSection'

/* ── Logo components ─────────────────────────────────────────────── */

const MastercardLogo = () => (
  <div className="px-4 py-2.5 bg-white rounded-lg shadow-sm flex items-center gap-2.5 border border-gray-100 min-w-[130px]">
    <div className="flex items-center shrink-0">
      <div className="w-7 h-7 rounded-full bg-[#EB001B]" />
      <div className="w-7 h-7 rounded-full bg-[#F79E1B] -ml-3.5 opacity-90" />
    </div>
    <span className="text-[#231F20] font-semibold text-xs tracking-tight">mastercard</span>
  </div>
)

const PayPalLogo = () => (
  <div className="px-5 py-2.5 bg-white rounded-lg shadow-sm border border-gray-100 min-w-[90px] flex items-center justify-center">
    <span className="font-bold text-base tracking-tight">
      <span className="text-[#003087]">Pay</span>
      <span className="text-[#009CDE]">Pal</span>
    </span>
  </div>
)

const OrangeMoneyLogo = () => (
  <div className="px-4 py-2.5 bg-white rounded-lg shadow-sm border border-gray-100 min-w-[130px] flex items-center justify-center">
    <Image
      src="/images/logo/orange-money-seeklogo.png"
      alt="Orange Money"
      width={72}
      height={24}
      className="object-contain"
    />
  </div>
)

const MtnMomoLogo = () => (
  <div className="px-4 py-2.5 bg-[#FFCC00] rounded-lg flex items-center gap-1.5 min-w-[110px]">
    <div className="w-5 h-5 rounded-full bg-[#003087] flex items-center justify-center shrink-0">
      <span className="text-white text-[8px] font-black leading-none">M</span>
    </div>
    <span className="text-[#003087] font-black text-xs tracking-wide">MTN MoMo</span>
  </div>
)

/* ── Logo list — tripled for a seamless right-to-left loop ───────── */
const logos = [
  { id: 'mastercard', node: <MastercardLogo /> },
  { id: 'paypal',     node: <PayPalLogo /> },
  { id: 'orange',     node: <OrangeMoneyLogo /> },
  { id: 'mtn',        node: <MtnMomoLogo /> },
]

/* ── Comet component — sweeping glow that drifts right→left ──────── */
function Comet({
  delay,
  duration,
  width,
  opacity,
}: {
  delay: number
  duration: number
  width: number
  opacity: number
}) {
  return (
    <motion.div
      className="absolute top-0 bottom-0 pointer-events-none z-[6]"
      style={{ width, left: 0 }}
      initial={{ x: '110vw' }}
      animate={{ x: `calc(-${width}px - 10vw)` }}
      transition={{
        repeat: Infinity,
        duration,
        delay,
        ease: 'linear',
        repeatDelay: 0,
      }}
    >
      {/* Head glow — bright leading edge (right side, since moving left) */}
      <div
        className="absolute inset-0 rounded-full"
        style={{
          background: `radial-gradient(ellipse 55% 100% at 85% 50%,
            rgba(123,189,232,${opacity}) 0%,
            rgba(123,189,232,${opacity * 0.35}) 40%,
            transparent 100%)`,
          filter: 'blur(14px)',
        }}
      />
      {/* Inner bright core */}
      <div
        className="absolute inset-y-[30%] right-[10%] w-[18%] rounded-full"
        style={{
          background: `rgba(200,230,255,${opacity * 0.7})`,
          filter: 'blur(6px)',
        }}
      />
    </motion.div>
  )
}

export default function Partners() {
  const track = [...logos, ...logos, ...logos] // triple → animate -33.33% for seamless loop

  return (
    <section className="py-14 border-t border-muted-light/30 mb-8 overflow-hidden">
      <AnimatedSection>
        <p className="text-center text-sm font-semibold text-muted uppercase tracking-[0.3em] mb-10 px-4">
          Global Trusted Payments
        </p>
      </AnimatedSection>

      {/* ── Strip ─────────────────────────────────────────────────── */}
      <div className="relative py-3">

        {/* Glowing track line — sits underneath logos */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-px bg-gradient-to-r from-transparent via-[#7BBDE8]/40 to-transparent pointer-events-none z-0" />

        {/* Soft bloom beneath the line */}
        <div
          className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-14 pointer-events-none z-0"
          style={{
            background:
              'radial-gradient(ellipse 60% 100% at 50% 50%, rgba(123,189,232,0.09) 0%, transparent 100%)',
          }}
        />

        {/* ── Sweeping comets (right → left) ───────────────────── */}
        <Comet delay={0}   duration={4.2} width={280} opacity={0.45} />
        <Comet delay={2.1} duration={5.0} width={200} opacity={0.28} />
        <Comet delay={3.5} duration={3.8} width={160} opacity={0.18} />

        {/* ── Edge fade masks ───────────────────────────────────── */}
        <div className="absolute left-0 top-0 bottom-0 w-28 bg-gradient-to-r from-cream to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-28 bg-gradient-to-l from-cream to-transparent z-10 pointer-events-none" />

        {/* ── Scrolling logo track ──────────────────────────────── */}
        <motion.div
          className="flex items-center gap-8 relative z-[8]"
          style={{ width: 'max-content' }}
          animate={{ x: ['0%', '-33.333%'] }}
          transition={{
            repeat: Infinity,
            duration: 16,
            ease: 'linear',
          }}
          aria-hidden="true"
        >
          {track.map((item, i) => (
            <div key={`${item.id}-${i}`} className="shrink-0">
              {item.node}
            </div>
          ))}
        </motion.div>

        {/* Screen reader list */}
        <ul className="sr-only">
          {logos.map((l) => (
            <li key={l.id}>{l.id}</li>
          ))}
        </ul>
      </div>
    </section>
  )
}
