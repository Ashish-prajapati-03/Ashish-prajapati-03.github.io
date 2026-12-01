import { useCallback, useEffect, useMemo, useState } from 'react'

export interface GithubProfile {
  login: string
  name: string | null
  avatar_url: string
  html_url: string
  bio: string | null
  public_repos: number
  followers: number
  following: number
  created_at: string
}

export interface GithubRepo {
  id: number
  name: string
  html_url: string
  description: string | null
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  fork: boolean
}

export interface GithubEvent {
  id: string
  type: string
  repo?: { name: string; url: string }
  payload?: Record<string, unknown>
  created_at: string
}

type Status = 'loading' | 'success' | 'error'

const API = 'https://api.github.com'
const USER = 'Anticoder03'

async function getJson<T>(path: string, signal: AbortSignal): Promise<T> {
  const response = await fetch(`${API}${path}`, {
    signal,
    headers: { Accept: 'application/vnd.github+json' },
  })
  if (!response.ok) throw new Error(`GitHub API returned ${response.status}`)
  return (await response.json()) as T
}

export function useGithub() {
  const [status, setStatus] = useState<Status>('loading')
  const [profile, setProfile] = useState<GithubProfile | null>(null)
  const [repos, setRepos] = useState<GithubRepo[]>([])
  const [events, setEvents] = useState<GithubEvent[]>([])
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    setStatus('loading')

    Promise.all([
      getJson<GithubProfile>(`/users/${USER}`, controller.signal),
      getJson<GithubRepo[]>(`/users/${USER}/repos?sort=updated&per_page=100`, controller.signal),
      getJson<GithubEvent[]>(`/users/${USER}/events/public?per_page=12`, controller.signal),
    ])
      .then(([profileData, repoData, eventData]) => {
        setProfile(profileData)
        setRepos(repoData.filter((repo) => !repo.fork).slice(0, 6))
        setEvents(eventData)
        setStatus('success')
      })
      .catch((error: unknown) => {
        if (error instanceof DOMException && error.name === 'AbortError') return
        setStatus('error')
      })

    return () => controller.abort()
  }, [attempt])

  const languages = useMemo(() => {
    const counts = new Map<string, number>()
    repos.forEach((repo) => {
      if (repo.language) counts.set(repo.language, (counts.get(repo.language) ?? 0) + 1)
    })
    return Array.from(counts.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 5)
  }, [repos])

  const refetch = useCallback(() => setAttempt((value) => value + 1), [])

  return { status, profile, repos, events, languages, refetch }
}
