export interface Skill {
  id: string
  name: string
  description: string
  category: string
  tags: string[]
  installCount: number
  author: string
  installCommand: string
  icon: string
  featured?: boolean
  createdAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  count: number
}
