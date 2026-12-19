export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],
  app: { head: { title: 'Tidyboard - sample landing page', htmlAttrs: { lang: 'en' },
    meta: [{ name: 'description', content: 'Sample Nuxt 3 landing page: responsive, accessible, validated form.' }] } },
})
