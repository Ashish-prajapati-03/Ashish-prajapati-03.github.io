import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { useEffect, useState } from 'react'
import { site } from '@/data/site'

const SESSION_KEY = 'ap-intro-seen'

export function Loader() {
  const reduce = useReducedMotion()
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    try {
      return sessionStorage.getItem(SESSION_KEY) !== '1'
    } catch {
      return true
    }
  })

  useEffect(() => {
    if (!visible) return
    const timer = window.setTimeout(() => {
      setVisible(false)
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // Ignore unavailable storage.
      }
    }, reduce ? 0 : 1150)
    return () => window.clearTimeout(timer)
  }, [visible, reduce])

  useEffect(() => {
    document.body.style.overflow = visible ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-canvas"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: reduce ? 0 : -12 }}
          transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }}
          aria-hidden="true"
        >
          <div className="text-center">
            <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-muted">Portfolio</p>
            <p className="mt-4 text-5xl font-medium tracking-[-0.06em] text-ink sm:text-6xl">
              {site.wordmark}
            </p>
            <div className="mx-auto mt-8 h-px w-44 overflow-hidden bg-line">
              <motion.div
                className="h-full w-full origin-left bg-accent"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reduce ? 0 : 0.9, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
            <p className="mt-4 font-mono text-[10px] tracking-[0.16em] text-faint">Loading the workspace</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
