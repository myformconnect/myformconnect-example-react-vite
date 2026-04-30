/**
 * Edit this file to personalize your portfolio.
 * Image paths should reference files placed in `app/public/images/`.
 */

export type Project = {
  title: string
  description: string
  image: string
  tags: string[]
  liveUrl?: string
  sourceUrl?: string
}

export type SocialLink = {
  label: string
  href: string
}

export type SkillGroup = {
  category: string
  items: string[]
}

export const profile = {
  name: 'Alex Carter',
  role: 'Full-Stack Developer & UI Engineer',
  location: 'London, UK',
  tagline:
    'I build fast, accessible web products with React, TypeScript, and a healthy obsession for clean DX.',
  bio: [
    "I'm a software engineer who loves shipping polished products. Over the last 6+ years I've worked across early-stage startups and product teams to design, build, and scale modern web applications.",
    "I care deeply about performance, design systems, and developer experience. When I'm not coding, you'll find me exploring open-source tooling and writing about the web.",
  ],
  /** Replace with your own photo at `app/public/images/avatar.svg` (or any image). */
  avatar: './images/avatar.svg',
  resumeUrl: 'https://example.com/resume.pdf',
  email: 'hello@example.com',
}

export const socials: SocialLink[] = [
  { label: 'GitHub', href: 'https://github.com/your-username' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/your-username' },
  { label: 'Twitter', href: 'https://twitter.com/your-username' },
]

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    items: ['React', 'TypeScript', 'Vite', 'Next.js', 'Tailwind CSS', 'Framer Motion'],
  },
  {
    category: 'Backend',
    items: ['Node.js', 'PostgreSQL', 'Redis', 'GraphQL', 'REST APIs'],
  },
  {
    category: 'Tooling',
    items: ['Git', 'Docker', 'GitHub Actions', 'Vitest', 'Playwright'],
  },
]

export const projects: Project[] = [
  {
    title: 'Pulse Analytics',
    description:
      'Realtime product analytics dashboard with custom funnels, retention, and SQL workbench. Built to handle millions of events per day.',
    image: './images/project-1.svg',
    tags: ['React', 'TypeScript', 'PostgreSQL', 'WebSockets'],
    liveUrl: 'https://example.com',
    sourceUrl: 'https://github.com/your-username/pulse-analytics',
  },
  {
    title: 'Kit UI',
    description:
      'A headless component library with accessible primitives, fully themeable tokens, and a docs site powered by MDX.',
    image: './images/project-2.svg',
    tags: ['React', 'Radix', 'MDX', 'Storybook'],
    liveUrl: 'https://example.com',
    sourceUrl: 'https://github.com/your-username/kit-ui',
  },
  {
    title: 'FormFlow',
    description:
      'A drag-and-drop form builder that exports schemas to JSON and ships zero-runtime components for any framework.',
    image: './images/project-3.svg',
    tags: ['React', 'Zustand', 'Vite', 'TypeScript'],
    liveUrl: 'https://example.com',
    sourceUrl: 'https://github.com/your-username/formflow',
  },
]
