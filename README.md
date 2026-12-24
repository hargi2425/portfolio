# Hargi Vara, portfolio

Portfolio built with Nuxt 3 and Vue 3. One page, no UI library, works by touch and keyboard.

**Live:** https://hargivara.vercel.app

## Edit the content

All text, links, skills and projects live in [`data/profile.ts`](data/profile.ts).

- **Resume:** replace the PDF in `public/` and make sure `resumeFile` has the same file name.
- **Client work:** add an entry to `projects`.
- **Add a product with a screenshot:** add an entry to `products`, and put a screenshot in `public/work`: `id.webp` (1280 × 800). Leave out `live` until it is online.

## Run locally

```bash
npm install
npm run dev
```

## Deploy

Vercel builds the site automatically when the GitHub repository changes.
