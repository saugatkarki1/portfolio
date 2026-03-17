'use client'

import { useEffect, useRef, useState } from 'react'
import ScrollReveal from '@/components/ScrollReveal'

function AnimatedCounter({ target, suffix = '', duration = 2000 }: { target: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0)
  const [hasStarted, setHasStarted] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStarted) {
          setHasStarted(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.5 }
    )

    const el = ref.current
    if (el) observer.observe(el)
    return () => { if (el) observer.unobserve(el) }
  }, [hasStarted])

  useEffect(() => {
    if (!hasStarted) return

    let startTime: number
    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3) // ease-out cubic
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [hasStarted, target, duration])

  return <span ref={ref}>{count}{suffix}</span>
}

export default function Stats() {
  const stats = [
    { number: 5, suffix: '+', label: 'Projects Delivered', subtext: 'Across diverse industries' },
    { number: 3, suffix: '+', label: 'Years of Excellence', subtext: 'Building proven track record' },
    { number: 100, suffix: '%', label: 'Client Satisfaction', subtext: 'Dedicated partnerships' },
  ]

  return (
    <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary/8 via-accent/5 to-primary/8 relative overflow-hidden">
      {/* Background decorative */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        <ScrollReveal>
          <div className="text-center mb-10 space-y-3">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest">
              Our Impact
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
              Trusted by Forward-Thinking Businesses
            </h2>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-6">
          {stats.map((stat, i) => (
            <ScrollReveal key={i} delay={i * 100} direction="scale">
              <div className="group text-center p-8 rounded-2xl bg-white/30 backdrop-blur-sm border border-white/10 hover:bg-white/50 hover:border-primary/30 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
                <div className="inline-block mb-3">
                  <h3 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent group-hover:scale-110 transition-transform duration-300 inline-block">
                    <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                  </h3>
                </div>
                <p className="text-lg font-semibold text-foreground mb-1">
                  {stat.label}
                </p>
                <p className="text-sm text-foreground/60">
                  {stat.subtext}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
