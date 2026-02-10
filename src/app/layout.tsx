import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'ashrf.in | Chartered Accountant + Tech Architect',
  description: 'Bridging certified accounting and modern engineering. ACCA Chartered Accountant building financial infrastructure in Dubai.',
  keywords: ['ACCA', 'Chartered Accountant', 'ERP', 'Odoo', 'Finance', 'Automation', 'Dubai'],
  authors: [{ name: 'ashrf' }],
  openGraph: {
    title: 'ashrf.in | Chartered Accountant + Tech Architect',
    description: 'Building financial infrastructure that scales',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
      </head>
      <body className="font-sans">{children}</body>
    </html>
  )
}
