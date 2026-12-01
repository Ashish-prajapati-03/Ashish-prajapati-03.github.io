import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { Tag } from '@/components/ui/Tag'
import { experience } from '@/data/experience'

const statusLabel = {
  verified: 'Completed internship',
  completed: 'Internship',
  program: 'Program listed',
} as const

export function Experience() {
  return (
    <section id="experience" className="section-pad border-t border-line" aria-labelledby="experience-title">
      <div className="shell">
        <SectionHeading
          id="experience-title"
          title="Where I've worked"
          lead="Practical experience across applied AI, Laravel development, and the fundamentals of frontend engineering."
        />

        <div className="mt-14 border-t border-line">
          {experience.map((item, index) => (
            <Reveal key={item.id} delay={index * 0.06}>
              <article className="grid gap-6 border-b border-line py-9 lg:grid-cols-[80px_minmax(220px,0.8fr)_1.4fr] lg:gap-10 lg:py-11">
                <p className="font-mono text-[11px] text-faint">0{index + 1}</p>
                <div>
                  <h3 className="text-xl font-medium tracking-[-0.03em] sm:text-2xl">{item.company}</h3>
                  <p className="mt-2 text-sm text-ink/90">{item.role}</p>
                  <p className="mt-3 font-mono text-[11px] text-faint">{item.period}</p>
                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <Tag tone={item.status === 'program' ? 'neutral' : 'accent'}>{statusLabel[item.status]}</Tag>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-faint">
                      {item.mode}
                    </span>
                  </div>
                </div>
                <div>
                  <p className="max-w-[62ch] text-[15px] leading-relaxed text-muted">{item.description}</p>
                  <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5 text-sm text-ink/85">
                        <ArrowUpRight size={14} strokeWidth={1.6} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
                        {point}
                      </li>
                    ))}
                  </ul>
                  {item.status === 'program' && (
                    <p className="mt-5 text-xs leading-relaxed text-faint">
                      Listed for transparency. Completion has not been verified, so it is not presented as a
                      completed internship.
                    </p>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
