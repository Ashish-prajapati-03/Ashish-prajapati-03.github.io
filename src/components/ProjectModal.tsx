import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Github, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { Project } from '@/types'
import { ProjectVisual } from './ProjectVisual'
import { Tag } from './ui/Tag'

interface ProjectModalProps {
  project: Project | null
  onClose: () => void
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const reduce = useReducedMotion()
  const closeRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!project) return
    const previouslyFocused = document.activeElement as HTMLElement | null
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    const frame = window.requestAnimationFrame(() => closeRef.current?.focus())
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
      window.cancelAnimationFrame(frame)
      previouslyFocused?.focus()
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-end justify-center bg-[#050608]/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: reduce ? 0 : 0.25 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-dialog-title"
            className="max-h-[92dvh] w-full max-w-3xl overflow-y-auto rounded-t-panel border border-line bg-surface sm:rounded-panel"
            initial={reduce ? false : { y: 32, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={reduce ? undefined : { y: 20, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="relative aspect-[16/8] w-full overflow-hidden bg-raised">
              <ProjectVisual motif={project.motif} title={project.title} />
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-panel border border-line bg-surface/90 text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <X size={17} strokeWidth={1.7} />
              </button>
            </div>

            <div className="p-6 sm:p-9">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-accent">
                {project.category} / {project.year}
              </p>
              <h2 id="project-dialog-title" className="mt-3 text-3xl font-medium tracking-[-0.045em] sm:text-4xl">
                {project.title}
              </h2>
              <p className="mt-5 max-w-[68ch] text-[15px] leading-relaxed text-muted">{project.description}</p>

              <div className="mt-8 grid gap-8 sm:grid-cols-[1.2fr_0.8fr]">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">What it does</h3>
                  <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                    {project.features.map((feature) => (
                      <li key={feature} className="flex gap-2 text-sm text-ink/85">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.16em] text-faint">Built with</h3>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <Tag key={tech}>{tech}</Tag>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-3 border-t border-line pt-6">
                {project.demo && (
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-panel bg-accent px-4 py-2.5 text-sm font-medium text-white transition hover:brightness-110 dark:text-[#08090c]"
                  >
                    {project.linkLabel ?? 'Live demo'}
                    <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
                  </a>
                )}
                {project.github ? (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-panel border border-line px-4 py-2.5 text-sm text-ink transition hover:border-accent hover:text-accent"
                  >
                    <Github size={15} strokeWidth={1.7} aria-hidden="true" />
                    View repository
                  </a>
                ) : (
                  <span className="font-mono text-[11px] text-faint">
                    Repository link will be added when available.
                  </span>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
