import { cookies } from 'next/headers'

const ADRESSE_API = (process.env.API_URL ?? 'http://localhost:3001').replace(/\/+$/, '')
const SEPT_JOURS = 7 * 24 * 60 * 60

// Vérifie l'e-mail et le mot de passe auprès de l'API, puis garde le jeton dans un cookie « httpOnly »
export async function POST(requete) {
  const identifiants = await requete.json().catch(() => ({}))
  const entetes = { 'content-type': 'application/json' }
  const adresseVisiteur = requete.headers.get('x-forwarded-for')
  if (adresseVisiteur) entetes['x-forwarded-for'] = adresseVisiteur

  let reponse
  try {
    reponse = await fetch(`${ADRESSE_API}/authentification/connexion`, {
      method: 'POST',
      headers: entetes,
      body: JSON.stringify({ email: identifiants.email, motDePasse: identifiants.motDePasse }),
      cache: 'no-store',
      signal: AbortSignal.timeout(10_000),
    })
  } catch {
    return Response.json({ message: 'L’API ne répond pas' }, { status: 502 })
  }
  const donnees = await reponse.json().catch(() => ({}))
  if (!reponse.ok) {
    const message =
      reponse.status === 429
        ? 'Trop de tentatives : réessayez dans une minute'
        : reponse.status >= 500
          ? donnees.message || 'Service d’authentification indisponible'
          : 'E-mail ou mot de passe incorrect'
    return Response.json({ message }, { status: reponse.status })
  }
  if (typeof donnees.jeton !== 'string' || !donnees.jeton) {
    return Response.json({ message: 'Réponse invalide du serveur d’authentification' }, { status: 502 })
  }

  // Le cookie « secure » n'est accepté que sur https : on le demande seulement si le site est servi en https
  const protoProxy = requete.headers.get('x-forwarded-proto')?.split(',')[0]?.trim()
  const enHttps = protoProxy === 'https' || requete.nextUrl.protocol === 'https:'
  ;(await cookies()).set('jeton', donnees.jeton, {
    httpOnly: true,
    sameSite: 'lax',
    secure: enHttps,
    path: '/',
    maxAge: SEPT_JOURS,
  })
  return Response.json({ connecte: true })
}
