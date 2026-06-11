import type { Skill, Category } from "@/types/skill"

export const skills: Skill[] = [
  {
    id: "writing-enhancer",
    name: "Writing Enhancer",
    description:
      "Refine drafts, adjust tone, and strengthen clarity across emails, docs, and long-form content with a single command.",
    category: "Writing",
    tags: ["editing", "tone", "clarity"],
    installCount: 1240,
    author: "SkillVault",
    installCommand: "Add to CLAUDE.md",
    icon: "edit_note",
    featured: true,
    createdAt: "2026-01-15",
  },
  {
    id: "code-reviewer",
    name: "Code Reviewer",
    description:
      "Review pull requests for bugs, security issues, and style violations. Generates concise summaries inline.",
    category: "Development",
    tags: ["code review", "security", "best practices"],
    installCount: 980,
    author: "SkillVault",
    installCommand: "Add to CLAUDE.md",
    icon: "code",
    featured: true,
    createdAt: "2026-02-01",
  },
  {
    id: "marketing-copywriter",
    name: "Marketing Copywriter",
    description:
      "Generate landing pages, email sequences, and ad copy that matches your brand voice and converts readers.",
    category: "Marketing",
    tags: ["copywriting", "brand", "conversion"],
    installCount: 875,
    author: "SkillVault",
    installCommand: "Add to CLAUDE.md",
    icon: "campaign",
    featured: true,
    createdAt: "2026-01-20",
  },
  {
    id: "data-analyzer",
    name: "Data Analyzer",
    description:
      "Upload CSVs or describe your dataset — get summaries, visualizations, and actionable insights in plain English.",
    category: "Data Analysis",
    tags: ["analytics", "csv", "visualization"],
    installCount: 720,
    author: "SkillVault",
    installCommand: "Add to CLAUDE.md",
    icon: "analytics",
    featured: true,
    createdAt: "2026-02-10",
  },
  {
    id: "project-planner",
    name: "Project Planner",
    description:
      "Break down vague goals into actionable tasks, timelines, and milestones. Works with any methodology.",
    category: "Productivity",
    tags: ["project management", "planning", "timeline"],
    installCount: 650,
    author: "SkillVault",
    installCommand: "Add to CLAUDE.md",
    icon: "checklist",
    featured: false,
    createdAt: "2026-02-15",
  },
  {
    id: "ui-designer",
    name: "UI Designer",
    description:
      "Describe interfaces, get HTML/CSS prototypes. Iterate on layouts, color schemes, and responsive behavior.",
    category: "Design",
    tags: ["prototyping", "html/css", "responsive"],
    installCount: 590,
    author: "SkillVault",
    installCommand: "Add to CLAUDE.md",
    icon: "palette",
    featured: true,
    createdAt: "2026-01-25",
  },
  {
    id: "meeting-notes",
    name: "Meeting Notes",
    description:
      "Paste raw transcripts or notes — get structured summaries, action items, and decision logs instantly.",
    category: "Productivity",
    tags: ["transcripts", "summaries", "action items"],
    installCount: 540,
    author: "SkillVault",
    installCommand: "Add to CLAUDE.md",
    icon: "meeting_room",
    featured: false,
    createdAt: "2026-03-01",
  },
  {
    id: "seo-optimizer",
    name: "SEO Optimizer",
    description:
      "Analyze content for keyword gaps, readability, and meta tags. Suggests edits to improve search ranking.",
    category: "Marketing",
    tags: ["seo", "keywords", "readability"],
    installCount: 480,
    author: "SkillVault",
    installCommand: "Add to CLAUDE.md",
    icon: "search",
    featured: false,
    createdAt: "2026-02-20",
  },
  {
    id: "api-tester",
    name: "API Tester",
    description:
      "Describe your API contract — get test cases, edge cases, and example requests/responses for any endpoint.",
    category: "Development",
    tags: ["testing", "api", "contracts"],
    installCount: 420,
    author: "SkillVault",
    installCommand: "Add to CLAUDE.md",
    icon: "api",
    featured: false,
    createdAt: "2026-03-05",
  },
  {
    id: "brand-strategist",
    name: "Brand Strategist",
    description:
      "Define positioning, voice, and messaging frameworks. Creates brand guidelines from a few answers about your mission.",
    category: "Writing",
    tags: ["brand", "positioning", "voice"],
    installCount: 380,
    author: "SkillVault",
    installCommand: "Add to CLAUDE.md",
    icon: "brand_awareness",
    featured: false,
    createdAt: "2026-03-10",
  },
  {
    id: "research-assistant",
    name: "Research Assistant",
    description:
      "Upload papers, articles, or links — get synthesized summaries, key quotes, and related topic suggestions.",
    category: "Data Analysis",
    tags: ["research", "synthesis", "summaries"],
    installCount: 350,
    author: "SkillVault",
    installCommand: "Add to CLAUDE.md",
    icon: "travel_explore",
    featured: false,
    createdAt: "2026-03-15",
  },
  {
    id: "email-campaigner",
    name: "Email Campaigner",
    description:
      "Write subject lines, body copy, and CTAs for drip campaigns, newsletters, and cold outreach sequences.",
    category: "Marketing",
    tags: ["email", "campaigns", "cta"],
    installCount: 320,
    author: "SkillVault",
    installCommand: "Add to CLAUDE.md",
    icon: "mail",
    featured: false,
    createdAt: "2026-03-20",
  },
]

export const categories: Category[] = [
  { id: "all", name: "All Skills", slug: "all", count: skills.length },
  { id: "writing", name: "Writing", slug: "writing", count: skills.filter((s) => s.category === "Writing").length },
  { id: "development", name: "Development", slug: "development", count: skills.filter((s) => s.category === "Development").length },
  { id: "marketing", name: "Marketing", slug: "marketing", count: skills.filter((s) => s.category === "Marketing").length },
  { id: "data-analysis", name: "Data Analysis", slug: "data-analysis", count: skills.filter((s) => s.category === "Data Analysis").length },
  { id: "productivity", name: "Productivity", slug: "productivity", count: skills.filter((s) => s.category === "Productivity").length },
  { id: "design", name: "Design", slug: "design", count: skills.filter((s) => s.category === "Design").length },
]

export function getSkillsByCategory(category: string): Skill[] {
  if (category === "all") return skills
  return skills.filter((s) => s.category.toLowerCase() === category)
}

export function searchSkills(query: string): Skill[] {
  const q = query.toLowerCase()
  return skills.filter(
    (s) =>
      s.name.toLowerCase().includes(q) ||
      s.description.toLowerCase().includes(q) ||
      s.tags.some((t) => t.toLowerCase().includes(q))
  )
}

export function getFeaturedSkills(): Skill[] {
  return skills.filter((s) => s.featured)
}
