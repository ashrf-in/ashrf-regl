'use client'

import { useEffect, useState, useRef } from 'react'

// Simple animation hook
function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null)
  const [isInView, setIsInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true)
          observer.disconnect()
        }
      },
      { threshold }
    )

    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return { ref, isInView }
}

// Data
const services = [
  { id: '01', title: 'Finance System Diagnostic', type: 'AUDIT', desc: 'Find broken finance systems before they cost you money.' },
  { id: '02', title: 'ERP & Finance Architecture', type: 'BUILD', desc: 'Design ERP structures that scale with your business.' },
  { id: '03', title: 'Automation & Controls', type: 'AUTO', desc: 'Automate controls and reconciliations, not just data entry.' },
  { id: '04', title: 'Bookkeeping & Reporting', type: 'BOOKS', desc: 'Turn daily transactions into actionable financial intelligence.' },
  { id: '05', title: 'Taxation & Filing', type: 'TAX', desc: 'UAE VAT, corporate tax, and e-invoicing compliance.' },
  { id: '06', title: 'ERP ↔ E-commerce Sync', type: 'SYNC', desc: 'Bi-directional sync that makes your books reflect reality.' },
  { id: '07', title: 'Marketplace Reconciliation', type: 'RECON', desc: 'Turn messy marketplace settlements into clean accounting.' },
]

const projects = [
  { title: 'Odoo OpenClaw Skill', category: 'AI / Automation', year: '2026', isNew: true, desc: 'Natural language interface for Odoo ERP via AI assistant.' },
  { title: 'Odoo ERP Migration', category: 'ERP', year: '2023', desc: 'Complete migration from legacy systems to Odoo Enterprise.' },
  { title: 'Multi-Entity Consolidation', category: 'Accounting', year: '2024', desc: 'Automated intercompany eliminations and group reporting.' },
  { title: 'Inventory Optimization', category: 'Supply Chain', year: '2023', desc: 'Real-time tracking, reorder automation, stock valuation.' },
  { title: 'Payroll & WPS Automation', category: 'HR / Finance', year: '2024', desc: 'UAE WPS-compliant payroll with statutory deductions.' },
  { title: 'E-commerce ERP Sync', category: 'Integration', year: '2025', desc: 'Bi-directional sync between platforms and accounting.' },
  { title: 'ERP Customization Framework', category: 'Platform', year: '2025', desc: 'Reusable modules to accelerate ERP implementations.' },
  { title: 'Bank Reconciliation', category: 'Finance Tech', year: '2024', desc: 'Live bank feeds with intelligent transaction matching.' },
  { title: 'Finance Dashboard', category: 'Finance Tech', year: '2026', desc: 'Real-time reporting dashboard integrating Xero.' },
  { title: 'Payment Gateway', category: 'Integration', year: '2026', desc: 'Seamless UAE payment gateway integration.' },
]

const skills = ['Odoo ERP', 'Next.js', 'Financial Modeling', 'Python', 'React', 'UAE Taxation', 'AI Agents', 'Process Automation']

export default function Home() {
  const hero = useInView()
  const servicesSection = useInView()
  const projectsSection = useInView()
  const contactSection = useInView()
  
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  return (
    <main className="min-h-screen bg-background">
      {/* Floating cursor glow */}
      <div 
        className="fixed w-64 h-64 rounded-full pointer-events-none z-0 opacity-30 blur-3xl transition-transform duration-1000 ease-out"
        style={{
          background: 'radial-gradient(circle, rgba(74,222,128,0.3) 0%, transparent 70%)',
          transform: `translate(${mousePos.x - 128}px, ${mousePos.y - 128}px)`,
        }}
      />

      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border">
        <nav className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-xl font-bold">
            ashrf<span className="text-primary">.in</span>
          </a>
          <div className="hidden md:flex gap-8 text-sm text-muted-foreground">
            <a href="#about" className="hover:text-foreground transition-colors">About</a>
            <a href="#services" className="hover:text-foreground transition-colors">Services</a>
            <a href="#projects" className="hover:text-foreground transition-colors">Projects</a>
            <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
          </div>
          <a 
            href="#contact" 
            className="bg-accent text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-accent/90 transition-colors"
          >
            Get in Touch
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section 
        ref={hero.ref}
        className="pt-32 pb-20 px-6 min-h-screen flex items-center"
      >
        <div className="max-w-6xl mx-auto w-full">
          <div className={`stagger ${hero.isInView ? '' : '[&>*]:opacity-0'}`}>
            <p className="text-primary font-mono text-sm mb-4">Chartered Accountant + Tech Architect</p>
            
            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Building financial<br />
              <span className="gradient-text">infrastructure</span> that scales
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-2xl mb-8">
              I bridge the gap between certified accounting and modern engineering. 
              From ERP migrations to automated reconciliations — I ship systems that work.
            </p>
            
            <div className="flex flex-wrap gap-4">
              <a 
                href="#services" 
                className="bg-primary text-accent px-6 py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
              >
                View Services
              </a>
              <a 
                href="#projects" 
                className="border border-border px-6 py-3 rounded-lg font-medium hover:border-accent transition-colors"
              >
                See Projects
              </a>
            </div>
          </div>

          {/* Skills */}
          <div className="mt-16 pt-8 border-t border-border">
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span 
                  key={skill}
                  className="px-3 py-1 bg-muted rounded-full text-sm text-muted-foreground"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About with Code Example */}
      <section id="about" className="py-20 px-6 bg-muted/50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-primary font-mono text-sm mb-2">// ABOUT</p>
              <h2 className="text-4xl font-bold mb-6">
                Not a consultant.<br />
                An architect who <span className="gradient-text">ships</span>.
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I'm an ACCA Chartered Accountant who builds financial infrastructure on modern stacks. 
                Not someone who talks about transformation — someone who makes it happen.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                From ERP design to automated controls, I create systems that scale, comply, 
                and actually work when the auditors show up.
              </p>
            </div>
            
            <div className="code-block text-white/90">
              <pre>{`const ashrf = {
  certification: 'ACCA',
  location: 'Dubai, UAE',
  specialization: [
    'ERP Architecture',
    'Financial Automation',
    'System Integration',
  ],
  
  async build(config) {
    const system = await design(config)
    await implement(system)
    return auditReady(system)
  },
  
  philosophy: \`Clean books.
               Happy auditors.
               Scalable systems.\`
}`}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section 
        ref={servicesSection.ref}
        id="services" 
        className="py-20 px-6"
      >
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-primary font-mono text-sm mb-2">// SERVICES</p>
            <h2 className="text-4xl font-bold">What I build</h2>
          </div>

          <div className={`grid md:grid-cols-2 lg:grid-cols-3 gap-4 stagger ${servicesSection.isInView ? '' : '[&>*]:opacity-0'}`}>
            {services.map((service) => (
              <div 
                key={service.id}
                className="p-6 bg-white rounded-xl border border-border hover-lift cursor-pointer group"
              >
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-mono text-muted-foreground">{service.id}</span>
                  <span className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded font-mono">
                    {service.type}
                  </span>
                </div>
                <h3 className="font-semibold mb-2 group-hover:text-primary transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-muted-foreground">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section 
        ref={projectsSection.ref}
        id="projects" 
        className="py-20 px-6 bg-muted/50"
      >
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <p className="text-primary font-mono text-sm mb-2">// PROJECTS</p>
              <h2 className="text-4xl font-bold">Recent Work</h2>
            </div>
            <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              View all →
            </a>
          </div>

          <div className="space-y-2">
            {projects.slice(0, 6).map((project, i) => (
              <a
                key={i}
                href="#"
                className={`block p-4 bg-white rounded-lg border border-border hover:border-primary/50 hover-lift group ${
                  projectsSection.isInView ? 'animate-fade-in' : 'opacity-0'
                }`}
                style={{ animationDelay: `${i * 80}ms` }}
              >
                <div className="flex flex-wrap items-center gap-4">
                  <span className="text-xs font-mono text-muted-foreground w-12">{project.year}</span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium group-hover:text-primary transition-colors">
                        {project.title}
                      </span>
                      {project.isNew && (
                        <span className="px-1.5 py-0.5 bg-primary text-accent text-[10px] rounded font-mono">
                          NEW
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground truncate">{project.desc}</p>
                  </div>
                  <span className="px-2 py-1 bg-muted text-xs rounded text-muted-foreground">
                    {project.category}
                  </span>
                  <span className="text-muted-foreground group-hover:text-primary transition-colors">→</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section 
        ref={contactSection.ref}
        id="contact" 
        className="py-20 px-6"
      >
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            <div className={`stagger ${contactSection.isInView ? '' : '[&>*]:opacity-0'}`}>
              <p className="text-primary font-mono text-sm mb-2">// CONTACT</p>
              <h2 className="text-4xl font-bold mb-4">Let's build something</h2>
              <p className="text-muted-foreground mb-8">
                Ready to upgrade your financial infrastructure? Drop me a message.
              </p>
              
              <div className="space-y-3 text-sm">
                <p><span className="text-muted-foreground">Email:</span> hello@ashrf.in</p>
                <p><span className="text-muted-foreground">Location:</span> Dubai, UAE</p>
                <p><span className="text-muted-foreground">Timezone:</span> UTC+4 (GST)</p>
              </div>
            </div>

            <form className="space-y-4">
              <div>
                <label className="block text-sm text-muted-foreground mb-1">Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-white border border-border rounded-lg focus:border-primary focus:outline-none transition-colors"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-1">Email</label>
                <input 
                  type="email" 
                  className="w-full px-4 py-3 bg-white border border-border rounded-lg focus:border-primary focus:outline-none transition-colors"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-sm text-muted-foreground mb-1">Message</label>
                <textarea 
                  rows={4}
                  className="w-full px-4 py-3 bg-white border border-border rounded-lg focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-primary text-accent py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-6 border-t border-border">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p>© 2024 ashrf.in</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-foreground transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-foreground transition-colors">GitHub</a>
            <a href="#" className="hover:text-foreground transition-colors">Telegram</a>
          </div>
        </div>
      </footer>
    </main>
  )
}
