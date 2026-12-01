import type { ReactNode } from 'react'
import { Footer } from '@/components/Footer'
import { Navbar } from '@/components/Navbar'
import { ScrollProgress } from '@/components/ScrollProgress'
import type { Theme } from '@/hooks/useTheme'

interface MainLayoutProps {
  children: ReactNode
  theme: Theme
  onToggleTheme: () => void
}

export function MainLayout({ children, theme, onToggleTheme }: MainLayoutProps) {
  return (
    <>
      <ScrollProgress />
      <Navbar theme={theme} onToggleTheme={onToggleTheme} />
      <main id="main-content">{children}</main>
      <Footer />
    </>
  )
}
