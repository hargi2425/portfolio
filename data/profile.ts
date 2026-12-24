// All site content lives here. Edit this file to update the portfolio.
// No component changes are needed for text, links, skills or projects.

export const siteUrl = 'https://hargivara.vercel.app'

export const profile = {
  name: 'Hargi Vara',
  role: 'Full Stack Developer',
  headline: 'Web apps and AI tools that feel simple to use.',
  tagline:
    'I’m Hargi, a full stack developer with nearly 5 years of experience. I design the screens, write the code and put it online.',
  location: 'Anand, Gujarat, India',
  availability: 'I’m open to new work, remote from India',
  email: 'hargivara2001@gmail.com',
  linkedin: 'https://linkedin.com/in/hargi-vara-37a2a7236',
  github: 'https://github.com/hargi2425',
  // Must match the PDF's file name inside the public folder
  resumeFile: '/Hargi_resume.pdf',
}

export const about = [
  'I’m a full stack developer from Anand, Gujarat. At Alian Software I built products for international clients, led code reviews and mentored 4 junior developers.',
  'I like owning a feature all the way through: the screen people use, the API behind it and the database underneath.',
]

export const experience = {
  title: 'Full Stack Developer',
  company: 'Alian Software',
  location: 'Anand, Gujarat, India',
  period: 'April 2022 to December 2026',
  summary: 'Built SaaS, web and mobile products for international clients in an 8-member Agile team.',
}

export const education = {
  degree: 'Bachelor of Engineering in Computer Engineering',
  school: 'Charusat University, Gujarat',
  period: '2018 to 2022',
}

export const skills: { group: string, items: string[] }[] = [
  { group: 'Frontend', items: ['React', 'Next.js', 'Vue 3', 'Nuxt', 'TypeScript', 'Tailwind CSS'] },
  { group: 'Backend', items: ['Node.js', 'Express', 'REST APIs', 'GraphQL', 'Socket.IO'] },
  { group: 'Databases', items: ['PostgreSQL', 'MongoDB', 'MySQL', 'Prisma', 'Firebase'] },
  { group: 'Mobile', items: ['React Native', 'Expo'] },
  { group: 'AI', items: ['OpenAI', 'Google Gemini', 'document search', 'prompt engineering'] },
]

export interface Project {
  name: string
  kind: string
  summary: string
  /** What Hargi built */
  contributions: string[]
  stack: string[]
}

export const projects: Project[] = [
  {
    name: 'AlianHub',
    kind: 'B2B SaaS platform',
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

export interface Product {
  /** Also the file name of the screenshots in public/work: id.webp and id-phone.webp */
  id: string
  name: string
  summary: string
  stack: string
  alt: string
  /** Background behind the screenshot */
  surface: string
  /** Leave out until it is online */
  live?: string
  code?: string
}

export const products: Product[] = [
  {
    id: 'citewell',
    name: 'Citewell',
    summary: 'An AI support assistant that answers from a business’s own documents, and shows the exact sentence it used.',
    stack: 'Next.js, TypeScript, PostgreSQL, Google Gemini',
    alt: 'Citewell answering a question about returning a bike, with a line to the highlighted sentence in the returns document',
    surface: 'var(--glow)',
    live: 'https://ai-support-assistant-red.vercel.app',
    code: 'https://github.com/hargi2425/ai-support-assistant',
  },
  {
    id: 'form-builder',
    name: 'AI Form Builder',
    summary: 'Describe the form you need in plain English and get a working one in seconds.',
    stack: 'Nuxt, Vue 3, TypeScript, Google Gemini',
    alt: 'AI Form Builder editing a contact form, with field types on the left and form settings on the right',
    surface: '#e7e5fa',
    live: 'https://ai-form-builder-gray.vercel.app',
    code: 'https://github.com/hargi2425/ai-form-builder',
  },
]

export const services = [
  { name: 'SaaS dashboards', text: 'CRM, reports, task boards and user roles, with live updates for the whole team.', proof: 'AlianHub, inventory system' },
  { name: 'AI assistants', text: 'Chatbots, document search and smart forms that use your own content.', proof: 'Citewell, AI Form Builder, AlianHub' },
  { name: 'Booking systems', text: 'Services, staff, calendars and reservations, for appointments or rooms.', proof: 'Hotel booking, Tutorline' },
  { name: 'Mobile apps', text: 'One app for iPhone and Android, with chat, notifications, camera and location.', proof: 'Social travel app, inventory app' },
]

export const steps = [
  { name: 'Talk', text: 'You tell me the problem, who it’s for and what matters most.' },
  { name: 'Plan', text: 'I send you the screens, the features and a timeline in writing.' },
  { name: 'Build', text: 'You see working screens as they’re ready, so changes are easy.' },
  { name: 'Launch', text: 'I test it on phone and desktop, put it online and hand over the code.' },
]
