# Hargi Vara, portfolio

Personal portfolio built with Nuxt 3 and Vue 3. One page, no UI library, dark theme, works by touch and keyboard.

**Live:** https://hargivara.vercel.app

## Edit the content

All text, links, skills and projects live in [`data/profile.ts`](data/profile.ts).

- **Resume:** replace the PDF in `public/` and make sure `resumeFile` has the same file name.
- **Add a project:** add an entry to `projects`. Without `visual` it gets a compact card. The pictures are drawn in `components/ProjectVisual.vue`.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Vercel builds the site automatically when the GitHub repository changes.
