import type { ReactNode } from 'react'

interface SectionHeadingProps {
  title: ReactNode
  label?: string
  lead?: string
  id?: string
  align?: 'left' | 'center'
}

export function SectionHeading({ title, label, lead, id, align = 'left' }: SectionHeadingProps) {
  return (
    <div className={align === 'center' ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {label && <p className="eyebrow mb-5">{label}</p>}
      <h2 id={id} className="text-section font-medium">
        {title}
      </h2>
      {lead && <p className="mt-5 max-w-[62ch] text-[15px] leading-relaxed text-muted sm:text-base">{lead}</p>}
    </div>
  )
}
