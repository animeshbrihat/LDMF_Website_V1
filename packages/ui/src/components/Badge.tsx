import React from 'react'
import { cn } from '../lib/utils'

type BadgeVariant = 'crimson' | 'gold' | 'cream' | 'ink'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant
}

const variantClasses: Record<BadgeVariant, string> = {
  crimson: 'bg-crimson-50 text-crimson border border-crimson-200',
  gold: 'bg-gold-50 text-gold-700 border border-gold-200',
  cream: 'bg-cream text-ink-600 border border-cream-300',
  ink: 'bg-ink-100 text-ink-700 border border-ink-200',
}

export function Badge({ variant = 'crimson', className, children, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  )
}
