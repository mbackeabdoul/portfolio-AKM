import { cookies } from 'next/headers'
import Connexion from '../../administration/Connexion'
import TableauDeBord from '../../administration/TableauDeBord'

const ADRESSE_API = (process.env.API_URL ?? 'http://localhost:3001').replace(/\/+$/, '')

// Toujours recalculée : on regarde à chaque visite si le cookie de connexion est valable
export const dynamic = 'force-dynamic'

async function sessionValide() {
  const jeton = (await cookies()).get('jeton')?.value
  if (!jeton) return false
  try {
    const reponse = await fetch(`${ADRESSE_API}/authentification/moi`, {
      headers: { authorization: `Bearer ${jeton}` },
      cache: 'no-store',
      signal: AbortSignal.timeout(15_000),
    })
    return reponse.ok
  } catch {
    return false
  }
}

export default async function PageAdministration() {
  return (await sessionValide()) ? <TableauDeBord /> : <Connexion />
}
