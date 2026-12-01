import { GraduationCap } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { education } from '@/data/site'

export function Education() {
  return (
    <section id="education" className="section-pad border-t border-line" aria-labelledby="education-title">
      <div className="shell grid gap-10 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <SectionHeading
          id="education-title"
          title="Education"
          lead="The academic foundation behind the engineering work."
        />
        <Reveal>
          <article className="relative border-l border-line pl-8 sm:pl-10">
            <span className="absolute -left-[5px] top-2 h-[9px] w-[9px] rounded-full border border-accent bg-canvas" aria-hidden="true" />
            <GraduationCap size={22} strokeWidth={1.4} className="text-accent" aria-hidden="true" />
            <h3 className="mt-5 text-2xl font-medium tracking-[-0.035em] sm:text-3xl">{education.degree}</h3>
            <p className="mt-3 text-[15px] text-muted">{education.institution}</p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
              {education.status}
            </p>
            <p className="mt-6 max-w-[52ch] text-sm leading-relaxed text-faint">{education.note}</p>
          </article>
        </Reveal>
      </div>
    </section>
  )
}
