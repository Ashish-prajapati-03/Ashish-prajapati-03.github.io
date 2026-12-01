export type ProjectCategory =
  | 'Full-Stack'
  | 'Web'
  | 'Frontend'
  | 'Hackathon'
  | 'Machine Learning'
  | 'Data Science'
  | 'Software'
  | 'API'

export type ProjectMotif =
  | 'nodes'
  | 'pages'
  | 'grid'
  | 'layers'
  | 'signal'
  | 'scatter'
  | 'orbit'
  | 'invoice'

export interface Project {
  slug: string
  title: string
  category: ProjectCategory
  year: string
  summary: string
  description: string
  features: string[]
  stack: string[]
  github?: string | null
  demo?: string | null
  linkLabel?: string
  featured: boolean
  motif: ProjectMotif
}

export interface SkillCategory {
  id: string
  title: string
  note: string
  skills: string[]
}

export interface ExperienceItem {
  id: string
  company: string
  role: string
  period: string
  mode: string
  description: string
  points: string[]
  status: 'completed' | 'program' | 'verified'
}

export interface Achievement {
  id: string
  title: string
  detail: string
  year: string
  kind: string
  certificateUrl?: string | null
}

export interface Certification {
  id: string
  name: string
  issuer: string
  date?: string
  credentialUrl?: string | null
  imageUrl?: string | null
  note?: string
}

export interface JourneyStep {
  id: string
  phase: string
  title: string
  body: string
}
