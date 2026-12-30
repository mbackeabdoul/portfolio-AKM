import { createHash, timingSafeEqual } from 'node:crypto'
import { revalidateTag } from 'next/cache'

// Appelée par l'API après chaque modification : le site relit alors le contenu tout de suite
export async function POST(requete) {
  const secretAttendu = process.env.SECRET_REVALIDATION
  if (!secretAttendu) {
    return Response.json({ message: 'Revalidation non configurée' }, { status: 503 })
  }
  const secretFourni = requete.headers.get('x-secret') ?? ''
  const a = createHash('sha256').update(secretFourni).digest()
  const b = createHash('sha256').update(secretAttendu).digest()
  if (!timingSafeEqual(a, b)) {
    return Response.json({ message: 'Interdit' }, { status: 401 })
  }
  revalidateTag('contenu')
  return Response.json({ revalide: true })
}
