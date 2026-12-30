import Portfolio from '../composants/Portfolio'
import { chargerContenu } from '../bibliotheque/contenu'

// Filet de sécurité : même sans « revalidation », la page est relue au plus tard après une minute
export const revalidate = 60

export async function generateMetadata() {
  const { profil } = await chargerContenu()
  return {
    title: `${profil?.nom || 'Portfolio'} — Développeur web et mobile`,
    description: profil?.accroche?.replaceAll('**', '') || undefined,
  }
}

export default async function Page() {
  const contenu = await chargerContenu()
  return <Portfolio contenu={contenu} />
}
