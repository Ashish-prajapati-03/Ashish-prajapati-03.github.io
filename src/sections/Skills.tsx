import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useState } from 'react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { skillCategories } from '@/data/skills'

export function Skills() {
  const [activeId, setActiveId] = useState(skillCategories[0].id)
  const reduce = useReducedMotion()
  const active = skillCategories.find((category) => category.id === activeId) ?? skillCategories[0]

  return (
    <section id="skills" className="section-pad border-t border-line" aria-labelledby="skills-title">
      <div className="shell">
        <SectionHeading
          id="skills-title"
          title="Technical skills"
          lead="A working toolkit that spans interfaces, services, data, and infrastructure. No invented proficiency scores, just the technologies I work with."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-[300px_1fr] lg:gap-16">
          <div
            role="tablist"
            aria-label="Skill categories"
            className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
          >
            {skillCategories.map((category) => {
              const isActive = category.id === activeId
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  id={`tab-${category.id}`}
                  aria-selected={isActive}
                  aria-controls={`panel-${category.id}`}
                  onClick={() => setActiveId(category.id)}
                  className={`flex shrink-0 items-center justify-between gap-6 whitespace-nowrap rounded-panel border px-4 py-3 text-left text-sm transition-all duration-300 lg:w-full ${
                    isActive
                      ? 'border-accent/40 bg-accent/[0.07] text-ink'
                      : 'border-transparent text-muted hover:border-line hover:text-ink'
                  }`}
                >
                  {category.title}
                  <span className="font-mono text-[10px] text-faint">
                    {String(category.skills.length).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>

          <div className="min-h-[420px] rounded-panel border border-line bg-surface p-6 sm:p-9">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                id={`panel-${active.id}`}
                role="tabpanel"
                aria-labelledby={`tab-${active.id}`}
                initial={reduce ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-6">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-accent">
                      {active.note}
                    </p>
                    <h3 className="mt-3 text-2xl font-medium tracking-[-0.04em] sm:text-3xl">
                      {active.title}
                    </h3>
                  </div>
                  <p className="font-mono text-xs text-faint">
                    {active.skills.length} technologies
                  </p>
                </div>

                <ul className="mt-7 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 xl:grid-cols-4">
                  {active.skills.map((skill, index) => (
                    <motion.li
                      key={skill}
                      initial={reduce ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: reduce ? 0 : index * 0.025 }}
                      className="group flex min-h-[56px] items-center gap-3 border-b border-line/70 pb-3"
                    >
                      <span className="font-mono text-[10px] text-faint">
                        {String(index + 1).padStart(2, '0')}
                      </span>
                      <span className="text-[14px] text-ink transition-colors duration-300 group-hover:text-accent">
                        {skill}
                      </span>
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
