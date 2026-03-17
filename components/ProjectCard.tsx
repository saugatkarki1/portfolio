'use client'

import { ArrowUpRight } from 'lucide-react'

interface ProjectCardProps {
  title: string
  description: string
  outcomes: string[]
  techStack: string[]
  category: string
  status?: 'completed' | 'upcoming'
  featured?: boolean
}

export default function ProjectCard({ 
  title, 
  description, 
  outcomes, 
  techStack,
  category,
  status = 'completed',
  featured = false 
}: ProjectCardProps) {
  return (
    <div className={`group rounded-2xl border transition-all duration-300 hover:-translate-y-2 hover:shadow-xl ${
      featured 
        ? 'p-8 bg-gradient-to-br from-primary/10 via-accent/5 to-background border-primary/20 hover:border-primary/40 col-span-1 md:col-span-2' 
        : 'p-6 bg-gradient-to-br from-background to-secondary/40 border-border/50 hover:border-primary/40 hover:from-background hover:to-primary/8'
    }`}>
      {/* Header with badges */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="px-2.5 py-0.5 bg-primary/15 border border-primary/30 text-primary text-xs font-medium rounded-full">
            {category}
          </span>
          {status === 'upcoming' && (
            <span className="px-2.5 py-0.5 bg-amber-500/15 border border-amber-500/30 text-amber-600 text-xs font-medium rounded-full flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-glow-pulse" />
              Upcoming
            </span>
          )}
        </div>
        <ArrowUpRight className="w-5 h-5 text-foreground/30 group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
      </div>

      <h3 className={`font-bold text-foreground mb-3 group-hover:text-primary transition-colors ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
        {title}
      </h3>
      
      <p className={`text-foreground/70 leading-relaxed mb-6 ${featured ? 'text-base' : 'text-sm'}`}>
        {description}
      </p>

      {/* Outcomes */}
      <div className="mb-6">
        <h4 className="font-semibold text-foreground/90 text-xs uppercase tracking-widest mb-2">
          Key Outcomes
        </h4>
        <ul className="space-y-1.5">
          {outcomes.map((outcome) => (
            <li key={outcome} className="flex items-start gap-2 text-sm text-foreground/70">
              <span className="w-1.5 h-1.5 bg-primary rounded-full mt-1.5 flex-shrink-0" />
              <span>{outcome}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech Stack */}
      <div>
        <h4 className="font-semibold text-foreground/90 text-xs uppercase tracking-widest mb-2">
          Tech Stack
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {techStack.map((tech) => (
            <span 
              key={tech}
              className="px-2.5 py-0.5 bg-primary/10 border border-primary/20 text-primary text-xs font-medium rounded-full group-hover:bg-primary/20 group-hover:border-primary/40 transition-all"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
