import { ArrowUpRight, GitFork, RefreshCw, Star } from 'lucide-react'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { site } from '@/data/site'
import { useGithub, type GithubEvent } from '@/hooks/useGithub'

function formatDate(value: string) {
  return new Intl.DateTimeFormat('en', { month: 'short', day: 'numeric', year: 'numeric' }).format(
    new Date(value),
  )
}

function eventLabel(event: GithubEvent) {
  const repo = event.repo?.name ?? 'a repository'
  switch (event.type) {
    case 'PushEvent':
      return `Pushed commits to ${repo}`
    case 'PullRequestEvent':
      return `Opened a pull request in ${repo}`
    case 'IssuesEvent':
      return `Updated an issue in ${repo}`
    case 'CreateEvent':
      return `Created ${repo}`
    case 'WatchEvent':
      return `Starred ${repo}`
    default:
      return `Activity in ${repo}`
  }
}

function Skeleton() {
  return (
    <div className="mt-12 grid gap-5 lg:grid-cols-[1.4fr_0.6fr]" aria-label="Loading GitHub data">
      {[0, 1].map((block) => (
        <div key={block} className="space-y-4 rounded-panel border border-line bg-surface p-6">
          <div className="h-4 w-1/3 animate-pulse rounded bg-raised" />
          {[0, 1, 2, 3].map((row) => (
            <div key={row} className="h-12 animate-pulse rounded bg-raised/70" />
          ))}
        </div>
      ))}
    </div>
  )
}

export function Github() {
  const { status, profile, repos, events, languages, refetch } = useGithub()

  return (
    <section id="github" className="section-pad border-t border-line" aria-labelledby="github-title">
      <div className="shell">
        <SectionHeading
          id="github-title"
          title="GitHub activity"
          lead="Live data pulled from the GitHub API. If it cannot be reached, nothing is invented in its place."
        />

        {status === 'loading' && <Skeleton />}

        {status === 'error' && (
          <div className="mt-12 rounded-panel border border-dashed border-line bg-surface p-8 text-center">
            <p className="text-[15px] text-ink">GitHub data is temporarily unavailable.</p>
            <p className="mt-2 text-sm text-muted">
              You can still visit the profile directly, or try the request again.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <a
                href={site.github}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-panel bg-accent px-4 py-2.5 text-sm font-medium text-white dark:text-[#08090c]"
              >
                Open profile
                <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={refetch}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-panel border border-line px-4 py-2.5 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <RefreshCw size={15} strokeWidth={1.7} aria-hidden="true" />
                Retry
              </button>
            </div>
          </div>
        )}

        {status === 'success' && profile && (
          <>
            <div className="mt-12 flex flex-wrap items-center justify-between gap-6 border-y border-line py-6">
              <div className="flex items-center gap-4">
                <img
                  src={profile.avatar_url}
                  alt={`${profile.login} GitHub avatar`}
                  loading="lazy"
                  width="56"
                  height="56"
                  className="h-14 w-14 rounded-full border border-line object-cover"
                />
                <div>
                  <p className="text-lg font-medium tracking-[-0.03em]">
                    {profile.name ?? profile.login}
                  </p>
                  <a
                    href={profile.html_url}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="link-underline font-mono text-[11px]"
                  >
                    @{profile.login}
                    <ArrowUpRight size={13} strokeWidth={1.6} aria-hidden="true" />
                  </a>
                </div>
              </div>
              <dl className="flex gap-8 sm:gap-12">
                {[
                  { label: 'Repos', value: profile.public_repos },
                  { label: 'Followers', value: profile.followers },
                  { label: 'Following', value: profile.following },
                ].map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.14em] text-faint">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 text-xl font-medium tabular-nums tracking-[-0.03em]">
                      {stat.value.toLocaleString('en')}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-8 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
              <div className="rounded-panel border border-line bg-surface">
                <div className="flex items-center justify-between border-b border-line px-6 py-5">
                  <h3 className="text-sm font-medium">Recent repositories</h3>
                  <span className="font-mono text-[10px] text-faint">Public, non-forked</span>
                </div>
                {repos.length ? (
                  <ul>
                    {repos.map((repo) => (
                      <li key={repo.id} className="border-b border-line/70 last:border-0">
                        <a
                          href={repo.html_url}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="group flex flex-wrap items-center justify-between gap-3 px-6 py-5 transition-colors hover:bg-raised/60"
                        >
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm text-ink transition-colors group-hover:text-accent">
                              {repo.name}
                            </p>
                            <p className="mt-1 line-clamp-1 text-xs text-muted">
                              {repo.description ?? 'No description provided.'}
                            </p>
                          </div>
                          <div className="flex items-center gap-4 font-mono text-[11px] text-faint">
                            {repo.language && <span>{repo.language}</span>}
                            <span className="inline-flex items-center gap-1">
                              <Star size={12} strokeWidth={1.6} aria-hidden="true" />
                              {repo.stargazers_count}
                            </span>
                            <span className="inline-flex items-center gap-1">
                              <GitFork size={12} strokeWidth={1.6} aria-hidden="true" />
                              {repo.forks_count}
                            </span>
                          </div>
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="px-6 py-10 text-sm text-muted">No public repositories returned.</p>
                )}
              </div>

              <div className="space-y-6">
                <div className="rounded-panel border border-line bg-surface p-6">
                  <h3 className="text-sm font-medium">Language mix</h3>
                  <p className="mt-1 font-mono text-[10px] text-faint">Across returned repositories</p>
                  {languages.length ? (
                    <ul className="mt-6 space-y-4">
                      {languages.map((language) => {
                        const total = languages.reduce((sum, item) => sum + item.count, 0)
                        const share = Math.round((language.count / total) * 100)
                        return (
                          <li key={language.name}>
                            <div className="flex justify-between font-mono text-[11px] text-muted">
                              <span>{language.name}</span>
                              <span>{share}%</span>
                            </div>
                            <div className="mt-2 h-[3px] w-full bg-raised">
                              <div className="h-full bg-accent" style={{ width: `${share}%` }} />
                            </div>
                          </li>
                        )
                      })}
                    </ul>
                  ) : (
                    <p className="mt-6 text-sm text-muted">No language data available.</p>
                  )}
                </div>

                <div className="rounded-panel border border-line bg-surface p-6">
                  <h3 className="text-sm font-medium">Recent public activity</h3>
                  {events.length ? (
                    <ul className="mt-5 space-y-4">
                      {events.slice(0, 5).map((event) => (
                        <li key={event.id} className="border-l border-line pl-4">
                          <p className="text-xs leading-relaxed text-ink/85">{eventLabel(event)}</p>
                          <p className="mt-1 font-mono text-[10px] text-faint">{formatDate(event.created_at)}</p>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="mt-5 text-sm text-muted">No public events returned.</p>
                  )}
                  <p className="mt-6 font-mono text-[10px] leading-relaxed text-faint">
                    Contribution graphs require an authenticated API call and are intentionally not shown.
                  </p>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
