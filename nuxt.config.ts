import { profile, siteUrl, skills } from './data/profile'

const title = 'Hargi Vara, Full Stack Developer (React, Vue, Node.js)'
const description = 'Full stack developer in Gujarat, India with nearly 5 years of experience building SaaS products with React, Vue 3, Node.js and AI APIs. Open to remote roles.'

const person = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.role,
  url: siteUrl,
  email: `mailto:${profile.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Anand', addressRegion: 'Gujarat', addressCountry: 'IN' },
  alumniOf: 'Charusat University',
  sameAs: [profile.linkedin, profile.github],
  knowsAbout: skills.flatMap(g => g.items),
}

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: false },
  css: ['@fontsource-variable/hanken-grotesk/index.css', '~/assets/css/main.css'],
  // The page is the same for everyone, so build it once and serve it as a static file
  routeRules: { '/': { prerender: true } },
  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      title,
      meta: [
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: description },
        { name: 'color-scheme', content: 'dark' },
        { name: 'theme-color', content: '#0a0d12' },
        { property: 'og:type', content: 'website' },
        { property: 'og:url', content: siteUrl },
        { property: 'og:title', content: title },
        { property: 'og:description', content: description },
        { property: 'og:image', content: `${siteUrl}/og.png` },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: 'Hargi Vara, full stack developer portfolio' },
        { name: 'twitter:card', content: 'summary_large_image' },
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'canonical', href: siteUrl },
      ],
      script: [{ type: 'application/ld+json', innerHTML: JSON.stringify(person) }],
    },
  },
})
