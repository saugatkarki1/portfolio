'use client'

import { Code2, Zap, Shield, Clock, Lightbulb, TrendingUp } from 'lucide-react'
import ScrollReveal from '@/components/ScrollReveal'

export default function Features() {
  const features = [
    {
      icon: Code2,
      title: 'Complete Control',
      desc: 'From initial concept through deployment, launch, and ongoing optimization. Your vision, our execution.',
      detail: 'Full ownership of code & IP',
    },
    {
      icon: Zap,
      title: 'Performance First',
      desc: 'Enterprise-grade architecture designed for speed, scalability, and reliability as your business grows.',
      detail: 'Sub-second load times',
    },
    {
      icon: Shield,
      title: 'Quality Focused',
      desc: 'Selective partnerships ensure dedicated attention, rigorous testing, and uncompromising standards.',
      detail: 'Automated CI/CD pipelines',
    },
    {
      icon: Clock,
      title: 'Rapid Development',
      desc: 'Agile methodology with transparent communication gets your product to market efficiently.',
      detail: '2-week sprint cycles',
    },
    {
      icon: Lightbulb,
      title: 'Strategic Guidance',
      desc: 'Beyond coding—we provide technical expertise and business insights to drive real impact.',
      detail: 'Product roadmap advisory',
    },
    {
      icon: TrendingUp,
      title: 'Long-Term Support',
      desc: 'Ongoing maintenance, updates, and optimization keep your systems running at peak performance.',
      detail: '24/7 monitoring included',
    },
  ]

  return (
    <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-secondary/10 to-background">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12 space-y-3">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest">Why Us</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
              Why Choose{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">K&K Infotech</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto leading-relaxed">
              We combine technical mastery with strategic insight to deliver software that transforms how your business operates.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-5">
          {features.map((feature, i) => {
            const Icon = feature.icon
            return (
              <ScrollReveal key={i} delay={i * 80} direction="up">
                <div className="group p-6 bg-gradient-to-br from-background to-secondary/40 border border-border/50 rounded-2xl hover:shadow-xl hover:border-primary/40 hover:from-background hover:to-primary/8 transition-all duration-300 hover:-translate-y-2 h-full">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary/80 to-accent/80 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-lg transition-all duration-300">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-foreground/65 leading-relaxed text-sm mb-3">
                    {feature.desc}
                  </p>
                  {/* Hover detail */}
                  <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 translate-y-1 group-hover:translate-y-0">
                    <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                    <span className="text-xs font-medium text-primary">{feature.detail}</span>
                  </div>
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
