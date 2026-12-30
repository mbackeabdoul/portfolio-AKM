export const urlSite = (
  process.env.SITE_URL ||
  process.env.URL ||
  'https://abdoulkhoudoss.netlify.app'
).replace(/\/+$/, '')
