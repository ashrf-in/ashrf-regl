'use client'

import dynamic from 'next/dynamic'
import { useState, useEffect } from 'react'

// Dynamic import to avoid SSR issues with WebGL
const ReglBackground = dynamic(
  () => import('@/components/ReglBackground').then((mod) => mod.ReglBackground),
  { ssr: false }
)

// Content data
const services = [
  {
    id: '01',
    title: 'FINANCE SYSTEM DIAGNOSTIC',
    type: 'AUDIT',
    focus: 'Assessment & Strategy',
    pitch: 'I show you where your finance system is broken before it costs you money.',
  },
  {
    id: '02',
    title: 'ERP & FINANCE ARCHITECTURE',
    type: 'BUILD',
    focus: 'ERP Design & Structure',
    pitch: 'I design ERP finance structures that don\'t collapse when volume increases.',
  },
  {
    id: '03',
    title: 'AUTOMATION & CONTROL LAYER',
    type: 'AUTO',
    focus: 'Automation & Internal Controls',
    pitch: 'I automate controls and reconciliations, not just data entry.',
  },
  {
    id: '04',
    title: 'BOOKKEEPING & REPORTING',
    type: 'BOOKS',
    focus: 'Monthly Close & Compliance',
    pitch: 'I turn daily transactions into clear, actionable financial intelligence.',
  },
  {
    id: '05',
    title: 'TAXATION & FILING',
    type: 'TAX',
    focus: 'VAT & Corporate Tax',
    pitch: 'I handle your structured tax filings so you can focus on business growth.',
  },
  {
    id: '06',
    title: 'ERP ↔ E-COMMERCE INTEGRATION',
    type: 'SYNC',
    focus: 'ERP + E-Commerce Logic',
    pitch: 'I don\'t just sync orders — I make sure your books reflect reality.',
  },
  {
    id: '07',
    title: 'MARKETPLACE RECONCILIATION',
    type: 'RECON',
    focus: 'Marketplace Accounting',
    pitch: 'I turn messy marketplace settlements into clean, explainable accounting.',
  },
]

const projects = [
  {
    id: '01',
    title: 'Odoo OpenClaw Skill',
    category: 'AI / Automation',
    year: '2026',
    description: 'Natural language interface for Odoo ERP — query financials, reconcile accounts, automate workflows via AI.',
    isNew: true,
  },
  {
    id: '02',
    title: 'Odoo ERP Migration',
    category: 'ERP / Automation',
    year: '2023',
    description: 'Complete migration from legacy systems to Odoo Enterprise.',
  },
  {
    id: '03',
    title: 'Multi-Entity Financial Consolidation',
    category: 'Accounting Systems',
    year: '2024',
    description: 'Automated intercompany eliminations and consolidated reporting across group entities.',
  },
  {
    id: '04',
    title: 'Inventory & Warehouse Optimization',
    category: 'ERP / Supply Chain',
    year: '2023',
    description: 'Real-time inventory tracking, reorder automation, stock valuation controls.',
  },
  {
    id: '05',
    title: 'Payroll & WPS Automation',
    category: 'HR / Finance',
    year: '2024',
    description: 'Payroll processing with UAE WPS-compliant bank files and statutory deductions.',
  },
  {
    id: '06',
    title: 'E-commerce ERP & Accounting Sync',
    category: 'Integration',
    year: '2025',
    description: 'Bi-directional sync between e-commerce platforms, ERP, and accounting systems.',
  },
  {
    id: '07',
    title: 'ERP Customization Framework',
    category: 'Platform Engineering',
    year: '2025',
    description: 'Reusable modules and automation framework to accelerate ERP implementations.',
  },
  {
    id: '08',
    title: 'Automated Bank Reconciliation',
    category: 'Finance Tech',
    year: '2024',
    description: 'Live bank feeds with intelligent transaction matching and reconciliation logic.',
  },
  {
    id: '09',
    title: 'Finance Dashboard',
    category: 'Finance Tech',
    year: '2026',
    description: 'Real-time financial reporting dashboard integrating Xero.',
  },
  {
    id: '10',
    title: 'Payment Gateway Integration',
    category: 'Integration',
    year: '2026',
    description: 'Seamless integration of UAE payment gateways.',
  },
]

const skills = [
  'ODOO ERP', 'NEXT.JS', 'FINANCIAL MODELING', 'PROCESS AUTOMATION',
  'PYTHON', 'REACT', 'TAXATION', 'AI AGENTS', 'BOOKKEEPING', 'ZOHO ERP'
]

export default function Home() {
  const [mounted, setMounted] = useState(false)
  const [activeService, setActiveService] = useState<number | null>(null)
  const [typedText, setTypedText] = useState('')
  const fullText = '> INITIALIZING SYSTEM...'

  useEffect(() => {
    setMounted(true)
    
    // Typing animation
    let i = 0
    const typeInterval = setInterval(() => {
      if (i <= fullText.length) {
        setTypedText(fullText.slice(0, i))
        i++
      } else {
        clearInterval(typeInterval)
      }
    }, 50)

    return () => clearInterval(typeInterval)
  }, [])

  if (!mounted) return null

  return (
    <main className="relative min-h-screen">
      {/* WebGL Background */}
      <ReglBackground />

      {/* Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="fixed top-0 left-0 right-0 z-50 border-b border-primary/20 bg-background/80 backdrop-blur-sm">
          <nav className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
            <div className="font-mono text-primary font-bold text-xl">
              ASHRF<span className="text-foreground/50">.IN</span>
            </div>
            <div className="hidden md:flex gap-8 text-xs font-mono uppercase tracking-widest">
              <a href="#about" className="text-muted-foreground hover:text-primary transition-colors">About</a>
              <a href="#services" className="text-muted-foreground hover:text-primary transition-colors">Services</a>
              <a href="#works" className="text-muted-foreground hover:text-primary transition-colors">Works</a>
              <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Contact</a>
            </div>
            <div className="font-mono text-xs text-primary">
              <span className="inline-block w-2 h-2 bg-primary rounded-full animate-pulse mr-2" />
              ONLINE
            </div>
          </nav>
        </header>

        {/* Hero */}
        <section className="min-h-screen flex flex-col justify-center px-6 md:px-12 pt-20">
          <div className="max-w-7xl mx-auto w-full">
            {/* Terminal header */}
            <div className="font-mono text-xs text-primary/70 mb-8">
              {typedText}<span className="animate-pulse">█</span>
            </div>

            {/* Main title */}
            <div className="mb-8">
              <h1 className="text-6xl md:text-8xl lg:text-9xl font-bold font-mono tracking-tighter leading-none">
                <span className="text-foreground">ASHRF</span>
                <span className="text-primary">_</span>
              </h1>
              <div className="text-xl md:text-2xl font-mono text-muted-foreground mt-4">
                <span className="text-primary">&gt;</span> CHARTERED ACCOUNTANT <span className="text-primary">+</span> TECH ARCHITECT
              </div>
            </div>

            {/* Info grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12 text-xs font-mono">
              <div className="border border-primary/30 p-4">
                <div className="text-primary/70 mb-1">[LOCATION]</div>
                <div className="text-foreground">DUBAI, UAE</div>
              </div>
              <div className="border border-primary/30 p-4">
                <div className="text-primary/70 mb-1">[CERTIFICATION]</div>
                <div className="text-foreground">ACCA</div>
              </div>
              <div className="border border-primary/30 p-4">
                <div className="text-primary/70 mb-1">[STATUS]</div>
                <div className="text-primary">AVAILABLE</div>
              </div>
              <div className="border border-primary/30 p-4">
                <div className="text-primary/70 mb-1">[SPECIALIZATION]</div>
                <div className="text-foreground">ERP + AUTOMATION</div>
              </div>
            </div>

            {/* CTA */}
            <div className="flex gap-4">
              <a
                href="#contact"
                className="bg-primary text-background px-8 py-4 font-mono text-sm font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors"
              >
                Initialize Contact
              </a>
              <a
                href="#works"
                className="border border-primary text-primary px-8 py-4 font-mono text-sm uppercase tracking-widest hover:bg-primary/10 transition-colors"
              >
                View Projects
              </a>
            </div>

            {/* Skills ticker */}
            <div className="mt-16 overflow-hidden border-t border-primary/20 pt-8">
              <div className="flex gap-8 animate-marquee whitespace-nowrap">
                {[...skills, ...skills].map((skill, i) => (
                  <span key={i} className="text-xs font-mono text-muted-foreground uppercase tracking-widest">
                    {skill} <span className="text-primary">/</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="py-24 px-6 md:px-12 border-t border-primary/20">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12">
              <div>
                <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4">
                  [02] // ABOUT
                </div>
                <h2 className="text-4xl md:text-5xl font-bold font-mono mb-6">
                  BRIDGING <span className="text-primary">FINANCE</span> AND <span className="text-primary">CODE</span>
                </h2>
              </div>
              <div className="text-muted-foreground leading-relaxed">
                <p className="mb-4">
                  I'm a Chartered Accountant (ACCA) who builds financial infrastructure on modern stacks. 
                  Not a consultant who talks about transformation — an architect who ships it.
                </p>
                <p className="mb-4">
                  From ERP migrations to automated reconciliations, I design systems that scale, 
                  comply, and actually work when the auditors show up.
                </p>
                <div className="border-l-2 border-primary pl-6 mt-8">
                  <p className="text-foreground italic">
                    "The best financial system is one you don't have to think about. 
                    It just works."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="py-24 px-6 md:px-12 border-t border-primary/20 bg-background/50">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16">
              <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4">
                [03] // SERVICES
              </div>
              <h2 className="text-4xl md:text-5xl font-bold font-mono">
                SERVICE <span className="text-primary">LEDGER</span>
              </h2>
            </div>

            <div className="space-y-1">
              {services.map((service, i) => (
                <div
                  key={service.id}
                  className="border border-primary/20 p-6 hover:border-primary hover:bg-primary/5 transition-all cursor-pointer"
                  onMouseEnter={() => setActiveService(i)}
                  onMouseLeave={() => setActiveService(null)}
                >
                  <div className="grid md:grid-cols-12 gap-4 items-center">
                    <div className="md:col-span-1 font-mono text-primary/50">
                      {service.id}
                    </div>
                    <div className="md:col-span-6">
                      <h3 className={`font-mono font-bold text-lg transition-colors ${activeService === i ? 'text-primary' : 'text-foreground'}`}>
                        {service.title}
                      </h3>
                    </div>
                    <div className="md:col-span-2 font-mono text-xs text-muted-foreground">
                      [{service.type}]
                    </div>
                    <div className="md:col-span-3 font-mono text-xs text-muted-foreground text-right">
                      {activeService === i ? service.focus : 'HOVER TO INSPECT'}
                    </div>
                  </div>
                  
                  {activeService === i && (
                    <div className="mt-4 pl-8 border-l-2 border-primary/30 ml-2">
                      <p className="text-muted-foreground">{service.pitch}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Works */}
        <section id="works" className="py-24 px-6 md:px-12 border-t border-primary/20">
          <div className="max-w-7xl mx-auto">
            <div className="mb-16 flex justify-between items-end">
              <div>
                <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4">
                  [04] // PROJECT_LOG
                </div>
                <h2 className="text-4xl md:text-5xl font-bold font-mono">
                  EXECUTED <span className="text-primary">DIRECTIVES</span>
                </h2>
              </div>
              <div className="hidden md:block text-xs font-mono text-muted-foreground text-right max-w-xs">
                ARCHIVE OF DEPLOYED SYSTEMS AND FINANCIAL INFRASTRUCTURE UPGRADES.
              </div>
            </div>

            {/* Table header */}
            <div className="hidden md:grid grid-cols-12 gap-4 pb-4 border-b border-primary/30 text-xs font-mono text-muted-foreground uppercase tracking-widest">
              <div className="col-span-1">ID</div>
              <div className="col-span-2">YEAR</div>
              <div className="col-span-5">PROJECT</div>
              <div className="col-span-2">CATEGORY</div>
              <div className="col-span-2 text-right">STATUS</div>
            </div>

            {/* Projects */}
            <div className="divide-y divide-primary/20">
              {projects.map((project) => (
                <a
                  key={project.id}
                  href="#"
                  className="grid grid-cols-12 gap-4 py-6 hover:bg-primary/5 transition-colors group"
                >
                  <div className="col-span-12 md:col-span-1 font-mono text-xs text-primary/50 group-hover:text-primary">
                    [{project.id}]
                  </div>
                  <div className="col-span-12 md:col-span-2 font-mono text-xs text-muted-foreground">
                    {project.year}
                  </div>
                  <div className="col-span-12 md:col-span-5">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-mono font-bold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </span>
                      {project.isNew && (
                        <span className="px-2 py-0.5 bg-primary text-background text-[10px] font-mono uppercase">
                          NEW
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-1">
                      {project.description}
                    </p>
                  </div>
                  <div className="col-span-12 md:col-span-2 flex items-center">
                    <span className="px-2 py-1 border border-primary/30 text-[10px] font-mono uppercase tracking-widest text-muted-foreground group-hover:border-primary group-hover:text-primary transition-colors">
                      {project.category}
                    </span>
                  </div>
                  <div className="hidden md:flex col-span-2 justify-end items-center">
                    <span className="w-8 h-8 border border-primary/30 flex items-center justify-center group-hover:bg-primary group-hover:border-primary transition-colors">
                      <span className="text-muted-foreground group-hover:text-background">↗</span>
                    </span>
                  </div>
                </a>
              ))}
            </div>

            <div className="mt-12 text-center">
              <a href="#" className="font-mono text-xs text-primary uppercase tracking-widest hover:text-foreground transition-colors border-b border-primary hover:border-foreground">
                VIEW FULL ARCHIVE →
              </a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="py-24 px-6 md:px-12 border-t border-primary/20 bg-terminal">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16">
              <div>
                <div className="text-xs font-mono text-primary uppercase tracking-widest mb-4">
                  [05] // CONTACT
                </div>
                <h2 className="text-4xl md:text-5xl font-bold font-mono mb-6">
                  INITIATE <span className="text-primary">CONNECTION</span>
                </h2>
                <p className="text-muted-foreground mb-8">
                  Ready to upgrade your financial infrastructure? Let's discuss your requirements.
                </p>
                <div className="space-y-4 font-mono text-sm">
                  <div>
                    <span className="text-primary/70">[EMAIL]</span>
                    <span className="text-foreground ml-4">hello@ashrf.in</span>
                  </div>
                  <div>
                    <span className="text-primary/70">[LOCATION]</span>
                    <span className="text-foreground ml-4">Dubai, UAE</span>
                  </div>
                  <div>
                    <span className="text-primary/70">[TIMEZONE]</span>
                    <span className="text-foreground ml-4">UTC+4 (GST)</span>
                  </div>
                </div>
              </div>
              
              <form className="space-y-6">
                <div>
                  <label className="block text-xs font-mono text-primary/70 uppercase tracking-widest mb-2">
                    [YOUR_NAME]
                  </label>
                  <input
                    type="text"
                    className="w-full bg-background border border-primary/30 px-4 py-3 font-mono text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="Enter name..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-primary/70 uppercase tracking-widest mb-2">
                    [YOUR_EMAIL]
                  </label>
                  <input
                    type="email"
                    className="w-full bg-background border border-primary/30 px-4 py-3 font-mono text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="Enter email..."
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono text-primary/70 uppercase tracking-widest mb-2">
                    [MESSAGE]
                  </label>
                  <textarea
                    rows={5}
                    className="w-full bg-background border border-primary/30 px-4 py-3 font-mono text-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                    placeholder="Enter message..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full bg-primary text-background py-4 font-mono text-sm font-bold uppercase tracking-widest hover:bg-primary/90 transition-colors"
                >
                  Transmit Message
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-8 px-6 md:px-12 border-t border-primary/20">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="font-mono text-xs text-muted-foreground">
              © 2024 ASHRF.IN // ALL RIGHTS RESERVED
            </div>
            <div className="flex gap-6 font-mono text-xs text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">LINKEDIN</a>
              <a href="#" className="hover:text-primary transition-colors">GITHUB</a>
              <a href="#" className="hover:text-primary transition-colors">TELEGRAM</a>
            </div>
            <div className="font-mono text-xs text-primary/70">
              <span className="inline-block w-2 h-2 bg-primary rounded-full animate-pulse mr-2" />
              SYSTEM OPERATIONAL
            </div>
          </div>
        </footer>
      </div>

      <style jsx>{`
        @keyframes marquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </main>
  )
}
