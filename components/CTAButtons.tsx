'use client'

import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

interface CTAButtonsProps {
  primaryLabel: string
  primaryHref: string
  secondaryLabel?: string
  secondaryHref?: string
  secondaryType?: 'navigate' | 'external'
}

export default function CTAButtons({
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  secondaryType = 'navigate',
}: CTAButtonsProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-4 justify-center">
      <Button
        size="lg"
        className="gap-2 bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all"
        onClick={() => window.open(primaryHref, '_blank')}
      >
        {primaryLabel}
        <ArrowRight className="w-4 h-4" />
      </Button>
      {secondaryLabel && secondaryHref && (
        <Button
          size="lg"
          variant="outline"
          onClick={() => {
            if (secondaryType === 'external') {
              window.open(secondaryHref, '_blank')
            } else {
              window.location.href = secondaryHref
            }
          }}
        >
          {secondaryLabel}
        </Button>
      )}
    </div>
  )
}
