const NOM_CACHE = 'akm-portfolio-v1'
const RESSOURCES_BASE = ['/', '/manifest.webmanifest', '/icons/icon-192.png', '/icons/icon-512.png', '/img/moi.webp']

self.addEventListener('install', (evenement) => {
  evenement.waitUntil(
    caches
      .open(NOM_CACHE)
      .then((cache) => cache.addAll(RESSOURCES_BASE))
      .catch(() => {})
      .then(() => self.skipWaiting()),
  )
})

self.addEventListener('activate', (evenement) => {
  evenement.waitUntil(
    caches
      .keys()
      .then((cles) => Promise.all(cles.filter((cle) => cle !== NOM_CACHE).map((cle) => caches.delete(cle))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (evenement) => {
  const { request } = evenement
  if (request.method !== 'GET') return

  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return

  // Ne jamais intercepter ni mettre en cache l'administration et les routes API
  if (url.pathname.startsWith('/api/') || url.pathname.startsWith('/admin')) return

  // Navigation HTML : réseau d'abord pour garder le contenu ISR frais, repli hors ligne sur le cache
  if (request.mode === 'navigate') {
    evenement.respondWith(
      fetch(request)
        .then((reponse) => {
          if (reponse.ok && url.pathname === '/') {
            const copie = reponse.clone()
            caches.open(NOM_CACHE).then((cache) => cache.put('/', copie)).catch(() => {})
          }
          return reponse
        })
        .catch(async () => (await caches.match(request)) || (await caches.match('/')) || Response.error()),
    )
    return
  }

  // Ressources statiques : cache immédiat + mise à jour en arrière-plan
  const estStatique =
    url.pathname.startsWith('/_next/static/') ||
    url.pathname.startsWith('/icons/') ||
    url.pathname.startsWith('/img/') ||
    url.pathname.startsWith('/tech/') ||
    url.pathname === '/manifest.webmanifest'

  if (estStatique) {
    const cachePromesse = caches.open(NOM_CACHE)
    let ecritureCache = Promise.resolve()
    const reseauPromesse = fetch(request).then((reponse) => {
      if (reponse.ok) {
        const copie = reponse.clone()
        ecritureCache = cachePromesse.then((cache) => cache.put(request, copie)).catch(() => {})
      }
      return reponse
    })
    evenement.waitUntil(reseauPromesse.catch(() => {}).then(() => ecritureCache))
    evenement.respondWith(
      cachePromesse.then(async (cache) => {
        const enCache = await cache.match(request)
        if (enCache) return enCache
        return reseauPromesse.catch(() => Response.error())
      }),
    )
  }
})
