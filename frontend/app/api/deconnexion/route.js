import { cookies } from 'next/headers'

export async function POST() {
  ;(await cookies()).delete('jeton')
  return Response.json({ deconnecte: true })
}
