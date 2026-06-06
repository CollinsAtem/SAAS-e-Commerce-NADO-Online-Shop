'use client'
import React, { useRef, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

export const TextHoverEffect = ({
  text,
  duration,
  className,
}: {
  text: string
  duration?: number
  automatic?: boolean
  className?: string
}) => {
  const svgRef = useRef<SVGSVGElement>(null)
  const [cursor, setCursor] = useState({ x: 0, y: 0 })
  const [hovered, setHovered] = useState(false)
  const [maskPosition, setMaskPosition] = useState({ cx: '50%', cy: '50%' })

  useEffect(() => {
    if (svgRef.current && cursor.x !== null && cursor.y !== null) {
      const svgRect = svgRef.current.getBoundingClientRect()
      const cxPercentage = ((cursor.x - svgRect.left) / svgRect.width) * 100
      const cyPercentage = ((cursor.y - svgRect.top) / svgRect.height) * 100
      setMaskPosition({
        cx: `${cxPercentage}%`,
        cy: `${cyPercentage}%`,
      })
    }
  }, [cursor])

  return (
    <svg
      ref={svgRef}
      width="100%"
      height="100%"
      viewBox="0 0 300 100"
      xmlns="http://www.w3.org/2000/svg"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onMouseMove={(e) => setCursor({ x: e.clientX, y: e.clientY })}
      className={cn('select-none uppercase cursor-pointer', className)}
    >
      <defs>
        {/* Soft bloom used on the base neon layer */}
        <filter id="neonBloom" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="1.8" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        {/* Stronger glow for the flowing hot-spots */}
        <filter id="neonGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2.5" result="bigBlur" />
          <feGaussianBlur stdDeviation="0.8" result="tightBlur" />
          <feMerge>
            <feMergeNode in="bigBlur" />
            <feMergeNode in="tightBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <linearGradient
          id="textGradient"
          gradientUnits="userSpaceOnUse"
          cx="50%"
          cy="50%"
          r="25%"
        >
          {hovered && (
            <>
              <stop offset="0%"   stopColor="#eab308" />
              <stop offset="25%"  stopColor="#ef4444" />
              <stop offset="50%"  stopColor="#80eeb4" />
              <stop offset="75%"  stopColor="#06b6d4" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </>
          )}
        </linearGradient>

        <radialGradient
          id="revealMask"
          gradientUnits="userSpaceOnUse"
          r="20%"
          cx={maskPosition.cx}
          cy={maskPosition.cy}
        >
          <stop offset="0%"   stopColor="white" />
          <stop offset="100%" stopColor="black" />
        </radialGradient>

        <mask id="textMask">
          <rect x="0" y="0" width="100%" height="100%" fill="url(#revealMask)" />
        </mask>
      </defs>

      {/* ── 1. Always-on base neon glow — gives the "lit border" feel ── */}
      <text
        x="50%" y="50%"
        textAnchor="middle" dominantBaseline="middle"
        strokeWidth="0.5"
        filter="url(#neonBloom)"
        className="fill-transparent font-[helvetica] text-7xl font-bold"
        style={{ stroke: 'rgba(123,189,232,0.30)' }}
      >
        {text}
      </text>

      {/* ── 2. Neon flow A — sky-blue beam, medium speed ─────────────── */}
      <motion.text
        x="50%" y="50%"
        textAnchor="middle" dominantBaseline="middle"
        strokeWidth="0.65"
        filter="url(#neonGlow)"
        className="fill-transparent font-[helvetica] text-7xl font-bold"
        style={{ stroke: '#7BBDE8' }}
        initial={{ strokeDasharray: '45 955', strokeDashoffset: 0 }}
        animate={{ strokeDashoffset: -1000 }}
        transition={{ duration: 4.8, ease: 'linear', repeat: Infinity }}
      >
        {text}
      </motion.text>

      {/* ── 3. Neon flow B — white hot core, slightly faster, offset ──── */}
      <motion.text
        x="50%" y="50%"
        textAnchor="middle" dominantBaseline="middle"
        strokeWidth="0.4"
        filter="url(#neonGlow)"
        className="fill-transparent font-[helvetica] text-7xl font-bold"
        style={{ stroke: '#dff3ff' }}
        initial={{ strokeDasharray: '18 982', strokeDashoffset: -280 }}
        animate={{ strokeDashoffset: -1280 }}
        transition={{ duration: 3.8, ease: 'linear', repeat: Infinity, delay: 0.6 }}
      >
        {text}
      </motion.text>

      {/* ── 4. Neon flow C — cyan accent, slower, larger gap ─────────── */}
      <motion.text
        x="50%" y="50%"
        textAnchor="middle" dominantBaseline="middle"
        strokeWidth="0.55"
        filter="url(#neonGlow)"
        className="fill-transparent font-[helvetica] text-7xl font-bold"
        style={{ stroke: '#00d4ff' }}
        initial={{ strokeDasharray: '30 970', strokeDashoffset: -640 }}
        animate={{ strokeDashoffset: -1640 }}
        transition={{ duration: 6.2, ease: 'linear', repeat: Infinity, delay: 1.4 }}
      >
        {text}
      </motion.text>

      {/* ── 5. Outline base — fades in on hover ─────────────────────── */}
      <text
        x="50%" y="50%"
        textAnchor="middle" dominantBaseline="middle"
        strokeWidth="0.3"
        className="fill-transparent stroke-neutral-200 font-[helvetica] text-7xl font-bold"
        style={{ opacity: hovered ? 0.7 : 0, transition: 'opacity 0.3s' }}
      >
        {text}
      </text>

      {/* ── 6. Draw-on trace at mount ─────────────────────────────── */}
      <motion.text
        x="50%" y="50%"
        textAnchor="middle" dominantBaseline="middle"
        strokeWidth="0.3"
        className="fill-transparent stroke-[#7BBDE8] font-[helvetica] text-7xl font-bold"
        initial={{ strokeDashoffset: 1000, strokeDasharray: 1000 }}
        animate={{ strokeDashoffset: 0,    strokeDasharray: 1000 }}
        transition={{ duration: 4, ease: 'easeInOut' }}
      >
        {text}
      </motion.text>

      {/* ── 7. Colour-reveal under cursor ────────────────────────── */}
      <text
        x="50%" y="50%"
        textAnchor="middle" dominantBaseline="middle"
        stroke="url(#textGradient)"
        strokeWidth="0.3"
        mask="url(#textMask)"
        className="fill-transparent font-[helvetica] text-7xl font-bold"
      >
        {text}
      </text>
    </svg>
  )
}

export const FooterBackgroundGradient = () => (
  <div
    className="absolute inset-0 z-0 pointer-events-none"
    style={{
      background:
        'radial-gradient(125% 125% at 50% 0%, transparent 45%, #7BBDE818 100%)',
    }}
  />
)
