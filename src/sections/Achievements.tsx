import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { achievements } from '@/data/achievements'

export function Achievements() {
  return (
    <section id="achievements" className="section-pad border-t border-line" aria-labelledby="achievements-title">
      <div className="shell">
        <SectionHeading
          id="achievements-title"
          title="Milestones & highlights"
          lead="Internships, awards, certifications, and community participation — with certificate links where available."
        />

        <ol className="mt-14 grid gap-x-12 md:grid-cols-2">
          {achievements.map((item, index) => (
            <Reveal as="li" key={item.id} delay={(index % 2) * 0.06} className="border-t border-line py-7">
              <div className="flex items-start gap-5">
                <span className="mt-1 font-mono text-[11px] text-faint">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <h3 className="text-base font-medium tracking-[-0.02em] sm:text-lg">{item.title}</h3>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-accent">
                      {item.kind}
                    </span>
                  </div>
                  <p className="mt-2 max-w-[52ch] text-sm leading-relaxed text-muted">{item.detail}</p>
                  <p className="mt-3 font-mono text-[10px] text-faint">{item.year}</p>
                  {item.certificateUrl && (
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="link-underline mt-3 text-[11px]"
                    >
                      View certificate
                      <ArrowUpRight size={12} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
