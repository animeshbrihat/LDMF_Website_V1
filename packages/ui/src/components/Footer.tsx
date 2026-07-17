import React from 'react'

interface FooterProps {
  address?: string
  email?: string
  phone?: string
  socialLinks?: { label: string; href: string; icon?: string }[]
  quickLinks?: { label: string; href: string }[]
}

export function Footer({
  address = 'Lagni Devi Memorial Foundation, India',
  email = 'contact@ldmf.org',
  phone,
  quickLinks = [],
  socialLinks = [],
}: FooterProps) {
  return (
    <footer className="bg-ink text-cream-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand */}
          <div>
            <div className="font-display font-bold text-gold text-xl mb-3">
              Lagni Devi Memorial Foundation
            </div>
            <p className="text-sm text-cream-300 leading-relaxed">
              Remembering · Honouring · Serving
            </p>
            <p className="text-sm text-cream-300 mt-4 leading-relaxed">{address}</p>
            {email && (
              <a href={`mailto:${email}`} className="text-sm text-gold hover:text-gold-400 mt-1 block">
                {email}
              </a>
            )}
            {phone && <p className="text-sm text-cream-300 mt-1">{phone}</p>}
          </div>

          {/* Quick links */}
          {quickLinks.length > 0 && (
            <div>
              <h3 className="font-semibold text-cream mb-4 text-sm uppercase tracking-wider">
                Quick Links
              </h3>
              <ul className="space-y-2">
                {quickLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="text-sm text-cream-300 hover:text-gold transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Social */}
          {socialLinks.length > 0 && (
            <div>
              <h3 className="font-semibold text-cream mb-4 text-sm uppercase tracking-wider">
                Connect
              </h3>
              <ul className="space-y-2">
                {socialLinks.map((link) => (
                  <li key={`${link.label}-${link.href}`}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-cream-300 hover:text-gold transition-colors"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <div className="mt-10 pt-6 border-t border-ink-700 text-center text-xs text-cream-400">
          © {new Date().getFullYear()} Lagni Devi Memorial Foundation. All rights reserved.
        </div>
      </div>
    </footer>
  )
}
