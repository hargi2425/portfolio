# Hargi Vara — Portfolio

Personal portfolio built with **Nuxt 3 + Vue 3**. One page, no UI libraries, light and dark mode, fully responsive.

## Edit the content

All text lives in [`data/profile.ts`](data/profile.ts): name, links, skills, experience and projects.
You don't need to touch any component.

- **GitHub link:** set `github: 'https://github.com/your-username'` and it appears in the Contact section.
- **Resume:** replace `public/Hargi_Vara_Resume.pdf` with your latest PDF (keep the same file name).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
```

## Deploy free on Vercel

1. Push this folder to a new GitHub repository.
2. Go to vercel.com → **Add New → Project** → import the repository.
3. Vercel detects Nuxt automatically. Click **Deploy**.
4. Your site is live at `your-project.vercel.app`.

Static build (for Netlify, GitHub Pages or any static host): `npm run generate`, then upload `.output/public`.

## Custom domain (optional)

Buy a domain (e.g. from Cloudflare Registrar, Namecheap or GoDaddy), then in Vercel open
**Project → Settings → Domains**, add the domain and follow the DNS instructions.
