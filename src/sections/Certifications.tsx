import { ArrowUpRight, Award, ImageOff } from 'lucide-react'
import { Reveal } from '@/components/ui/Reveal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { certifications } from '@/data/certifications'

export function Certifications() {
  return (
    <section id="certifications" className="section-pad border-t border-line bg-raised/35" aria-labelledby="certifications-title">
      <div className="shell">
        <SectionHeading
          id="certifications-title"
          title="Certifications & learning"
          lead="Selected certificates, internships, and competition results. Open any certificate to view the original file or verification page."
        />

        <div className="mt-14 grid gap-5 md:grid-cols-2">
          {certifications.map((cert, index) => (
            <Reveal
              key={cert.id}
              delay={index * 0.07}
              className={`rounded-panel border border-line bg-surface ${index === 0 ? 'md:col-span-2' : ''}`}
            >
              <div className={`grid gap-6 p-6 sm:p-8 ${index === 0 ? 'md:grid-cols-[1.25fr_0.75fr]' : ''}`}>
                <div>
                  <Award size={20} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
                  <h3 className="mt-5 text-xl font-medium tracking-[-0.035em] sm:text-2xl">{cert.name}</h3>
                  <p className="mt-2 text-sm text-muted">{cert.issuer}</p>
                  <p className="mt-5 font-mono text-[11px] uppercase tracking-[0.12em] text-faint">
                    {cert.date ?? 'Date not supplied'}
                  </p>
                  {cert.note && (
                    <p className="mt-2 max-w-[44ch] font-mono text-[10px] leading-relaxed text-faint">
                      {cert.note}
                    </p>
                  )}
                  {cert.credentialUrl ? (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="link-underline mt-6 text-sm"
                    >
                      View certificate
                      <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
                    </a>
                  ) : (
                    <p className="mt-6 inline-flex items-center gap-2 font-mono text-[11px] text-faint">
                      <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                      Certificate link pending
                    </p>
                  )}
                </div>

                <div className="flex min-h-[150px] items-center justify-center rounded-panel border border-dashed border-line bg-canvas/60 p-5 text-center">
                  {cert.imageUrl ? (
                    <a
                      href={cert.credentialUrl ?? cert.imageUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="block w-full cursor-zoom-in"
                      aria-label={`Open ${cert.name} certificate`}
                    >
                      <img
                        src={cert.imageUrl}
                        alt={`${cert.name} certificate`}
                        decoding="async"
                        className="h-52 w-full object-contain transition-transform duration-500 hover:scale-[1.02]"
                      />
                    </a>
                  ) : (
                    <div>
                      <ImageOff size={18} strokeWidth={1.4} className="mx-auto text-faint" aria-hidden="true" />
                      <p className="mt-3 max-w-[26ch] font-mono text-[10px] leading-relaxed text-faint">
                        {cert.note ?? 'Certificate image pending'}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
