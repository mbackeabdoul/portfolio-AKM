export default function manifest() {
  return {
    name: 'Abdoul Khoudoss Mbacké — Portfolio',
    short_name: 'AKM',
    description:
      'Portfolio d’Abdoul Khoudoss Mbacké, développeur full stack web et mobile à Dakar (Sénégal) : projets, compétences, parcours et contact.',
    start_url: '/',
    scope: '/',
    display: 'standalone',
    background_color: '#0b0f0e',
    theme_color: '#0b0f0e',
    lang: 'fr',
    icons: [
      { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
      { src: '/icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
    ],
  }
}
