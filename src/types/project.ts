export type ProjectCategory =
  | 'Web Development'
  | 'UI/UX Design'
  | 'E-commerce'
  | 'Landing Pages'
  | 'Dashboards'
  | 'Web Applications'
  | 'Creative Experiments'

export interface ProjectImage {
  src: string
  alt: string
  layout: 'wide' | 'landscape' | 'portrait' | 'showcase'
}

export interface Project {
  id: string
  slug: string
  title: string
  category: ProjectCategory
  tags: string[]
  shortDescription: string
  overview: string
  challenge: string
  solution: string
  technologies: string[]
  thumbnail: string
  coverImage: string
  gallery: ProjectImage[]
  liveUrl?: string
  githubUrl?: string
  featured: boolean
  year?: number
  status: 'Live' | 'Private' | 'Concept' | 'Demo' | 'In development' | 'Completed'
  liveLinkLabel?: string
  showGithub: boolean
  accent: string
}
