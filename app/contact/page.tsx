'use client'

import { Button } from '@/components/ui/button'
import { Mail, MapPin, MessageCircle, Calendar, ChevronDown, Send } from 'lucide-react'
import { useState, FormEvent } from 'react'
import ScrollReveal from '@/components/ScrollReveal'

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    console.log('Form submitted:', formData)
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', subject: '', message: '' })
  }

  const faqs = [
    { q: "What's the typical project timeline?", a: 'Most projects take 4-12 weeks depending on scope. We provide detailed timelines after the initial consultation.' },
    { q: 'Do you offer ongoing support?', a: 'Absolutely. We provide maintenance, updates, and ongoing optimization services for all projects.' },
    { q: "What's your pricing model?", a: 'We offer project-based pricing, retainer arrangements, and time-and-materials models based on your needs.' },
    { q: 'Can you work with our existing team?', a: "Yes! We're experienced in collaborating with internal teams and seamlessly integrating with existing workflows." },
    { q: 'What technologies do you specialize in?', a: 'We specialize in React, Next.js, TypeScript, Node.js, PostgreSQL, and modern cloud infrastructure. We also integrate AI/ML solutions.' },
  ]

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/20 to-background">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest">Get In Touch</p>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
            Let's <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Connect</span>
          </h1>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Have a project in mind? We'd love to hear about it. Get in touch and let's build something amazing together.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          {/* Left - Contact Info */}
          <ScrollReveal direction="left">
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-foreground mb-4">
                  Contact Information
                </h2>
                <p className="text-foreground/70 leading-relaxed mb-6">
                  Prefer a direct line? Reach out through any of these channels and we'll get back to you within 24 hours.
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-3">
                {[
                  { icon: Mail, label: 'Email', value: 'hello@kkinfotech.com', action: () => window.location.href = 'mailto:hello@kkinfotech.com' },
                  { icon: MessageCircle, label: 'WhatsApp', value: '+1 (234) 567-8900', action: () => window.open('https://wa.me/+1234567890', '_blank') },
                  { icon: Calendar, label: 'Schedule a Call', value: 'Book directly on Calendly', action: () => window.open('https://calendly.com', '_blank') },
                  { icon: MapPin, label: 'Location', value: 'Available Worldwide', action: undefined },
                ].map((item) => {
                  const Icon = item.icon
                  return (
                    <div key={item.label} className={`group ${item.action ? 'cursor-pointer' : ''}`} onClick={item.action}>
                      <div className="flex items-start gap-3 p-3 rounded-xl hover:bg-secondary/50 transition-all">
                        <div className="w-9 h-9 bg-primary/15 border border-primary/30 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-primary/25 group-hover:scale-105 transition-all">
                          <Icon className="w-4 h-4 text-primary" />
                        </div>
                        <div className="flex-1">
                          <p className="font-semibold text-foreground text-xs uppercase tracking-widest">{item.label}</p>
                          <p className="text-foreground/70 text-sm group-hover:text-foreground transition-colors">{item.value}</p>
                        </div>
                        {item.action && (
                          <span className="text-primary text-sm group-hover:translate-x-1 transition-transform mt-1">→</span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Quick Response */}
              <div className="p-4 bg-primary/10 border border-primary/20 rounded-xl">
                <div className="flex items-center gap-2 mb-1">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-glow-pulse" />
                  <span className="text-sm font-semibold text-foreground">Currently Available</span>
                </div>
                <p className="text-sm text-foreground/70">Response within 24h • Mon-Fri, 9 AM - 6 PM UTC</p>
              </div>
            </div>
          </ScrollReveal>

          {/* Right - Contact Form */}
          <ScrollReveal direction="right">
            <div className="p-8 bg-gradient-to-br from-background to-secondary/30 border border-border/50 rounded-2xl">
              <h3 className="text-xl font-bold text-foreground mb-6">Send us a Message</h3>

              {submitted ? (
                <div className="flex flex-col items-center justify-center py-10 text-center">
                  <div className="w-14 h-14 bg-primary/15 rounded-full flex items-center justify-center mb-3">
                    <svg className="w-7 h-7 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <h4 className="text-lg font-bold text-foreground mb-1">Message Sent!</h4>
                  <p className="text-foreground/70 text-sm">Thank you for reaching out. We'll be in touch soon.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Floating label inputs */}
                  {[
                    { name: 'name', type: 'text', label: 'Your Name' },
                    { name: 'email', type: 'email', label: 'Email Address' },
                    { name: 'subject', type: 'text', label: 'Subject' },
                  ].map((field) => (
                    <div key={field.name} className="relative group">
                      <input
                        type={field.type}
                        name={field.name}
                        value={formData[field.name as keyof typeof formData]}
                        onChange={handleChange}
                        required
                        placeholder=" "
                        className="peer w-full px-4 py-3 pt-5 bg-background border border-border/50 rounded-xl text-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
                      />
                      <label className="absolute left-4 top-2 text-xs text-foreground/50 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary pointer-events-none">
                        {field.label}
                      </label>
                    </div>
                  ))}

                  <div className="relative group">
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder=" "
                      rows={4}
                      className="peer w-full px-4 py-3 pt-5 bg-background border border-border/50 rounded-xl text-foreground text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all resize-none"
                    />
                    <label className="absolute left-4 top-2 text-xs text-foreground/50 transition-all peer-placeholder-shown:top-3.5 peer-placeholder-shown:text-sm peer-focus:top-2 peer-focus:text-xs peer-focus:text-primary pointer-events-none">
                      Tell us about your project
                    </label>
                  </div>

                  <Button
                    type="submit"
                    size="lg"
                    className="w-full bg-primary text-white hover:bg-primary/90 transition-all gap-2 group"
                  >
                    <Send className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    Send Message
                  </Button>
                </form>
              )}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/20">
        <div className="max-w-3xl mx-auto">
          <ScrollReveal>
            <div className="text-center mb-8 space-y-2">
              <p className="text-primary font-semibold text-sm uppercase tracking-widest">FAQ</p>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Frequently Asked <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Questions</span>
              </h2>
            </div>
          </ScrollReveal>

          <div className="space-y-3">
            {faqs.map((item, i) => (
              <ScrollReveal key={i} delay={i * 60}>
                <div className="bg-gradient-to-br from-background to-secondary/40 border border-border/50 rounded-xl overflow-hidden hover:border-primary/30 transition-all">
                  <button
                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                    className="w-full flex items-center justify-between p-5 text-left"
                  >
                    <h3 className="text-sm font-bold text-foreground pr-4">{item.q}</h3>
                    <ChevronDown className={`w-4 h-4 text-foreground/50 flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`} />
                  </button>
                  <div className={`overflow-hidden transition-all duration-300 ${openFaq === i ? 'max-h-40 pb-5' : 'max-h-0'}`}>
                    <p className="px-5 text-foreground/70 text-sm leading-relaxed">{item.a}</p>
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
