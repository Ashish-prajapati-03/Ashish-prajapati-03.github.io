import { gsap } from 'gsap'
import { ArrowDown, ArrowUpRight, Download, Github, Linkedin } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { site } from '@/data/site'

const roles = site.roles

export function Hero() {
  const root = useRef<HTMLElement>(null)

  useEffect(() => {
    if (!root.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap
        .timeline({ defaults: { ease: 'power3.out', duration: 0.85 } })
        .from('.hero-line', { yPercent: 108, opacity: 0, stagger: 0.1, duration: 1 })
        .from('.hero-fade', { y: 18, opacity: 0, stagger: 0.08 }, '-=0.5')
        .from('.hero-visual', { opacity: 0, scale: 0.94, duration: 1.1 }, '-=1.1')
        .from('.hero-meta', { opacity: 0, y: 12, stagger: 0.08 }, '-=0.6')
    }, root)
    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={root}
      className="relative flex min-h-[100dvh] items-center overflow-hidden pt-24 sm:pt-24 lg:pt-20"
      aria-labelledby="hero-title"
    >
      <div className="technical-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-1/4 h-[520px] w-[520px] rounded-full bg-accent/[0.045] blur-3xl"
        aria-hidden="true"
      />

      <div className="shell relative grid w-full items-center gap-12 pb-14 pt-6 lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-16">
        <div>
          <p className="hero-fade eyebrow mb-7 flex items-center gap-3">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            {site.location} / Available for meaningful work
          </p>

          <h1 id="hero-title" className="text-display font-medium">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">Hello, I&apos;m</span>
            </span>
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">Ashish Prajapati.</span>
            </span>
          </h1>

          <p className="hero-fade mt-7 text-xl font-medium tracking-[-0.025em] text-ink sm:text-2xl">
            {site.tagline}
          </p>
          <p className="hero-fade mt-4 max-w-[56ch] text-[15px] leading-relaxed text-muted sm:text-base">
            {site.intro}
          </p>

          <ul className="hero-fade mt-7 flex flex-wrap gap-x-5 gap-y-2" aria-label="Professional roles">
            {roles.map((role) => (
              <li key={role} className="font-mono text-[11px] uppercase tracking-[0.1em] text-faint">
                {role}
              </li>
            ))}
          </ul>

          <div className="hero-fade mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex min-h-[48px] items-center gap-2 rounded-panel bg-accent px-5 py-3 text-sm font-medium text-white transition duration-300 hover:brightness-110 active:scale-[0.98] dark:text-[#08090c]"
            >
              Explore My Work
              <ArrowUpRight size={16} strokeWidth={1.75} aria-hidden="true" />
            </a>
            <a
              href={site.resumeUrl}
              download
              className="inline-flex min-h-[48px] items-center gap-2 rounded-panel border border-line bg-surface px-5 py-3 text-sm text-ink transition duration-300 hover:border-accent hover:text-accent active:scale-[0.98]"
            >
              <Download size={16} strokeWidth={1.75} aria-hidden="true" />
              Download Resume
            </a>
            <a href="#contact" className="link-underline px-2 py-3 text-sm">
              Let&apos;s Connect
            </a>
          </div>

          <div className="hero-meta mt-9 flex items-center gap-5 border-t border-line pt-5">
            <a
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub profile"
              className="text-muted transition-colors hover:text-accent"
            >
              <Github size={19} strokeWidth={1.6} />
            </a>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn profile"
              className="text-muted transition-colors hover:text-accent"
            >
              <Linkedin size={19} strokeWidth={1.6} />
            </a>
            <span className="font-mono text-[11px] text-faint">@{site.github.split('/').pop()}</span>
          </div>
        </div>

        <div className="hero-visual relative mx-auto w-full max-w-[520px]">
          <div className="relative aspect-square w-full">
            <div className="absolute inset-0 rounded-panel border border-line bg-surface/70" aria-hidden="true" />
            <div className="technical-grid absolute inset-0 opacity-70" aria-hidden="true" />

            <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
              <div className="absolute h-[78%] w-[78%] rounded-full border border-line" />
              <div className="absolute h-[58%] w-[58%] rounded-full border border-line" />
              <div className="absolute h-[78%] w-[78%] animate-ring-spin rounded-full border border-transparent border-t-accent/60" />
              <div className="absolute h-[58%] w-[58%] animate-ring-spin rounded-full border border-transparent border-b-accent/35 [animation-duration:18s] [animation-direction:reverse]" />
              <span className="text-[clamp(6rem,15vw,10rem)] font-semibold leading-none tracking-[-0.11em] text-ink">
                AP
              </span>
            </div>

            <div className="absolute left-5 top-5 font-mono text-[10px] tracking-[0.14em] text-faint">
              ashish.prajapati
            </div>
            <div className="absolute bottom-5 right-5 font-mono text-[10px] tracking-[0.14em] text-faint">
              {site.location}
            </div>
            <div className="absolute bottom-5 left-5 h-px w-16 bg-accent" aria-hidden="true" />
          </div>
        </div>
      </div>

      <a
        href="#about"
        className="hero-meta absolute bottom-6 left-1/2 hidden -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-faint transition-colors hover:text-accent lg:flex"
      >
        <ArrowDown size={13} strokeWidth={1.5} aria-hidden="true" />
        Scroll
      </a>
    </section>
  )
}
