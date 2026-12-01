import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import type { MouseEvent, ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ghost'

interface BaseProps {
  children: ReactNode
  variant?: Variant
  className?: string
  magnetic?: boolean
  external?: boolean
}

interface AnchorProps extends BaseProps {
  href: string
  onClick?: never
  type?: never
}

interface ButtonProps extends BaseProps {
  href?: never
  onClick?: () => void
  type?: 'button' | 'submit'
}

const styles: Record<Variant, string> = {
  primary:
    'bg-accent text-white hover:brightness-110 dark:text-[#08090c] shadow-[0_1px_0_rgba(255,255,255,0.18)_inset]',
  secondary: 'border border-line bg-surface text-ink hover:border-accent hover:text-accent',
  ghost: 'text-ink hover:text-accent',
}

export function MagneticButton(props: AnchorProps | ButtonProps) {
  const {
    children,
    variant = 'primary',
    className = '',
    magnetic = true,
    external = false,
  } = props
  const reduce = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 240, damping: 20, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 240, damping: 20, mass: 0.4 })

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    if (!magnetic || reduce || window.matchMedia('(pointer: coarse)').matches) return
    const rect = event.currentTarget.getBoundingClientRect()
    x.set((event.clientX - rect.left - rect.width / 2) * 0.16)
    y.set((event.clientY - rect.top - rect.height / 2) * 0.16)
  }

  const handleLeave = () => {
    x.set(0)
    y.set(0)
  }

  const classes = `group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-panel px-5 py-3 text-sm font-medium transition-[background-color,border-color,color,filter,transform] duration-300 ease-smooth active:scale-[0.98] ${
    variant === 'ghost' ? '' : 'min-h-[46px]'
  } ${styles[variant]} ${className}`

  const motionProps = {
    className: classes,
    style: { x: springX, y: springY },
    onMouseMove: handleMove,
    onMouseLeave: handleLeave,
    whileTap: reduce ? undefined : { scale: 0.98 },
  }

  if ('href' in props && props.href) {
    return (
      <motion.a
        {...motionProps}
        href={props.href}
        {...(external ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      {...motionProps}
      type={props.type ?? 'button'}
      onClick={props.onClick}
    >
      {children}
    </motion.button>
  )
}
