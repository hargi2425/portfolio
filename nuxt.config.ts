export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title: 'Hargi Vara — Full Stack Developer (Frontend Focus)',
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Hargi Vara — Frontend-focused Full Stack Developer with nearly 5 years of experience in Vue.js, React, Nuxt, Next.js and Node.js, plus practical AI integration (OpenAI, Gemini).' },
        { name: 'theme-color', content: '#1f3a8a' },
        { property: 'og:title', content: 'Hargi Vara — Full Stack Developer (Frontend Focus)' },
        { property: 'og:description', content: 'Vue.js · React · Nuxt · Next.js · Node.js · TypeScript · AI integration' },
        { property: 'og:type', content: 'website' },
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
})
