import './globals.css'

export const metadata = {
  title: 'Portfolio — Développeur web et mobile',
  description: 'Portfolio d’un développeur web et mobile à Dakar : projets, compétences, parcours et contact.',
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
      <body>{children}</body>
    </html>
  )
}
