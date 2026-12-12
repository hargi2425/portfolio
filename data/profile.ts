// All site content lives here. Edit this file to update the portfolio —
// no component changes needed. Everything below comes from the resume.

export const profile = {
  name: 'Hargi Vara',
  role: 'Full Stack Developer (Frontend Focus)',
  tagline:
    'I build fast, interaction-heavy SaaS interfaces with Vue.js, React and Node.js — and add practical AI features where they help users.',
  location: 'Anand, Gujarat, India',
  availability: 'Open to remote roles · Immediate joiner',
  experienceSince: 'April 2022',
  email: 'hargivara2001@gmail.com',
  linkedin: 'https://www.linkedin.com/in/hargi-vara-37a2a7236',
  // Add your GitHub profile URL here to show the GitHub link, e.g. 'https://github.com/your-username'
  github: '',
  resumeFile: '/Hargi_Vara_Resume.pdf',
}

export const about = [
  'I’m a Full Stack Developer with nearly 5 years of experience building SaaS web applications, with a strong focus on the frontend: Vue.js 3, React.js, Nuxt.js and Next.js, backed by Node.js and Express.js REST APIs.',
  'At Alian Software I built a large part of the frontend of AlianHub, a multi-module B2B SaaS platform covering CRM, Project Management, Finance and CMS. I work in an 8-member Agile team delivering projects for international clients, and I mentor 4 junior developers and lead code reviews.',
]

export const highlights = [
  { value: '~5 yrs', label: 'Building production web apps' },
]

export const skills = [
  { group: 'Frontend', items: ['Vue.js 3', 'React.js', 'Nuxt.js', 'Next.js', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Responsive Design'] },
  { group: 'State Management', items: ['Pinia', 'Vuex', 'Redux'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs', 'GraphQL', 'Socket.IO', 'Microservices', 'JWT Auth', 'Role-Based Access Control', 'Third-Party API Integrations'] },
  { group: 'Databases & ORM', items: ['MongoDB', 'MySQL', 'PostgreSQL', 'Firebase', 'Prisma ORM'] },
  { group: 'Mobile', items: ['React Native', 'Expo'] },
  { group: 'AI & Generative AI', items: ['OpenAI API', 'Google Gemini API', 'Prompt Engineering', 'AI Chatbot, Q&A & Workflow Integration', 'AI Translation', 'Translation Caching'] },
  { group: 'AI-Assisted Development', items: ['Claude Code', 'GitHub Copilot', 'ChatGPT', 'Cursor'] },
  { group: 'DevOps & Tools', items: ['Git', 'GitHub', 'GitHub Actions', 'CI/CD', 'Vercel', 'Postman', 'VS Code', 'ClickUp'] },
]

export const experience = {
  title: 'Full Stack Developer',
  company: 'Alian Software',
  location: 'Anand, Gujarat, India',
  period: 'Apr 2022 – Present',
  points: [
    'Develop frontend-focused full stack web and mobile applications for international clients as part of an 8-member development team.',
    'Mentor 4 junior developers and lead code reviews to maintain consistent code quality across client projects.',
    'Collaborate with design, product and QA teams in Agile sprints, tracking work in ClickUp and shipping through Git, GitHub Actions and Vercel.',
  ],
}

export const projects = [
  {
    name: 'AlianHub',
    kind: 'B2B SaaS Platform',
    featured: true,
    stack: ['Vue.js 3', 'Pinia', 'Vuex', 'Tailwind CSS', 'Node.js', 'Express.js', 'MongoDB', 'Socket.IO', 'Firebase', 'OpenAI API', 'Gemini API'],
    points: [
      'Built frontend modules for CRM, Project Management, Finance and CMS in a multi-module SaaS platform used by international enterprise clients.',
      'Created reusable Vue 3 components (data tables, forms, modals, filters) and managed state with Pinia and Vuex.',
      'Developed drag-and-drop Kanban task boards, charts and dashboards, and fully responsive layouts with Tailwind CSS.',
      'Implemented real-time UI updates with Socket.IO and Firebase, plus role-based access control.',
      'Improved performance with lazy loading, code splitting and pagination for large data sets.',
      'Integrated the OpenAI API into AI-powered workflow and chatbot features, and the Google Gemini API into an AI question-and-answer form.',
    ],
  },
    {
    name: 'AI Form Builder',
    kind: 'Personal Project',
    featured: true,
    link: 'https://ai-form-builder-gray.vercel.app/',
    stack: ['Vue 3', 'Google Gemini API', 'Zod', 'Vercel'],
    points: [
      'Generate and edit forms from plain-English prompts with Google Gemini, including field types, options, layout and validation rules, with undo for every AI change.',
      'Drag-and-drop editor with 12 field types, a live preview with working validation, 100-step undo/redo and localStorage autosave.',
      'Export to JSON schema or a standalone Vue 3 component, Zod-checked schema import, full keyboard support and light/dark themes.',
    ],
  },
  {
    name: 'Hotel Booking & Reservation System',
    kind: 'Confidential Client',
    featured: true,
    stack: ['Nuxt.js', 'Vue.js', 'Google Gemini API'],
    points: [
      'Developed the frontend booking flow in Nuxt.js, from room search and availability checks to reservation confirmation.',
      'Built reservation management screens for both guests and hotel administrators.',
      'Integrated the Google Gemini API to translate third-party hotel room notes and related content, writing and optimizing the prompts.',
      'Added translation caching so already-translated content is reused instead of re-sent to the API.',
    ],
  },
  {
    name: 'Social Travel Mobile App',
    kind: 'iOS & Android',
    stack: ['React Native', 'Node.js', 'PostgreSQL', 'Socket.IO', 'Firebase'],
    points: [
      'Cross-platform app that helps travellers discover each other and form travel communities.',
      'Real-time one-to-one and group chat with Socket.IO, and push notifications with Firebase.',
      'Group features (create/join, member management, shared trip coordination) with secure auth and REST APIs.',
    ],
  },
  {
    name: 'Inventory Management System',
    kind: 'Web & Mobile',
    stack: ['Vue.js', 'React Native', 'Node.js', 'PostgreSQL'],
    points: [
      'Web and mobile apps with CRUD operations, real-time stock updates and reporting dashboards.',
      'Optimized database queries to improve API response times for inventory operations.',
    ],
  },
  {
    name: 'Matrimony Platform',
    kind: 'Web',
    stack: ['React.js', 'Node.js', 'MySQL'],
    points: ['Developed matchmaking algorithms and real-time notification APIs.'],
  },
  {
    name: 'Tutorline',
    kind: 'Online Tutoring Platform',
    stack: ['Vue.js', 'Node.js', 'MySQL'],
    points: ['Built secure authentication, session management and a credit-based class booking system.'],
  },
]

export const education = {
  degree: 'Bachelor of Engineering in Computer Engineering',
  school: 'Charusat University, Gujarat, India',
  period: '2018 – 2022',
}
