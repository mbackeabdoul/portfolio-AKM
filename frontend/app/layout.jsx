import './globals.css'
import EnregistrerPwa from '../composants/EnregistrerPwa'
import { urlSite } from '../bibliotheque/site'

const titreParDefaut = 'Abdoul Khoudoss Mbacké — Développeur web et mobile'
const descriptionParDefaut =
  'Portfolio d’Abdoul Khoudoss Mbacké, développeur full stack web et mobile à Dakar (Sénégal) : projets, compétences, parcours et contact.'

export const metadata = {
  metadataBase: new URL(urlSite),
  title: titreParDefaut,
  description: descriptionParDefaut,
  keywords: [
    'Abdoul Khoudoss Mbacké',
    'Abdou Khoudoss Mbacké',
    'développeur web Dakar',
    'développeur mobile Dakar',
    'développeur full stack Sénégal',
    'Next.js',
    'NestJS',
    'React',
    'Laravel',
    'Flutter',
    'Sonatel Academy',
    'portfolio',
  ],
  authors: [{ name: 'Abdoul Khoudoss Mbacké', url: urlSite }],
  creator: 'Abdoul Khoudoss Mbacké',
  openGraph: {
    type: 'website',
    locale: 'fr_SN',
    url: urlSite,
    siteName: 'Abdoul Khoudoss Mbacké — Portfolio',
    title: titreParDefaut,
    description: descriptionParDefaut,
    images: [{ url: '/img/moi.webp', alt: titreParDefaut }],
  },
  twitter: {
    card: 'summary_large_image',
    title: titreParDefaut,
    description: descriptionParDefaut,
    images: ['/img/moi.webp'],
  },
  verification: {
    google: process.env.GOOGLE_SITE_VERIFICATION || 'h5iG9QcnBxQUaUDMe82SXrnEet_w6nHfxfMbicb2GB8',
  },
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
  appleWebApp: {
    capable: true,
    title: 'AKM',
    statusBarStyle: 'black',
  },
}

export const viewport = { themeColor: '#0b0f0e' }

// Applique le thème enregistré avant l'affichage, pour éviter un éclair de la mauvaise couleur
const scriptTheme = `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t}catch(e){}`

export default function Layout({ children }) {
  return (
    <html lang="fr" data-theme="sombre" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Anton&family=Caveat:wght@600&family=Instrument+Sans:wght@400;700&display=swap" rel="stylesheet" />
        <script dangerouslySetInnerHTML={{ __html: scriptTheme }} />
      </head>
      <body>
        <EnregistrerPwa />
        {children}
      </body>
    </html>
  )
}
