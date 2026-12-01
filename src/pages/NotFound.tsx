import { ArrowLeft } from 'lucide-react'
import { site } from '@/data/site'

export function NotFound() {
  return (
    <section className="flex min-h-[100dvh] items-center pt-24">
      <div className="shell">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">404</p>
        <h1 className="mt-5 text-section font-medium">This page isn&apos;t here.</h1>
        <p className="mt-5 max-w-[52ch] text-[15px] leading-relaxed text-muted">
          The link may be outdated. Everything worth seeing lives on the main page.
        </p>
        <a href="/" className="link-underline mt-8 text-sm">
          <ArrowLeft size={15} strokeWidth={1.7} aria-hidden="true" />
          Back to {site.wordmark}
        </a>
      </div>
    </section>
  )
}
