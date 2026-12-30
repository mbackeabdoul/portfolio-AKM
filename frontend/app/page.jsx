import Portfolio from '../composants/Portfolio'
import { chargerContenu } from '../bibliotheque/contenu'
import { urlSite } from '../bibliotheque/site'

// Filet de sécurité : même sans « revalidation », la page est relue au plus tard après une minute
export const revalidate = 60

export async function generateMetadata() {
  const { profil } = await chargerContenu()
  const nom = profil?.nom || 'Abdoul Khoudoss Mbacké'
  const titre = `${nom} — Développeur web et mobile`
  const description =
    profil?.accroche?.replaceAll('**', '') ||
    'Portfolio d’Abdoul Khoudoss Mbacké, développeur full stack web et mobile à Dakar (Sénégal).'
  const image = profil?.photoPortrait || '/img/moi.webp'

  return {
    title: titre,
    description,
    alternates: { canonical: '/' },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type: 'website',
      locale: 'fr_SN',
      url: urlSite,
      siteName: `${nom} — Portfolio`,
      title: titre,
      description,
      images: [{ url: image, alt: titre }],
    },
    twitter: {
      card: 'summary_large_image',
      title: titre,
      description,
      images: [image],
    },
  }
}

export default async function Page() {
  const contenu = await chargerContenu()
  const profil = contenu?.profil
  const image = profil?.photoPortrait || '/img/moi.webp'
  const donneesStructurees = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profil?.nom || 'Abdoul Khoudoss Mbacké',
    jobTitle: 'Développeur full stack web et mobile',
    url: urlSite,
    image: new URL(image, urlSite).href,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Dakar',
      addressCountry: 'SN',
    },
    sameAs: [profil?.github, profil?.linkedin].filter(
      (lien) => typeof lien === 'string' && lien.startsWith('https://'),
    ),
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(donneesStructurees).replaceAll('<', '\\u003c'),
        }}
      />
      <Portfolio contenu={contenu} />
    </>
  )
}
