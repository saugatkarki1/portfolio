import { Metadata } from 'next'
import ServiceCard from '@/components/ServiceCard'
import CTAButtons from '@/components/CTAButtons'
import ScrollReveal from '@/components/ScrollReveal'
import { ArrowRight } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Services - K&K Infotech',
  description: 'Custom software development services including web apps, SaaS platforms, UI/UX design, and more.',
}

export default function ServicesPage() {
  const services = [
    {
      icon: 'Code2',
      title: 'Website Development',
      description: 'Modern, responsive websites built with cutting-edge technologies. Static sites, dynamic platforms, and everything in between.',
      features: ['Responsive Design', 'SEO Optimized', 'Fast Performance', 'Static & Dynamic', 'CMS Integration', 'Mobile-First'],
    },
    {
      icon: 'Zap',
      title: 'Web Applications',
      description: 'Interactive web apps with real-time functionality, smooth UX, and robust architecture built to scale.',
      features: ['Real-time Features', 'Scalable Backend', 'User Authentication', 'Advanced UI/UX', 'API Development', 'Cloud Hosting'],
    },
    {
      icon: 'Cog',
      title: 'SaaS MVP Development',
      description: 'Launch your SaaS idea quickly with a polished MVP that impresses investors and early adopters.',
      features: ['Rapid Prototyping', 'Subscription Billing', 'User Onboarding', 'Analytics Dashboard', 'Multi-tenant', 'Investor Ready'],
    },
    {
      icon: 'Palette',
      title: 'UI/UX Design',
      description: 'User-centered design that balances aesthetics with functionality and conversion goals.',
      features: ['Wireframing', 'Interactive Prototyping', 'User Research', 'Design Systems', 'Accessibility', 'Brand Identity'],
    },
    {
      icon: 'Wrench',
      title: 'Maintenance & Support',
      description: 'Ongoing updates, bug fixes, performance optimization, and feature enhancements for your systems.',
      features: ['24/7 Monitoring', 'Regular Updates', 'Performance Tuning', 'Security Patches', 'Bug Fixes', 'Feature Dev'],
    },
    {
      icon: 'Sparkles',
      title: 'AI Integration',
      description: 'Integrate AI capabilities into your platform for intelligent automation and data-driven insights.',
      features: ['LLM Integration', 'Custom ML Models', 'Data Analytics', 'Process Automation', 'Chatbots', 'Recommendations'],
    },
  ]

  const processSteps = [
    { step: '01', title: 'Discovery', desc: 'Deep dive into your requirements, goals, and technical landscape.' },
    { step: '02', title: 'Design', desc: 'Wireframes, prototypes, and visual design aligned with your brand.' },
    { step: '03', title: 'Develop', desc: 'Agile development with bi-weekly demos and continuous feedback.' },
    { step: '04', title: 'Deploy', desc: 'Launch, monitor, and optimize for peak performance and growth.' },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/20 to-background">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest">What We Do</p>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
            Premium Development <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Services</span>
          </h1>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            From custom websites to enterprise SaaS platforms, we deliver tailored solutions that drive business growth and user satisfaction.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, i) => (
              <ScrollReveal key={service.title} delay={i * 80}>
                <ServiceCard 
                  icon={service.icon}
                  title={service.title}
                  description={service.description}
                  features={service.features}
                />
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/20">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-12 space-y-3">
              <p className="text-primary font-semibold text-sm uppercase tracking-widest">How We Work</p>
              <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
                Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Process</span>
              </h2>
              <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
                A proven methodology that delivers consistently excellent results.
              </p>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {processSteps.map((step, i) => (
              <ScrollReveal key={step.step} delay={i * 120}>
                <div className="group relative text-center p-6 bg-gradient-to-br from-background to-secondary/40 border border-border/50 rounded-2xl hover:border-primary/40 hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="text-4xl font-bold text-primary/20 group-hover:text-primary/40 transition-colors mb-3">
                    {step.step}
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {step.title}
                  </h3>
                  <p className="text-foreground/60 text-sm leading-relaxed">
                    {step.desc}
                  </p>
                  {/* Connector line */}
                  {i < processSteps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 w-6">
                      <ArrowRight className="w-4 h-4 text-primary/30" />
                    </div>
                  )}
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-foreground/70">
              Let's discuss how we can help transform your vision into reality.
            </p>
            <CTAButtons
              primaryLabel="Schedule Consultation"
              primaryHref="https://calendly.com"
              secondaryLabel="Contact Us"
              secondaryHref="/contact"
            />
          </div>
        </ScrollReveal>
      </section>
    </main>
  )
}
