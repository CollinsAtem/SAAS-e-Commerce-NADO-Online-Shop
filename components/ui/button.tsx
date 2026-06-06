'use client'
import * as React from 'react'
import { cn } from '@/lib/utils'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost'
  size?: 'default' | 'sm' | 'lg' | 'icon'
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'default', size = 'default', ...props }, ref) => {
    const base =
      'inline-flex items-center justify-center gap-2 rounded-xl text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-blue/40 disabled:pointer-events-none disabled:opacity-50 [&_svg]:shrink-0'

    const variants: Record<string, string> = {
      default: 'bg-navy text-cream hover:bg-[#0A4174] shadow-sm',
      outline: 'border border-navy/15 bg-white text-navy hover:bg-navy/[0.04] shadow-sm',
      ghost: 'text-navy hover:bg-navy/[0.04]',
    }

    const sizes: Record<string, string> = {
      default: 'h-11 px-5',
      sm: 'h-9 px-4 text-xs',
      lg: 'h-12 px-8',
      icon: 'h-10 w-10',
    }

    return (
      <button
        ref={ref}
        className={cn(base, variants[variant], sizes[size], className)}
        {...props}
      />
    )
  }
)
Button.displayName = 'Button'

export { Button }
