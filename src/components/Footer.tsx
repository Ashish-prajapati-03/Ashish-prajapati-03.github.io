import { ArrowUp, Mail } from 'lucide-react'
import { navLinks, site, socialLinks } from '@/data/site'

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-line bg-surface">
      <div className="shell py-14 sm:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <a href="#home" className="text-2xl font-semibold tracking-[-0.05em] text-ink">
              {site.wordmark}
            </a>
            <p className="mt-4 max-w-[38ch] text-sm leading-relaxed text-muted">
              {site.tagline} Building with curiosity, learning without limits, creating with purpose.
            </p>
            <a href={`mailto:${site.email}`} className="link-underline mt-5 text-sm">
              <Mail size={15} strokeWidth={1.75} aria-hidden="true" />
              {site.email}
            </a>
          </div>

          <div>
            <p className="eyebrow mb-5">Navigate</p>
            <ul className="grid grid-cols-2 gap-x-6 gap-y-3">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`} className="text-sm text-muted transition-colors hover:text-accent">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow mb-5">Elsewhere</p>
            <ul className="space-y-3">
              {socialLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-sm text-muted transition-colors hover:text-accent"
                  >
                    {link.label} <span className="text-faint">/ {link.handle}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-line pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-[11px] text-faint">
            © {year} {site.name}. Designed with curiosity. Developed with passion.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 self-start font-mono text-[11px] text-muted transition-colors hover:text-accent sm:self-auto"
          >
            Back to top
            <ArrowUp size={14} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  )
}
