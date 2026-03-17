'use client'

import { useEffect, useState } from 'react'

export default function PageLoader() {
  const [phase, setPhase] = useState<'loading' | 'exiting' | 'done'>('loading')

  useEffect(() => {
    const loadTimer = setTimeout(() => setPhase('exiting'), 1200)
    const exitTimer = setTimeout(() => setPhase('done'), 1800)
    return () => {
      clearTimeout(loadTimer)
      clearTimeout(exitTimer)
    }
  }, [])

  if (phase === 'done') return null

  return (
    <div
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-br from-background via-background to-secondary/30 ${
        phase === 'exiting' ? 'animate-loader-slide-up' : ''
      }`}
    >
      {/* Logo mark */}
      <div className="animate-logo-pulse mb-8">
        <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-2xl flex items-center justify-center shadow-2xl">
          <span className="text-white font-bold text-xl tracking-tight">K&K</span>
        </div>
      </div>

      {/* Company name */}
      <p className="text-foreground/60 text-sm font-medium tracking-widest uppercase mb-8">
        K&K Infotech
      </p>

      {/* Progress bar */}
      <div className="w-48 h-1 bg-border/50 rounded-full overflow-hidden">
        <div className="h-full bg-gradient-to-r from-primary to-accent rounded-full animate-loader-progress" />
      </div>
    </div>
  )
}
