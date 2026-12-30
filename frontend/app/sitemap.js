import { urlSite } from '../bibliotheque/site'

export default function sitemap() {
  return [
    {
      url: urlSite,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}
