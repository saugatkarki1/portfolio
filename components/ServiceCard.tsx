'use client'

import { Code2, Zap, Cog, Palette, Wrench, Sparkles, LucideIcon } from 'lucide-react'

const iconMap: Record<string, LucideIcon> = {
  Code2,
  Zap,
  Cog,
  Palette,
  Wrench,
  Sparkles,
}

const colorMap: Record<string, { gradient: string; bg: string; border: string }> = {
  Code2: { gradient: 'from-blue-500 to-blue-700', bg: 'bg-blue-500/10', border: 'border-blue-500/30' },
  Zap: { gradient: 'from-amber-500 to-orange-600', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
  Cog: { gradient: 'from-violet-500 to-purple-700', bg: 'bg-violet-500/10', border: 'border-violet-500/30' },
  Palette: { gradient: 'from-pink-500 to-rose-600', bg: 'bg-pink-500/10', border: 'border-pink-500/30' },
  Wrench: { gradient: 'from-emerald-500 to-teal-700', bg: 'bg-emerald-500/10', border: 'border-emerald-500/30' },
  Sparkles: { gradient: 'from-indigo-500 to-cyan-500', bg: 'bg-indigo-500/10', border: 'border-indigo-500/30' },
}

interface ServiceCardProps {
  icon: string
  title: string
  description: string
  features: string[]
}

export default function ServiceCard({ icon, title, description, features }: ServiceCardProps) {
  const Icon = iconMap[icon] ?? Code2
  const colors = colorMap[icon] ?? colorMap.Code2

  return (
    <div className="perspective-1000 h-[320px]">
      <div className="relative w-full h-full transition-transform duration-700 preserve-3d group-hover:rotate-y-180 group">
        {/* Front */}
        <div className="absolute inset-0 backface-hidden">
          <div className={`h-full p-7 bg-gradient-to-br from-background to-secondary/40 border ${colors.border} rounded-2xl hover:shadow-xl transition-all duration-300 flex flex-col`}>
            <div className={`w-12 h-12 bg-gradient-to-br ${colors.gradient} rounded-xl flex items-center justify-center mb-4 shadow-lg`}>
              <Icon className="w-6 h-6 text-white" />
            </div>
            
            <h3 className="font-bold text-xl text-foreground mb-2">
              {title}
            </h3>
            
            <p className="text-foreground/65 leading-relaxed text-sm flex-grow">
              {description}
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs font-medium text-primary">
              <span>Hover to explore</span>
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </div>
          </div>
        </div>

        {/* Back */}
        <div className="absolute inset-0 backface-hidden rotate-y-180">
          <div className={`h-full p-7 bg-gradient-to-br ${colors.bg} border ${colors.border} rounded-2xl shadow-xl flex flex-col`}>
            <div className="flex items-center gap-3 mb-4">
              <div className={`w-9 h-9 bg-gradient-to-br ${colors.gradient} rounded-lg flex items-center justify-center`}>
                <Icon className="w-4.5 h-4.5 text-white" />
              </div>
              <h3 className="font-bold text-lg text-foreground">{title}</h3>
            </div>
            
            <p className="text-xs font-semibold text-foreground/50 uppercase tracking-widest mb-3">What's Included</p>
            
            <ul className="space-y-2.5 flex-grow">
              {features.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 bg-gradient-to-r ${colors.gradient}`} />
                  <span className="text-foreground/70 text-sm">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
