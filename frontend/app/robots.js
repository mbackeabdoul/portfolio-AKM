import { urlSite } from '../bibliotheque/site'

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/api/'],
      },
    ],
    sitemap: `${urlSite}/sitemap.xml`,
  }
}
