import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '@/types'
import { ProjectVisual } from './ProjectVisual'
import { Tag } from './ui/Tag'

interface ProjectCardProps {
  project: Project
  index: number
  onOpen: (project: Project) => void
}

export function ProjectCard({ project, index, onOpen }: ProjectCardProps) {
  const reduce = useReducedMotion()

  return (
    <motion.article
      layout
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.55, delay: Math.min(index, 4) * 0.05, ease: [0.16, 1, 0.3, 1] }}
      className="group rounded-panel border border-line bg-surface transition-colors duration-500 hover:border-accent/45"
    >
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="block w-full overflow-hidden rounded-t-panel text-left"
        aria-label={`Open details for ${project.title}`}
      >
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-raised">
          <div className="absolute inset-0 transition-transform duration-700 ease-smooth group-hover:scale-[1.035]">
            <ProjectVisual motif={project.motif} title={project.title} />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-canvas/35 to-transparent" aria-hidden="true" />
          <span className="absolute bottom-4 left-4 font-mono text-[10px] uppercase tracking-[0.16em] text-muted">
            {project.category}
          </span>
          <span className="absolute right-4 top-4 font-mono text-[10px] text-faint">{project.year}</span>
        </div>
      </button>

      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-lg font-medium tracking-[-0.03em] sm:text-xl">{project.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">{project.summary}</p>
          </div>
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="mt-1 shrink-0 text-muted transition-colors duration-300 hover:text-accent"
            aria-label={`Read more about ${project.title}`}
          >
            <ArrowUpRight size={18} strokeWidth={1.6} />
          </button>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 4).map((tech) => (
            <Tag key={tech}>{tech}</Tag>
          ))}
          {project.stack.length > 4 && (
            <span className="self-center font-mono text-[10px] text-faint">
              +{project.stack.length - 4}
            </span>
          )}
        </div>

        <div className="mt-6 flex items-center justify-between border-t border-line pt-4">
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer noopener"
              className="link-underline text-[13px]"
            >
              {project.linkLabel ?? 'Live demo'}
              <ArrowUpRight size={14} strokeWidth={1.6} aria-hidden="true" />
            </a>
          ) : (
            <span className="font-mono text-[11px] text-faint">Demo on request</span>
          )}
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="text-muted transition-colors hover:text-accent"
              aria-label={`${project.title} repository`}
            >
              <Github size={17} strokeWidth={1.6} />
            </a>
          ) : (
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-faint">
              <Github size={13} strokeWidth={1.5} aria-hidden="true" />
              Repo TBD
            </span>
          )}
        </div>
      </div>
    </motion.article>
  )
}
