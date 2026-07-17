'use client'

import React, { useEffect, useState } from 'react'
import { cn } from '../lib/utils'

export interface NavLink {
  label: string
  href: string
}

interface NavbarProps {
  links: NavLink[]
  locale?: 'en' | 'hi'
  onLocaleToggle?: () => void
  logoSrc?: string
  logoAlt?: string
  donateHref?: string
}

export function Navbar({
  links,
  locale = 'en',
  onLocaleToggle,
  logoSrc = '/logo.png',
  logoAlt = 'Lagni Devi Memorial Foundation',
  donateHref = '/donate',
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeLocale, setActiveLocale] = useState(locale)

  useEffect(() => {
    const routeLocale = window.location.pathname.split('/')[1]
    if (routeLocale === 'en' || routeLocale === 'hi') setActiveLocale(routeLocale)
  }, [])

  const toggleLocale = () => {
    const segments = window.location.pathname.split('/')
    const currentLocale = segments[1]
    if (currentLocale === 'en' || currentLocale === 'hi') {
      segments[1] = currentLocale === 'en' ? 'hi' : 'en'
      window.location.assign(segments.join('/') || '/')
      return
    }
    window.location.assign(`/${activeLocale === 'en' ? 'hi' : 'en'}${window.location.pathname}`)
  }

  return (
    <nav className="bg-white border-b border-cream-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="/" className="flex items-center gap-3 shrink-0">
            {logoSrc ? (
              <img src={logoSrc} alt={logoAlt} className="h-10 w-auto" />
            ) : (
              <div className="h-10 w-10 rounded-full bg-crimson flex items-center justify-center">
                <span className="text-cream font-display font-bold text-lg">L</span>
              </div>
            )}
          </a>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-2 text-sm font-medium text-ink-600 hover:text-crimson hover:bg-cream rounded-lg transition-colors"
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-2">
            <button
              onClick={onLocaleToggle || toggleLocale}
              className="px-3 py-1.5 text-sm font-semibold border border-gold rounded-lg text-gold-700 hover:bg-gold-50 transition-colors"
              aria-label="Toggle language"
            >
              {activeLocale === 'en' ? 'हिं' : 'EN'}
            </button>
            <a href={donateHref} className="hidden rounded-md bg-crimson px-3 py-1.5 text-sm font-semibold text-cream shadow-sm transition hover:bg-crimson-600 sm:inline-flex">
              Donate
            </a>
            {/* Hamburger */}
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-cream transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle menu"
            >
              <div className={cn('w-5 h-0.5 bg-ink mb-1 transition-all', mobileOpen && 'rotate-45 translate-y-1.5')} />
              <div className={cn('w-5 h-0.5 bg-ink mb-1 transition-all', mobileOpen && 'opacity-0')} />
              <div className={cn('w-5 h-0.5 bg-ink transition-all', mobileOpen && '-rotate-45 -translate-y-1.5')} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-cream-200 py-3 flex flex-col gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-sm font-medium text-ink-600 hover:text-crimson hover:bg-cream rounded-lg transition-colors"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </nav>
  )
}
