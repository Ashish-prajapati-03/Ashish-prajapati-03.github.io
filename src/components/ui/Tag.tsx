import type { ReactNode } from 'react'

interface TagProps {
  children: ReactNode
  tone?: 'neutral' | 'accent'
  className?: string
}

export function Tag({ children, tone = 'neutral', className = '' }: TagProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-3 py-1 font-mono text-[11px] leading-4 tracking-tight transition-colors duration-300 ${
        tone === 'accent'
          ? 'border-accent/35 bg-accent/10 text-accent'
          : 'border-line bg-raised/60 text-muted'
      } ${className}`}
    >
      {children}
    </span>
  )
}
