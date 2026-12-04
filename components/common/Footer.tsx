'use client'

import Link from 'next/link'
import { ArrowUp } from 'lucide-react'
import { PORTFOLIO_DATA, NAV_ITEMS } from '@/lib/constants'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card/60 border-t border-border/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Branding */}
          <div>
            <h3 className="text-lg font-bold text-foreground mb-2">
              {PORTFOLIO_DATA.name}
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {PORTFOLIO_DATA.shortBio}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground mb-4">
              Navigation
            </h4>
            <ul className="grid grid-cols-2 gap-2">
              {NAV_ITEMS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social Links */}
          <div>
            <h4 className="text-xs font-mono font-semibold uppercase tracking-wider text-foreground mb-4">
              Connect
            </h4>
            <div className="flex gap-3">
              {[
                { icon: FaGithub, url: PORTFOLIO_DATA.github, label: 'GitHub' },
                { icon: FaLinkedin, url: PORTFOLIO_DATA.linkedin, label: 'LinkedIn' },
                { icon: FaEnvelope, url: `mailto:${PORTFOLIO_DATA.email}`, label: 'Email' },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target={social.label !== 'Email' ? '_blank' : undefined}
                  rel={social.label !== 'Email' ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center justify-center h-10 w-10 rounded-lg border border-border bg-background text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-border/60 pt-6 flex items-center justify-between gap-4">
          <p className="text-xs sm:text-sm text-muted-foreground">
            &copy; {currentYear} {PORTFOLIO_DATA.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex items-center justify-center h-9 w-9 rounded-lg border border-border bg-background hover:border-primary/40 text-muted-foreground hover:text-primary transition-colors cursor-pointer"
            aria-label="Back to top"
            title="Back to top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  )
}
