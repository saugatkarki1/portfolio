'use client'

import { Button } from '@/components/ui/button'
import { MessageCircle, Calendar, ArrowRight } from 'lucide-react'
import ScrollReveal from '@/components/ScrollReveal'

export default function CTA() {
  return (
    <section id="contact" className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/10 rounded-full blur-3xl pointer-events-none animate-float-slow" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/10 rounded-full blur-3xl pointer-events-none animate-float-slower" />

      <div className="max-w-5xl mx-auto text-center relative z-10">
        <ScrollReveal>
          <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-1.5 rounded-full mb-6">
            <div className="w-2 h-2 bg-primary rounded-full animate-glow-pulse" />
            <span className="text-sm font-medium text-primary">Ready to get started?</span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance leading-tight">
            Let's Build{' '}
            <span className="text-shimmer">
              Something Serious
            </span>
          </h2>
          
          <p className="text-lg text-foreground/70 mb-8 max-w-3xl mx-auto leading-relaxed">
            Whether you're launching a new product, scaling your operations, or transforming your business processes—we're ready to build premium software that drives real results.
          </p>
        </ScrollReveal>

        {/* Quick Info */}
        <ScrollReveal delay={150}>
          <div className="grid sm:grid-cols-3 gap-4 mb-8 max-w-2xl mx-auto">
            <div className="p-4 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/30 hover:shadow-md transition-all">
              <p className="text-2xl font-bold text-primary mb-1">24-48h</p>
              <p className="text-sm text-foreground/60">Initial consultation</p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/30 hover:shadow-md transition-all">
              <p className="text-2xl font-bold text-primary mb-1">Custom</p>
              <p className="text-sm text-foreground/60">Tailored solutions</p>
            </div>
            <div className="p-4 rounded-xl bg-secondary/50 border border-border/50 hover:border-primary/30 hover:shadow-md transition-all">
              <p className="text-2xl font-bold text-primary mb-1">Global</p>
              <p className="text-sm text-foreground/60">Remote collaboration</p>
            </div>
          </div>
        </ScrollReveal>

        {/* CTA Buttons */}
        <ScrollReveal delay={250}>
          <div className="flex flex-col sm:flex-row gap-3 justify-center mb-6">
            <Button
              size="lg"
              className="bg-primary text-white hover:bg-primary/90 gap-2 shadow-lg hover:shadow-xl transition-all group"
              onClick={() => window.open('https://calendly.com', '_blank')}
            >
              <Calendar className="w-4 h-4" />
              Schedule a Call
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="gap-2 hover:bg-primary/5 hover:border-primary/50 transition-all"
              onClick={() => window.open('https://wa.me/+1234567890', '_blank')}
            >
              <MessageCircle className="w-4 h-4" />
              Message us on WhatsApp
            </Button>
          </div>

          {/* Subtext */}
          <div className="space-y-1 text-foreground/60 text-sm">
            <p>Available for consultation with startups and growing businesses worldwide</p>
            <p className="text-xs">Response time: Same day • Time zones: All supported • Format: Video call or chat</p>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
