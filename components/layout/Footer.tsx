'use client'
import Link from 'next/link'
import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, Youtube, Globe } from 'lucide-react'
import { TextHoverEffect, FooterBackgroundGradient } from '@/components/ui/hover-footer'
import { useLanguage } from '@/lib/language-context'

const contactInfo = [
  {
    icon: <Mail size={15} className="text-sky-blue shrink-0" />,
    text: 'hello@nado.shop',
    href: 'mailto:hello@nado.shop',
  },
  {
    icon: <Phone size={15} className="text-sky-blue shrink-0" />,
    text: '+237 6XX XXX XXX',
    href: 'tel:+237600000000',
  },
  {
    icon: <MapPin size={15} className="text-sky-blue shrink-0" />,
    text: 'Yaoundé, Cameroon',
  },
]

const socialLinks = [
  { icon: <Facebook size={17} />, label: 'Facebook', href: '#' },
  { icon: <Instagram size={17} />, label: 'Instagram', href: '#' },
  { icon: <Twitter size={17} />, label: 'Twitter', href: '#' },
  { icon: <Youtube size={17} />, label: 'YouTube', href: '#' },
  { icon: <Globe size={17} />, label: 'Website', href: '#' },
]

const linkHrefs = [['#', '#', '#collections', '#'], ['#', '#', '#', '#']]
const liveChat = [false, false, true, false]

export default function Footer() {
  const { d } = useLanguage()
  const footerLinks = d.footer.sections.map((section, si) => ({
    title: section.title,
    links: section.links.map((label, li) => ({
      label,
      href: linkHrefs[si][li],
      pulse: liveChat[li] && si === 1,
    })),
  }))
  return (
    <footer className="w-full bg-navy relative overflow-hidden rounded-t-3xl">
      {/* Main content — sits above the background gradient */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge pt-14 pb-6">

        {/* 4-column grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-10">

          {/* Brand */}
          <div className="flex flex-col gap-5">
            <span className="font-display text-3xl font-bold text-cream">NADO</span>
            <p className="text-sm leading-relaxed text-cream/60 max-w-xs">
              {d.footer.tagline}
            </p>
          </div>

          {/* Link columns */}
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h5 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-cream/40 mb-6">
                {section.title}
              </h5>
              <ul className="flex flex-col gap-3.5">
                {section.links.map((link) => (
                  <li key={link.label} className="relative w-fit">
                    <Link
                      href={link.href}
                      className="text-sm text-cream/60 hover:text-sky-blue transition-colors"
                    >
                      {link.label}
                    </Link>
                    {link.pulse && (
                      <span className="absolute top-1 -right-4 w-1.5 h-1.5 rounded-full bg-sky-blue animate-pulse" />
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}

          {/* Contact */}
          <div>
            <h5 className="text-[10px] font-semibold uppercase tracking-[0.25em] text-cream/40 mb-6">
              {d.footer.contact}
            </h5>
            <ul className="flex flex-col gap-4">
              {contactInfo.map((item, i) => (
                <li key={i} className="flex items-center gap-3">
                  {item.icon}
                  {item.href ? (
                    <a
                      href={item.href}
                      className="text-sm text-cream/60 hover:text-sky-blue transition-colors"
                    >
                      {item.text}
                    </a>
                  ) : (
                    <span className="text-sm text-cream/60">{item.text}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

      </div>

      {/* NADO text hover watermark — reduced overlap so it never crosses copyright */}
      <div className="flex h-[7rem] -mt-9 md:h-[12rem] md:-mt-16 lg:h-[16rem] lg:-mt-24 relative z-10">
        <TextHoverEffect text="NADO" />
      </div>

      {/* Bottom bar — lives below the NADO watermark, never overlaps it */}
      <div className="relative z-20 max-w-[1440px] mx-auto px-4 sm:px-8 md:px-edge pb-6">
        <div className="flex flex-col md:flex-row justify-between items-center gap-3 border-t border-cream/8 pt-5">
          <div className="flex gap-5 text-cream/40">
            {socialLinks.map(({ icon, label, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="hover:text-sky-blue transition-colors"
              >
                {icon}
              </a>
            ))}
          </div>
          <p className="text-xs text-cream/30 tracking-wider">
            {d.footer.copyright.replace('{year}', String(new Date().getFullYear()))}
          </p>
        </div>
      </div>

      <FooterBackgroundGradient />
    </footer>
  )
}
