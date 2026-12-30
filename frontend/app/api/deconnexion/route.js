import { cookies } from 'next/headers'
import { memeOrigine } from '../../../bibliotheque/securite-bff'

const ENTETES_SANS_CACHE = { 'cache-control': 'no-store, private' }

export async function POST(requete) {
  if (!memeOrigine(requete)) {
    return Response.json({ message: 'Origine non autorisée' }, { status: 403, headers: ENTETES_SANS_CACHE })
  }
  ;(await cookies()).delete({ name: 'jeton', path: '/' })
  return Response.json({ deconnecte: true }, { headers: ENTETES_SANS_CACHE })
}
