'use client'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Github, Linkedin, Twitter } from 'lucide-react'
import ScrollReveal from '@/components/ScrollReveal'

export default function Founders() {
  const founders = [
    {
      name: 'Saugat Karki',
      initials: 'SK',
      role: 'Co-Founder & CTO',
      expertise: 'Full-Stack Architecture • System Design • DevOps',
      bio: 'Experienced engineer focused on building scalable, maintainable systems. Passionate about clean code and developer experience.',
    },
    {
      name: 'Shrijal Kafle',
      initials: 'SK',
      role: 'Co-Founder & CEO',
      expertise: 'Product Strategy • Business Development • Client Success',
      bio: 'Driven by the mission to transform how businesses operate. Dedicated to understanding client needs and delivering lasting value.',
    },
  ]

  return (
    <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/20">
      <div className="max-w-7xl mx-auto">
        <ScrollReveal>
          <div className="text-center mb-10 space-y-3">
            <p className="text-primary font-semibold text-sm uppercase tracking-widest">
              Leadership
            </p>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-3 text-balance">
              Meet Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Co-Founders</span>
            </h2>
            <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
              Passionate about delivering premium software solutions and building long-term partnerships with visionary teams.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {founders.map((founder, i) => (
            <ScrollReveal key={i} delay={i * 150} direction="up">
              <div className="group flex flex-col p-7 bg-gradient-to-br from-background to-secondary/30 border border-border rounded-2xl hover:shadow-xl hover:border-primary/30 hover:from-background hover:to-primary/5 transition-all duration-300 hover:-translate-y-2 h-full">
                {/* Avatar */}
                <Avatar className="w-20 h-20 mb-5 mx-auto border-4 border-primary/20 group-hover:border-primary/40 transition-all group-hover:shadow-lg group-hover:scale-105">
                  <AvatarFallback className="bg-gradient-to-br from-primary to-accent text-white text-xl font-semibold">
                    {founder.initials}
                  </AvatarFallback>
                </Avatar>

                {/* Content */}
                <h3 className="text-xl font-bold text-foreground text-center mb-1">
                  {founder.name}
                </h3>
                <p className="text-primary font-semibold text-center text-sm mb-3">
                  {founder.role}
                </p>
                
                {/* Expertise */}
                <p className="text-xs font-medium text-foreground/50 uppercase tracking-widest text-center mb-3 leading-relaxed">
                  {founder.expertise}
                </p>

                {/* Bio */}
                <p className="text-foreground/70 text-center text-sm leading-relaxed mb-5 flex-grow">
                  {founder.bio}
                </p>

                {/* Social Links */}
                <div className="flex gap-3 justify-center">
                  <button className="w-8 h-8 rounded-lg bg-secondary hover:bg-primary/20 hover:text-primary transition-all flex items-center justify-center text-foreground/60 hover:text-foreground hover:scale-110">
                    <Github className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 rounded-lg bg-secondary hover:bg-primary/20 hover:text-primary transition-all flex items-center justify-center text-foreground/60 hover:text-foreground hover:scale-110">
                    <Linkedin className="w-4 h-4" />
                  </button>
                  <button className="w-8 h-8 rounded-lg bg-secondary hover:bg-primary/20 hover:text-primary transition-all flex items-center justify-center text-foreground/60 hover:text-foreground hover:scale-110">
                    <Twitter className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
