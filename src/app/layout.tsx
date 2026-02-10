import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ASHRF.IN | Chartered Accountant + Tech Architect',
  description: 'Bridging certified accounting and modern engineering. ACCA Chartered Accountant building financial infrastructure.',
  keywords: 'ACCA, Chartered Accountant, ERP, Odoo, Finance, Automation, Dubai',
  authors: [{ name: 'ashrf' }],
  openGraph: {
    title: 'ASHRF.IN',
    description: 'Chartered Accountant + Tech Stack Architect',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="scanlines noise">
      <body className="crt-glow">{children}</body>
    </html>
  )
}
