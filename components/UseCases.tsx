'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, Users, Zap, BarChart3, Globe, Shield, Cpu } from 'lucide-react'
import ScrollReveal from '@/components/ScrollReveal'

export default function UseCases() {
  const usecases = [
    {
      icon: Users,
      title: 'Workforce Management',
      desc: 'Employee tracking, shift scheduling, and performance monitoring with real-time dashboards.',
    },
    {
      icon: Zap,
      title: 'Workflow Automation',
      desc: 'Streamline operations by automating repetitive tasks and reducing manual workload.',
    },
    {
      icon: BarChart3,
      title: 'Business Intelligence',
      desc: 'Transform raw data into actionable insights with custom analytics and reporting.',
    },
  ]

  return (
    <section id="work" className="py-14 md:py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-12 space-y-3">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest">What We Build</p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
              Real Systems.{' '}
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Real Impact.</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              We build software that solves operational challenges and unlocks business growth through automation, analytics, and intelligent systems design.
            </p>
          </div>
        </ScrollReveal>

        {/* Use Cases Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {usecases.map((usecase, i) => {
            const Icon = usecase.icon
            return (
              <ScrollReveal key={i} delay={i * 100}>
                <div className="group p-6 bg-gradient-to-br from-background to-secondary/30 border border-border rounded-2xl hover:shadow-xl hover:border-primary/40 hover:from-background hover:to-primary/5 transition-all duration-300 hover:-translate-y-1 h-full">
                  <div className="w-11 h-11 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 group-hover:shadow-lg transition-all">
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {usecase.title}
                  </h3>
                  <p className="text-foreground/60 leading-relaxed text-sm">
                    {usecase.desc}
                  </p>
                </div>
              </ScrollReveal>
            )
          })}
        </div>

        {/* Featured Case Study */}
        <ScrollReveal direction="up">
          <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background border border-primary/20 rounded-3xl p-8 md:p-12 hover:border-primary/40 hover:shadow-xl transition-all duration-300">
            <div className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                <div className="inline-flex items-center gap-2 bg-primary/15 px-3 py-1 rounded-full mb-4">
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider">Featured Project</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-3">
                  Enterprise Workforce Solution
                </h3>
                <p className="text-foreground/70 leading-relaxed mb-6">
                  A comprehensive platform for employee management, real-time tracking, and performance analytics. Built with scalability in mind to support organizations of any size.
                </p>
                <div className="space-y-2 mb-6">
                  {[
                    'Real-time employee tracking and location services',
                    'Automated shift scheduling and conflict resolution',
                    'Advanced analytics and performance metrics',
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 bg-primary rounded-full flex-shrink-0" />
                      <span className="text-foreground/70 text-sm">{item}</span>
                    </div>
                  ))}
                </div>
                <Button
                  size="lg"
                  className="gap-2 group bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all"
                  onClick={() => {
                    const section = document.getElementById('contact')
                    section?.scrollIntoView({ behavior: 'smooth' })
                  }}
                >
                  Explore Solution
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              <div className="relative h-72 md:h-80 hidden md:block">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/10 rounded-2xl" />
                {/* Floating tech badges */}
                <div className="absolute top-6 left-6 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 flex items-center gap-2 animate-float-slow">
                  <Globe className="w-4 h-4 text-primary" />
                  <span className="text-xs font-medium text-foreground/80">Real-time</span>
                </div>
                <div className="absolute bottom-6 right-6 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 flex items-center gap-2 animate-float-slower">
                  <Shield className="w-4 h-4 text-primary" />
                  <span className="text-xs font-medium text-foreground/80">Secure</span>
                </div>
                <div className="absolute top-1/2 right-10 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl p-3 flex items-center gap-2 animate-glow-pulse">
                  <Cpu className="w-4 h-4 text-primary" />
                  <span className="text-xs font-medium text-foreground/80">AI-Powered</span>
                </div>
                <div className="absolute top-16 right-16 w-28 h-28 bg-gradient-to-br from-primary/30 to-accent/20 rounded-full blur-3xl animate-float-slow" />
                <div className="absolute bottom-8 left-8 w-36 h-36 bg-gradient-to-br from-accent/25 to-primary/15 rounded-full blur-3xl animate-float-slower" />
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
