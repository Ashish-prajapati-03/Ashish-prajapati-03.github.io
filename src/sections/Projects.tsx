import { AnimatePresence, LayoutGroup, motion } from 'framer-motion'
import { useCallback, useMemo, useState } from 'react'
import { ProjectCard } from '@/components/ProjectCard'
import { ProjectModal } from '@/components/ProjectModal'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { projectCategories, projects } from '@/data/projects'
import type { Project } from '@/types'

export function Projects() {
  const [filter, setFilter] = useState<string>('All')
  const [selected, setSelected] = useState<Project | null>(null)
  const closeModal = useCallback(() => setSelected(null), [])

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((project) => project.category === filter)),
    [filter],
  )

  return (
    <section id="projects" className="section-pad border-t border-line bg-raised/35" aria-labelledby="projects-title">
      <div className="shell">
        <SectionHeading
          id="projects-title"
          label="Selected work"
          title="Projects with purpose"
          lead="Real-world websites, product concepts, full-stack systems, and machine learning experiments. Open any project to see the details."
        />

        <div className="no-scrollbar -mx-5 mt-10 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setFilter(category)}
              aria-pressed={filter === category}
              className={`shrink-0 rounded-full border px-4 py-2 font-mono text-[11px] transition-colors duration-300 ${
                filter === category
                  ? 'border-accent bg-accent text-white dark:text-[#08090c]'
                  : 'border-line bg-surface text-muted hover:border-accent hover:text-accent'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <p className="mt-6 font-mono text-[11px] text-faint" aria-live="polite">
          Showing {String(visible.length).padStart(2, '0')} projects
        </p>

        <LayoutGroup>
          <motion.div className="mt-6 grid gap-5 md:grid-cols-2 2xl:grid-cols-3" layout>
            <AnimatePresence mode="popLayout">
              {visible.map((project, index) => (
                <ProjectCard key={project.slug} project={project} index={index} onOpen={setSelected} />
              ))}
            </AnimatePresence>
          </motion.div>
        </LayoutGroup>
      </div>

      <ProjectModal project={selected} onClose={closeModal} />
    </section>
  )
}
