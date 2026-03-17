'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Lightbulb, Zap, Target } from 'lucide-react'
import ScrollReveal from '@/components/ScrollReveal'

export default function About() {
  const features = [
    {
      icon: Lightbulb,
      title: 'End-to-End Development',
      desc: 'From concept and strategy through deployment, maintenance, and continuous optimization.',
    },
    {
      icon: Zap,
      title: 'Built for Reliability',
      desc: 'Enterprise-grade architecture with scalability, performance, and security at the core.',
    },
    {
      icon: Target,
      title: 'Focused Execution',
      desc: 'Selective partnerships ensure we deliver exceptional quality and genuine commitment.',
    },
  ]

  return (
    <section id="services" className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/20 to-background">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left Content */}
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <div>
                <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Who We Are</p>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 text-balance leading-tight">
                  What is{' '}
                  <span className="bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent">
                    K&K Infotech?
                  </span>
                </h2>
                <p className="text-lg text-foreground/70 leading-relaxed">
                  A premium software development studio specializing in custom websites, SaaS platforms, and business systems for startups and scaling enterprises. We transform complex business challenges into elegant, efficient digital solutions.
                </p>
              </div>
              <Button
                size="lg"
                className="gap-2 group bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all"
                onClick={() => window.open('https://wa.me/+1234567890', '_blank')}
              >
                Discuss Your Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </div>
          </ScrollReveal>

          {/* Right Cards */}
          <div className="space-y-3">
            {features.map((feature, i) => {
              const Icon = feature.icon
              return (
                <ScrollReveal key={i} direction="right" delay={i * 120}>
                  <div className="group p-5 bg-gradient-to-br from-background to-secondary/30 border border-border rounded-2xl hover:shadow-xl hover:border-primary/40 hover:bg-gradient-to-br hover:from-background hover:to-primary/5 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex gap-4 items-start">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0 group-hover:shadow-lg group-hover:scale-110 transition-all">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-lg text-foreground mb-1">
                          {feature.title}
                        </h3>
                        <p className="text-foreground/60 text-sm leading-relaxed">
                          {feature.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
