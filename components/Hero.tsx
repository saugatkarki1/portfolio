'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight, MessageCircle } from 'lucide-react'

export default function Hero() {
  return (
    <section className="relative overflow-hidden py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* Left Content */}
          <div className="space-y-6 z-10 relative">
            <div className="inline-flex items-center gap-2 bg-primary/10 px-4 py-1.5 rounded-full">
              <div className="w-2 h-2 bg-primary rounded-full animate-glow-pulse" />
              <span className="text-xs font-semibold text-primary uppercase tracking-wider">Premium Software Studio</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-foreground leading-[1.1] text-balance">
              Premium Software.{' '}
              <span className="text-shimmer">
                Built to Scale.
              </span>
            </h1>

            <p className="text-lg text-foreground/70 leading-relaxed max-w-xl text-balance">
              We design and develop high-quality websites, SaaS platforms, and custom business systems tailored for startups and growing businesses.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <Button
                size="lg"
                className="bg-primary text-white hover:bg-primary/90 shadow-xl hover:shadow-2xl gap-2 group transition-all duration-300"
                onClick={() => window.open('https://calendly.com', '_blank')}
              >
                Schedule Call
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="gap-2 hover:border-primary/50 hover:bg-primary/5 transition-all"
                onClick={() => window.open('https://wa.me/+1234567890', '_blank')}
              >
                <MessageCircle className="w-4 h-4" />
                Get in Touch
              </Button>
            </div>

            {/* Trust indicators */}
            <div className="flex items-center gap-6 pt-4 text-sm text-foreground/50">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                <span>Available Now</span>
              </div>
              <span>•</span>
              <span>5+ Projects Delivered</span>
              <span>•</span>
              <span>100% Satisfaction</span>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-80 md:h-[450px] hidden md:block">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-accent/3 to-transparent rounded-3xl" />
            
            {/* Floating animated spheres */}
            <div className="absolute top-8 right-8 w-36 h-36 bg-gradient-to-br from-primary/40 to-accent/25 rounded-full blur-3xl animate-float-slow" />
            <div className="absolute bottom-16 left-6 w-44 h-44 bg-gradient-to-br from-accent/30 to-primary/20 rounded-full blur-3xl animate-float-slower" />
            <div className="absolute top-1/3 right-1/4 w-28 h-28 bg-gradient-to-br from-primary/25 to-transparent rounded-full blur-2xl animate-glow-pulse" />
            
            {/* Glass card elements */}
            <div className="absolute top-16 left-16 w-28 h-28 bg-white/5 backdrop-blur-md border border-primary/20 rounded-2xl transform rotate-12 hover:rotate-3 hover:bg-white/10 hover:border-primary/40 transition-all duration-500 shadow-xl flex items-center justify-center">
              <div className="text-primary/40 text-3xl font-mono">&lt;/&gt;</div>
            </div>
            <div className="absolute bottom-24 right-16 w-36 h-36 bg-white/5 backdrop-blur-md border border-accent/20 rounded-2xl transform -rotate-12 hover:-rotate-3 hover:bg-white/10 hover:border-accent/40 transition-all duration-500 shadow-xl flex items-center justify-center">
              <div className="w-16 h-16 bg-gradient-to-br from-primary/30 to-accent/30 rounded-xl animate-glow-pulse" />
            </div>
            <div className="absolute top-1/2 right-1/3 w-24 h-24 bg-white/5 backdrop-blur-md border border-primary/15 rounded-2xl transform hover:scale-110 transition-transform duration-500 shadow-lg flex items-center justify-center">
              <div className="w-8 h-8 bg-gradient-to-r from-primary to-accent rounded-lg" />
            </div>
            
            {/* Tech grid lines */}
            <svg className="absolute inset-0 w-full h-full opacity-20 animate-float-slow" viewBox="0 0 400 500">
              <defs>
                <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#0B1C2C" stopOpacity="0.6" />
                  <stop offset="100%" stopColor="#6366F1" stopOpacity="0.8" />
                </linearGradient>
                <filter id="glow">
                  <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              <line x1="50" y1="50" x2="350" y2="450" stroke="url(#lineGradient)" strokeWidth="1" filter="url(#glow)" />
              <line x1="350" y1="50" x2="50" y2="450" stroke="url(#lineGradient)" strokeWidth="1" filter="url(#glow)" />
              <circle cx="200" cy="250" r="120" fill="none" stroke="url(#lineGradient)" strokeWidth="1" opacity="0.4" filter="url(#glow)" />
              <circle cx="200" cy="250" r="60" fill="none" stroke="url(#lineGradient)" strokeWidth="0.8" opacity="0.3" />
            </svg>
          </div>
        </div>
      </div>

      {/* Background elements */}
      <div className="absolute -top-40 -right-40 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
    </section>
  )
}
