'use client'

import { useState, useEffect, useRef } from 'react'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Github, Linkedin, Twitter, Quote, ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react'
import ScrollReveal from '@/components/ScrollReveal'

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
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
      const progress = Math.min((timestamp - startTime) / 2000, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setCount(Math.floor(eased * target))
      if (progress < 1) requestAnimationFrame(step)
    }
    requestAnimationFrame(step)
  }, [hasStarted, target])

  return <span ref={ref}>{count}{suffix}</span>
}

function SkillBar({ name, level, delay }: { name: string; level: number; delay: number }) {
  const [visible, setVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.3 }
    )
    const el = ref.current
    if (el) observer.observe(el)
    return () => { if (el) observer.unobserve(el) }
  }, [])

  return (
    <div ref={ref}>
      <div className="flex justify-between mb-1.5">
        <span className="text-sm font-medium text-foreground">{name}</span>
        <span className="text-xs text-foreground/50">{level}%</span>
      </div>
      <div className="h-2.5 bg-secondary/60 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-primary to-accent rounded-full transition-all duration-1000 ease-out"
          style={{
            width: visible ? `${level}%` : '0%',
            transitionDelay: `${delay}ms`,
          }}
        />
      </div>
    </div>
  )
}

const testimonials = [
  {
    quote: "K&K Infotech transformed our outdated system into a modern platform that our team loves using. Their attention to detail is unmatched.",
    author: "Alex Chen",
    role: "CTO, TechVenture Inc",
  },
  {
    quote: "Working with K&K was a game-changer for our startup. They delivered our MVP ahead of schedule and it helped us secure our seed round.",
    author: "Sarah Mitchell",
    role: "Founder, LaunchPad AI",
  },
  {
    quote: "The workforce management system they built handles thousands of employees seamlessly. Couldn't be happier with the results.",
    author: "James Park",
    role: "Operations Director, ScaleOps",
  },
]

export default function AboutPage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0)

  const nextTestimonial = () => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)
  const prevTestimonial = () => setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)

  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000)
    return () => clearInterval(interval)
  }, [])

  const skills = [
    { name: 'React / Next.js', level: 95 },
    { name: 'TypeScript / Node.js', level: 92 },
    { name: 'PostgreSQL / MongoDB', level: 88 },
    { name: 'UI/UX Design', level: 85 },
    { name: 'Cloud & DevOps', level: 82 },
    { name: 'AI / ML Integration', level: 78 },
  ]

  const timeline = [
    { year: '2022', title: 'Founded', desc: 'K&K Infotech established with a vision for premium software.' },
    { year: '2023', title: 'First Major Client', desc: 'Delivered enterprise workforce management platform.' },
    { year: '2024', title: 'Team Expansion', desc: 'Grew capabilities across full-stack, design, and AI.' },
    { year: '2025', title: 'Going Global', desc: 'Serving clients worldwide with remote-first approach.' },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/20 to-background">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest">Our Story</p>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
            About <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">K&K Infotech</span>
          </h1>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Building premium software solutions that help businesses scale and succeed in the digital age.
          </p>
        </div>
      </section>

      {/* Animated Counters */}
      <section className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { target: 5, suffix: '+', label: 'Projects', sub: 'Delivered' },
            { target: 3, suffix: '+', label: 'Years', sub: 'Experience' },
            { target: 100, suffix: '%', label: 'Satisfaction', sub: 'Rate' },
            { target: 10, suffix: '+', label: 'Technologies', sub: 'Mastered' },
          ].map((stat, i) => (
            <ScrollReveal key={i} delay={i * 100} direction="scale">
              <div className="text-center p-5 bg-gradient-to-br from-background to-secondary/40 border border-border/50 rounded-2xl hover:shadow-lg hover:border-primary/30 transition-all">
                <p className="text-3xl md:text-4xl font-bold text-primary mb-1">
                  <AnimatedCounter target={stat.target} suffix={stat.suffix} />
                </p>
                <p className="text-sm font-semibold text-foreground">{stat.label}</p>
                <p className="text-xs text-foreground/50">{stat.sub}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Company Story */}
      <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="p-7 bg-gradient-to-br from-background to-secondary/30 border border-border/50 rounded-2xl hover:shadow-lg hover:border-primary/30 transition-all">
                <h3 className="text-2xl font-bold text-foreground mb-3">Our Mission</h3>
                <p className="text-foreground/70 leading-relaxed">
                  To deliver exceptional software solutions that empower businesses to scale efficiently, delight users, and create lasting competitive advantage in their markets.
                </p>
              </div>
              <div className="p-7 bg-gradient-to-br from-background to-secondary/30 border border-border/50 rounded-2xl hover:shadow-lg hover:border-primary/30 transition-all">
                <h3 className="text-2xl font-bold text-foreground mb-3">Our Values</h3>
                <ul className="space-y-2 text-foreground/70">
                  {['Excellence — never compromise on quality', 'Transparency — clear communication always', 'Partnership — your success is our success', 'Innovation — constantly learning and improving'].map((v, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{v}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Skills / Technologies */}
      <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/20">
        <div className="max-w-4xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-8 space-y-2">
              <p className="text-primary font-semibold text-sm uppercase tracking-widest">Expertise</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Technologies We <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Master</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-5 max-w-3xl mx-auto">
            {skills.map((skill, i) => (
              <SkillBar key={skill.name} name={skill.name} level={skill.level} delay={i * 150} />
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-10 space-y-2">
              <p className="text-primary font-semibold text-sm uppercase tracking-widest">Leadership</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground text-balance">
                Meet Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Team</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              { name: 'Saugat Karki', initials: 'SK', role: 'Co-Founder & CTO', expertise: 'Full-Stack Architecture • System Design • DevOps', bio: 'Experienced engineer focused on building scalable, maintainable systems.' },
              { name: 'Shrijal Kafle', initials: 'SK', role: 'Co-Founder & CEO', expertise: 'Product Strategy • Business Development • Client Success', bio: 'Driven by the mission to transform how businesses operate.' },
            ].map((founder, i) => (
              <ScrollReveal key={i} delay={i * 150}>
                <div className="group flex flex-col p-6 bg-gradient-to-br from-background to-secondary/30 border border-border rounded-2xl hover:shadow-xl hover:border-primary/30 hover:to-primary/5 transition-all duration-300 hover:-translate-y-1">
                  <Avatar className="w-18 h-18 mb-4 mx-auto border-3 border-primary/20 group-hover:border-primary/40 transition-all group-hover:shadow-lg group-hover:scale-105">
                    <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-lg font-semibold">
                      {founder.initials}
                    </AvatarFallback>
                  </Avatar>
                  <h3 className="text-xl font-bold text-foreground text-center">{founder.name}</h3>
                  <p className="text-primary font-semibold text-center text-sm mb-2">{founder.role}</p>
                  <p className="text-xs font-medium text-foreground/50 uppercase tracking-widest text-center mb-2">{founder.expertise}</p>
                  <p className="text-foreground/70 text-center text-sm leading-relaxed mb-4 flex-grow">{founder.bio}</p>
                  <div className="flex gap-3 justify-center">
                    {[Github, Linkedin, Twitter].map((Icon, j) => (
                      <button key={j} className="w-8 h-8 rounded-lg bg-secondary hover:bg-primary/20 transition-all flex items-center justify-center text-foreground/60 hover:text-primary hover:scale-110">
                        <Icon className="w-4 h-4" />
                      </button>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/20 to-background">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-8 space-y-2">
              <p className="text-primary font-semibold text-sm uppercase tracking-widest">Testimonials</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                What Clients <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Say</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative p-8 bg-gradient-to-br from-background to-secondary/30 border border-border/50 rounded-2xl">
            <Quote className="w-8 h-8 text-primary/20 mb-4" />
            <div className="min-h-[120px] flex flex-col justify-center">
              <p className="text-lg text-foreground/80 leading-relaxed italic mb-6 transition-opacity duration-300">
                "{testimonials[currentTestimonial].quote}"
              </p>
              <div>
                <p className="font-semibold text-foreground">{testimonials[currentTestimonial].author}</p>
                <p className="text-sm text-foreground/60">{testimonials[currentTestimonial].role}</p>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex items-center justify-between mt-6">
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      i === currentTestimonial ? 'bg-primary w-6' : 'bg-foreground/20 hover:bg-foreground/40'
                    }`}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button onClick={prevTestimonial} className="w-8 h-8 rounded-lg bg-secondary/80 hover:bg-primary/20 flex items-center justify-center text-foreground/60 hover:text-primary transition-all">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button onClick={nextTestimonial} className="w-8 h-8 rounded-lg bg-secondary/80 hover:bg-primary/20 flex items-center justify-center text-foreground/60 hover:text-primary transition-all">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Company Timeline */}
      <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-8 space-y-2">
              <p className="text-primary font-semibold text-sm uppercase tracking-widest">Journey</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Timeline</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border/60 transform md:-translate-x-px" />

            {timeline.map((item, i) => (
              <ScrollReveal key={i} delay={i * 120} direction={i % 2 === 0 ? 'left' : 'right'}>
                <div className={`relative flex items-start gap-6 mb-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                  {/* Dot */}
                  <div className="absolute left-6 md:left-1/2 w-3 h-3 bg-primary rounded-full transform -translate-x-1.5 mt-1.5 z-10 shadow-lg" />

                  {/* Content */}
                  <div className={`ml-14 md:ml-0 md:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8 md:ml-auto'}`}>
                    <span className="text-primary font-bold text-sm">{item.year}</span>
                    <h3 className="text-lg font-bold text-foreground">{item.title}</h3>
                    <p className="text-foreground/60 text-sm">{item.desc}</p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </main>
  )
}
