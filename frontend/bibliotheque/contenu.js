import { cache } from 'react'
import contenuSecours from './contenu-secours.json'

const ADRESSE_API = (process.env.API_URL ?? 'http://localhost:3001').replace(/\/+$/, '')

// Récupère tout le contenu du site en une requête, dédupliquée par rendu via React.cache().
// Étiquette « contenu » : l'API la fait expirer après chaque modification dans l'admin.
export const chargerContenu = cache(async function chargerContenu() {
  try {
    const entetes = {}
    const secretBff = process.env.SECRET_BFF?.trim()
    if (secretBff) entetes['x-bff-secret'] = secretBff

    const reponse = await fetch(`${ADRESSE_API}/contenu`, {
      headers: entetes,
      next: { tags: ['contenu'], revalidate: 60 },
      signal: AbortSignal.timeout(4_000),
    })
    if (!reponse.ok) throw new Error(`l'API a répondu ${reponse.status}`)
    const donnees = await reponse.json()
    if (!donnees?.profil?.nom) {
      console.warn('Profil absent en base : contenu de secours utilisé')
      return contenuSecours
    }
    return {
      profil: { ...contenuSecours.profil, ...donnees.profil },
      projets: Array.isArray(donnees.projets) ? donnees.projets : contenuSecours.projets,
      competences: Array.isArray(donnees.competences) ? donnees.competences : contenuSecours.competences,
      parcours: Array.isArray(donnees.parcours) ? donnees.parcours : contenuSecours.parcours,
    }
  } catch (erreur) {
    console.warn(`API injoignable (${erreur.message}) : contenu de secours utilisé`)
    return contenuSecours
  }
})
