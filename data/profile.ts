// All site content lives here. Edit this file to update the portfolio.
// No component changes are needed for text, links, skills or projects.
import type { IconName } from '~/utils/icons'

export const siteUrl = 'https://hargivara.vercel.app'

export const profile = {
  name: 'Hargi Vara',
  role: 'Full Stack Developer',
  headline: 'Full stack developer for SaaS products, from React and Vue to Node.js.',
  tagline:
    'I’ve spent nearly 5 years building dashboards, booking flows, real-time tools and mobile apps, along with the APIs and databases behind them.',
  location: 'Anand, Gujarat, India',
  availability: 'Open to remote roles in India',
  email: 'hargivara2001@gmail.com',
  linkedin: 'https://linkedin.com/in/hargi-vara-37a2a7236',
  github: 'https://github.com/hargi2425',
  // Must match the PDF's file name inside the public folder
  resumeFile: '/Hargi_resume.pdf',
}

/** The 10-second summary under the hero. */
export const snapshot = [
  { label: 'Experience', value: 'Nearly 5 years', note: 'Web, mobile and backend' },
  { label: 'React.js', value: '3+ years', note: 'With Vue 3, Nuxt and Next.js' },
  { label: 'Backend', value: 'Node.js', note: 'REST APIs, SQL and MongoDB' },
  { label: 'AI', value: 'OpenAI and Gemini', note: 'Built into real products' },
]

export const about = [
  'I’m a full stack developer from Gujarat with a strong frontend focus. At Alian Software I built a large part of the frontend of AlianHub, a SaaS platform for CRM, project management, finance and content.',
  'I like owning a feature all the way through: the database schema, the API, the state, and the small details that make a screen easy to use.',
]

export const strengths: { icon: IconName, title: string, text: string }[] = [
  { icon: 'layers', title: 'Full feature ownership', text: 'Schema, API, interface and release, across CRM, booking and inventory products.' },
  { icon: 'bolt', title: 'Real-time interfaces', text: 'Group chat, live board updates and push notifications with Socket.IO and Firebase.' },
  { icon: 'gauge', title: 'Performance', text: 'Lazy loading, code splitting, pagination and faster database queries for large data sets.' },
  { icon: 'shield', title: 'Secure access', text: 'JWT sign-in, session management and role-based permissions for admins and users.' },
  { icon: 'users', title: 'Mentoring', text: 'Guided 4 junior developers and led code reviews across client projects.' },
  { icon: 'phone', title: 'Web and mobile', text: 'React Native apps for iOS and Android that share the same Node.js APIs.' },
]

export const experience = {
  title: 'Full Stack Developer',
  company: 'Alian Software',
  location: 'Anand, Gujarat, India',
  period: 'April 2022 to December 2026',
  summary: 'Built SaaS, web and mobile products for international clients in an 8-member Agile team.',
  groups: [
    { title: 'Frontend', text: 'React and Vue 3 applications with reusable components, managed state and responsive layouts.' },
    { title: 'Backend', text: 'Node.js and Express REST APIs, with authentication, role-based access and third-party integrations.' },
    { title: 'Data', text: 'Schema design and query work across MongoDB, PostgreSQL and MySQL, using Prisma where it fits.' },
    { title: 'Mobile', text: 'React Native apps for iOS and Android, with chat, push notifications, location and camera features.' },
    { title: 'AI', text: 'OpenAI and Gemini features inside client products, from chatbots to translation.' },
    { title: 'Team', text: 'Led code reviews, mentored 4 junior developers and shipped through GitHub Actions and Vercel.' },
  ],
}

export const education = {
  degree: 'Bachelor of Engineering in Computer Engineering',
  school: 'Charusat University, Gujarat',
  period: '2018 to 2022',
}

export const skills: { group: string, icon: IconName, items: string[] }[] = [
  { group: 'Frontend', icon: 'window', items: ['React.js', 'Next.js', 'Vue.js 3', 'Nuxt.js', 'TypeScript', 'JavaScript', 'Redux', 'Pinia', 'Vuex', 'Tailwind CSS'] },
  { group: 'Backend', icon: 'server', items: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'Socket.IO', 'JWT', 'Role-based access'] },
  { group: 'Databases', icon: 'database', items: ['MongoDB', 'PostgreSQL', 'MySQL', 'Prisma', 'Firebase'] },
  { group: 'Mobile', icon: 'phone', items: ['React Native', 'Expo', 'Push notifications'] },
  { group: 'AI', icon: 'spark', items: ['OpenAI API', 'Google Gemini API', 'Prompt engineering', 'AI chatbots', 'AI translation', 'Caching'] },
  { group: 'Delivery', icon: 'branch', items: ['Git', 'GitHub Actions', 'Vercel', 'Postman', 'Claude Code', 'GitHub Copilot', 'Cursor'] },
]

export interface Project {
  name: string
  kind: string
  summary: string
  /** What Hargi built */
  contributions: string[]
  stack: string[]
  /** Picture drawn in ProjectVisual.vue. Projects without one get a compact card. */
  visual?: 'saas' | 'chat' | 'hotel' | 'stock'
}

export const projects: Project[] = [
  {
    name: 'AlianHub',
    kind: 'B2B SaaS platform',
    visual: 'saas',
    summary: 'One platform for CRM, project management, finance and content, used by international enterprise clients.',
    contributions: [
      'Built frontend modules for CRM, project management, finance and CMS',
      'Created drag-and-drop Kanban boards, dashboards and shared Vue components',
      'Added live updates with Socket.IO and Firebase, and role-based access',
      'Developed Express REST APIs, MongoDB schemas and JWT authentication',
    ],
    stack: ['Vue.js 3', 'Pinia', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Firebase', 'OpenAI API', 'Gemini API'],
  },
  {
    name: 'Social travel app',
    kind: 'iOS and Android',
    visual: 'chat',
    summary: 'Helps travellers find each other, form communities and plan trips together.',
    contributions: [
      'Built real-time one-to-one and group chat',
      'Added push notifications with Firebase',
      'Developed groups, member management and trip coordination, with REST APIs',
    ],
    stack: ['React Native', 'Node.js', 'PostgreSQL', 'Socket.IO', 'Firebase'],
  },
  {
    name: 'Hotel booking and reservation system',
    kind: 'Confidential client',
    visual: 'hotel',
    summary: 'A complete booking flow, from room search and availability to a confirmed reservation.',
    contributions: [
      'Developed the booking flow in Nuxt.js',
      'Built reservation screens for guests and hotel administrators',
      'Integrated Gemini to translate room notes, with caching',
    ],
    stack: ['Nuxt.js', 'Vue.js', 'Gemini API'],
  },
  {
    name: 'Inventory management system',
    kind: 'Web and mobile',
    visual: 'stock',
    summary: 'Tracks stock across warehouses, distributors and stores, from sales order to delivery.',
    contributions: [
      'Developed stock ledger, balance, reconciliation and sales order APIs',
      'Worked on the Prisma schema and tuned database queries',
      'Built React Native store screens with location and camera upload',
      'Created reporting views with sorting and filters',
    ],
    stack: ['Vue.js 3', 'React Native', 'Expo', 'Node.js', 'Express.js', 'Prisma', 'MySQL'],
  },
  {
    name: 'Matrimony platform',
    kind: 'Matchmaking web app',
    summary: 'Suggests suitable matches and lets people know as soon as something happens.',
    contributions: ['Developed the matchmaking algorithms', 'Built real-time notification APIs'],
    stack: ['React.js', 'Node.js', 'MySQL'],
  },
  {
    name: 'Tutorline',
    kind: 'Online tutoring platform',
    summary: 'Students book classes with tutors and pay using credits.',
    contributions: ['Built secure authentication and session management', 'Developed the credit-based class booking system'],
    stack: ['Vue.js', 'Node.js', 'MySQL'],
  },
]

/** The personal project shown at the top of the AI section. */
export const formBuilder = {
  name: 'AI Form Builder',
  summary: 'Describe a form in plain English and get a working one. Edit it by drag and drop, or ask the AI to change it.',
  image: '/work/form-builder.webp',
  imageAlt: 'AI Form Builder editing an event registration form, with field types on the left and form settings on the right',
  live: 'https://ai-form-builder-gray.vercel.app',
  code: 'https://github.com/hargi2425/ai-form-builder',
  steps: [
    { title: 'Describe', text: 'A visitor types what they need. The API key stays on the server.' },
    { title: 'Generate', text: 'Gemini returns structured JSON, limited to the 12 supported field types.' },
    { title: 'Validate', text: 'Zod checks every response, and anything invalid is repaired or dropped.' },
    { title: 'Edit and export', text: 'Undo any AI change, preview the form, then export JSON or a Vue component.' },
  ],
  stack: ['Nuxt 3', 'Vue 3', 'TypeScript', 'Pinia', 'Gemini API', 'Zod'],
}

export const aiWork: { icon: IconName, title: string, where: string, text: string }[] = [
  { icon: 'chat', title: 'Chatbot and workflows', where: 'AlianHub, OpenAI API', text: 'AI chatbot and workflow features, including writing and refining the prompts behind them.' },
  { icon: 'spark', title: 'Question and answer', where: 'AlianHub, Gemini API', text: 'A form where people submit questions and receive AI-generated answers.' },
  { icon: 'globe', title: 'Translation with caching', where: 'Hotel booking, Gemini API', text: 'Translates hotel room content once, then reuses it instead of paying for the same call again.' },
]
