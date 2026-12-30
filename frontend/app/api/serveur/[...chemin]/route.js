import { cookies } from 'next/headers'
import { appliquerEntetesBff, memeOrigine } from '../../../../bibliotheque/securite-bff'

const ADRESSE_API = (process.env.API_URL ?? 'http://localhost:3001').replace(/\/+$/, '')
const RESSOURCES_AUTORISEES = new Set(['projets', 'competences', 'parcours', 'profil', 'messages', 'televersements', 'contenu'])
const SEGMENT_VALIDE = /^[a-zA-Z0-9_-]+$/
const ENTETES_SANS_CACHE = { 'cache-control': 'no-store, private' }

// Passerelle : le navigateur parle au site, le site parle à l'API en ajoutant le jeton de connexion.
// Ainsi l'API peut rester privée et le jeton n'est jamais lisible par le JavaScript de la page.
async function relayer(requete, { params }) {
  const aUnCorps = !['GET', 'HEAD'].includes(requete.method)
  if (aUnCorps && !memeOrigine(requete)) {
    return Response.json({ message: 'Origine non autorisée' }, { status: 403, headers: ENTETES_SANS_CACHE })
  }

  const { chemin } = await params
  if (
    !Array.isArray(chemin) ||
    chemin.length === 0 ||
    !RESSOURCES_AUTORISEES.has(chemin[0]) ||
    !chemin.every((segment) => SEGMENT_VALIDE.test(segment))
  ) {
    return Response.json({ message: 'Introuvable' }, { status: 404, headers: ENTETES_SANS_CACHE })
  }

  const entetes = new Headers()
  const typeContenu = requete.headers.get('content-type')
  if (typeContenu) entetes.set('content-type', typeContenu)
  appliquerEntetesBff(entetes, requete)
  const jeton = (await cookies()).get('jeton')?.value
  if (jeton) entetes.set('authorization', `Bearer ${jeton}`)

  try {
    const reponse = await fetch(`${ADRESSE_API}/${chemin.join('/')}${new URL(requete.url).search}`, {
      method: requete.method,
      headers: entetes,
      body: aUnCorps ? requete.body : undefined,
      duplex: 'half',
      cache: 'no-store',
      signal: AbortSignal.timeout(45_000),
    })
    const sansCorps = reponse.status === 204 || reponse.status === 304
    return new Response(sansCorps ? null : reponse.body, {
      status: reponse.status,
      headers: {
        'content-type': reponse.headers.get('content-type') ?? 'application/json',
        ...ENTETES_SANS_CACHE,
      },
    })
  } catch {
    return Response.json({ message: 'L’API ne répond pas' }, { status: 502, headers: ENTETES_SANS_CACHE })
  }
}

export { relayer as GET, relayer as POST, relayer as PATCH, relayer as PUT, relayer as DELETE }
