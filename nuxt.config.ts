export default defineNuxtConfig({
  compatibilityDate: '2025-01-01',
  ssr: true,
  css: ['/assets/css/style.css'],
  app: { head: { title: 'علی امراللهی | مهندسی برق و سیستم‌های قدرت', meta: [{ name: 'viewport', content: 'width=device-width, initial-scale=1' }] } },
  nitro: { preset: 'github_pages' }
})
