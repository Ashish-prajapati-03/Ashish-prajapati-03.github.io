import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { ArrowDownToLine, Menu, X } from 'lucide-react'
import { useState } from 'react'
import { navLinks, site } from '@/data/site'
import { useActiveSection } from '@/hooks/useActiveSection'
import type { Theme } from '@/hooks/useTheme'
import { ThemeToggle } from './ThemeToggle'

interface NavbarProps {
  theme: Theme
  onToggleTheme: () => void
}

const ids = navLinks.map((link) => link.id)

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [compact, setCompact] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(ids, 'home')
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, 'change', (value) => {
    const next = value > 48
    setCompact((previous) => (previous === next ? previous : next))
  })

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[padding,background-color,border-color] duration-500 ease-smooth ${
        compact || menuOpen
          ? 'border-line/80 bg-canvas/90 py-2.5 backdrop-blur-xl'
          : 'border-transparent bg-canvas/60 py-4 backdrop-blur-md'
      }`}
    >
      <nav className="shell flex items-center justify-between gap-4" aria-label="Primary navigation">
        <a
          href="#home"
          className="shrink-0 text-[19px] font-semibold tracking-[-0.05em] text-ink transition-colors hover:text-accent"
          onClick={() => setMenuOpen(false)}
        >
          {site.wordmark}
        </a>

        <div className="hidden items-center gap-4 lg:flex xl:gap-6">
          {navLinks.map((link) => {
            const isActive = active === link.id
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`relative whitespace-nowrap py-1 text-[12.5px] transition-colors duration-300 xl:text-[13px] ${
                  isActive ? 'text-accent' : 'text-muted hover:text-ink'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-0.5 left-0 h-px w-full bg-accent"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
              </a>
            )
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeToggle theme={theme} onToggle={onToggleTheme} />
          <a
            href={site.resumeUrl}
            download
            className="hidden h-9 items-center gap-1.5 rounded-panel border border-line px-3.5 text-[12.5px] text-ink transition-colors duration-300 hover:border-accent hover:text-accent sm:inline-flex"
          >
            <ArrowDownToLine size={14} strokeWidth={1.75} aria-hidden="true" />
            Resume
          </a>
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-panel border border-line text-ink lg:hidden"
          >
            {menuOpen ? <X size={17} strokeWidth={1.75} /> : <Menu size={17} strokeWidth={1.75} />}
          </button>
        </div>
      </nav>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.div
            id="mobile-menu"
            className="overflow-hidden border-t border-line lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="shell grid grid-cols-2 gap-x-5 gap-y-1 pb-5 pt-4">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={() => setMenuOpen(false)}
                  className={`border-b border-line/60 py-3 text-sm ${
                    active === link.id ? 'text-accent' : 'text-muted'
                  }`}
                >
                  {link.label}
                </a>
              ))}
              <a
                href={site.resumeUrl}
                download
                onClick={() => setMenuOpen(false)}
                className="col-span-2 mt-3 inline-flex items-center gap-2 py-2 text-sm text-accent"
              >
                <ArrowDownToLine size={15} strokeWidth={1.75} aria-hidden="true" />
                Download resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
