import type { Metadata } from 'next'
import './globals.css'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://lagnidevi.org'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'Lagni Devi Memorial Foundation',
    template: '%s | Lagni Devi Memorial Foundation',
  },
  description: 'Remembering · Honouring · Serving — Empowering communities through free education, health camps, and skill development in rural Uttar Pradesh.',
  keywords: ['Lagni Devi', 'memorial foundation', 'NGO', 'Azamgarh', 'free education', 'Uttar Pradesh', 'LDMF'],
  openGraph: {
    type: 'website',
    siteName: 'Lagni Devi Memorial Foundation',
    title: 'Lagni Devi Memorial Foundation',
    description: 'Remembering · Honouring · Serving — Empowering communities through education and service.',
    url: SITE_URL,
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Lagni Devi Memorial Foundation' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Lagni Devi Memorial Foundation',
    description: 'Empowering communities through free education, health camps, and skill development.',
    images: ['/og-image.png'],
  },
  icons: {
    icon: '/favicon.ico',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-body antialiased">{children}</body>
    </html>
  )
}
