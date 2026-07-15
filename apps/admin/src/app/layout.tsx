import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'LDMF Admin Panel',
  description: 'Content management panel for Lagni Devi Memorial Foundation',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
