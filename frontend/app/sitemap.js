import { chargerContenu } from '../bibliotheque/contenu'
import { urlSite } from '../bibliotheque/site'

const DATE_REPLI = '2026-12-30T00:00:00.000Z'

export default async function sitemap() {
  const contenu = await chargerContenu()
  const dates = [
    contenu?.profil?.updatedAt,
    ...(contenu?.projets ?? []).map((p) => p?.updatedAt),
    ...(contenu?.competences ?? []).map((c) => c?.updatedAt),
    ...(contenu?.parcours ?? []).map((e) => e?.updatedAt),
  ]
    .map((valeur) => (valeur ? Date.parse(valeur) : Number.NaN))
    .filter((ts) => Number.isFinite(ts))

  const derniereModification = dates.length > 0 ? new Date(Math.max(...dates)) : new Date(DATE_REPLI)

  return [
    {
      url: urlSite,
      lastModified: derniereModification,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ]
}
