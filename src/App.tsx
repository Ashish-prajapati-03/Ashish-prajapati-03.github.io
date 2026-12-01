import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Loader } from '@/components/Loader'
import { useTheme } from '@/hooks/useTheme'
import { MainLayout } from '@/layouts/MainLayout'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'

export default function App() {
  const { theme, toggleTheme } = useTheme()

  return (
    <BrowserRouter>
      <Loader />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-panel focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>
      <Routes>
        <Route
          path="/"
          element={
            <MainLayout theme={theme} onToggleTheme={toggleTheme}>
              <Home />
            </MainLayout>
          }
        />
        <Route
          path="*"
          element={
            <MainLayout theme={theme} onToggleTheme={toggleTheme}>
              <NotFound />
            </MainLayout>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}
