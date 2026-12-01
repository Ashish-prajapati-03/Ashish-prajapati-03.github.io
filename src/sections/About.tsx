import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Tag } from '@/components/ui/Tag'
import { journey } from '@/data/journey'
import { site } from '@/data/site'

gsap.registerPlugin(ScrollTrigger)

const interests = [
  'Software Engineering',
  'Artificial Intelligence',
  'Machine Learning',
  'Data Science',
  'Open-source Development',
  'Cloud Computing',
]

export function About() {
  const timelineRef = useRef<HTMLDivElement>(null)
  const [activeStep, setActiveStep] = useState(journey[0].id)

  useEffect(() => {
    if (!timelineRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.journey-line-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 72%',
            end: 'bottom 68%',
            scrub: 0.6,
          },
        },
      )
      gsap.from('.journey-item', {
        opacity: 0,
        x: 24,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: timelineRef.current, start: 'top 76%', once: true },
      })
    }, timelineRef)
    return () => ctx.revert()
  }, [])

  return (
    <section id="about" className="section-pad border-t border-line" aria-labelledby="about-title">
      <div className="shell grid gap-14 lg:grid-cols-[0.92fr_1.08fr] lg:gap-20">
        <div>
          <h2 id="about-title" className="text-section font-medium">
            A Little About Me
          </h2>
          <p className="mt-8 text-[17px] leading-[1.75] text-ink sm:text-lg">
            I&apos;m Ashish Prajapati, a developer who loves exploring the intersection of software
            engineering and emerging technologies.
          </p>
          <p className="mt-5 text-[15px] leading-[1.8] text-muted">
            My journey started with web development and gradually expanded into backend engineering,
            AI/ML, data science, cloud infrastructure, and distributed computing. I enjoy learning by
            building. Whether it&apos;s developing a CRM platform, deploying machine learning models,
            experimenting with large language models, or creating interactive websites, I believe
            every project is an opportunity to improve.
          </p>

          <div className="mt-8 flex flex-wrap gap-2">
            {interests.map((interest) => (
              <Tag key={interest}>{interest}</Tag>
            ))}
          </div>

          <div className="mt-10 border-l-2 border-accent pl-5">
            <p className="text-[15px] italic leading-relaxed text-ink">{site.philosophy}</p>
          </div>
        </div>

        <div ref={timelineRef} className="relative pl-8 sm:pl-10">
          <div className="absolute bottom-2 left-0 top-2 w-px bg-line" aria-hidden="true" />
          <div className="journey-line-fill absolute bottom-2 left-0 top-2 w-px origin-top bg-accent" aria-hidden="true" />

          <ol className="space-y-2">
            {journey.map((step) => {
              const isActive = step.id === activeStep
              return (
                <li key={step.id} className="journey-item relative">
                  <button
                    type="button"
                    onClick={() => setActiveStep(step.id)}
                    aria-expanded={isActive}
                    className="group flex w-full items-baseline gap-4 py-4 text-left"
                  >
                    <span
                      className={`absolute -left-[35px] top-7 h-[7px] w-[7px] rounded-full border transition-colors duration-300 sm:-left-[43px] ${
                        isActive ? 'border-accent bg-accent' : 'border-line bg-canvas group-hover:border-accent'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`pl-6 font-mono text-[10px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                        isActive ? 'text-accent' : 'text-faint'
                      }`}
                    >
                      {step.phase}
                    </span>
                    <span
                      className={`text-[15px] transition-colors duration-300 sm:text-base ${
                        isActive ? 'text-ink' : 'text-muted group-hover:text-ink'
                      }`}
                    >
                      {step.title}
                    </span>
                    <ArrowUpRight
                      size={14}
                      strokeWidth={1.6}
                      className={`ml-auto shrink-0 transition-all duration-300 ${
                        isActive ? 'rotate-45 text-accent' : 'text-faint'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isActive && (
                    <p className="pb-6 pl-6 text-sm leading-relaxed text-muted">{step.body}</p>
                  )}
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
