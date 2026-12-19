# Nuxt 3 sample landing page

A responsive, accessible one-page site built with **Nuxt 3, Vue 3 and TypeScript**. The product ("Tidyboard") is made up.

- Mobile-first layout (CSS grid, no framework), keyboard focus styles, labelled form fields, `aria-invalid` errors
- Contact form with tested validation (`composables/validateContact.ts`, Vitest)
- Static-ready: `npm run generate` outputs a site you can host free on Cloudflare Pages, Netlify or Vercel

```bash
npm install
npm run dev     # http://localhost:3000
npm test
npm run generate
```
