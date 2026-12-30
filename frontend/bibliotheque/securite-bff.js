import { urlSite } from './site.js'

function originesAutorisees(requete) {
  const autorisees = new Set()
  try {
    autorisees.add(new URL(urlSite).origin)
  } catch {}
  try {
    if (requete.url) autorisees.add(new URL(requete.url).origin)
  } catch {}
  const hote = requete.headers.get('x-forwarded-host')?.split(',')[0]?.trim() || requete.headers.get('host')?.trim()
  const proto = requete.headers.get('x-forwarded-proto')?.split(',')[0]?.trim() || 'https'
  if (hote) {
    autorisees.add(`${proto}://${hote}`)
    autorisees.add(`http://${hote}`)
    autorisees.add(`https://${hote}`)
  }
  return autorisees
}

// Bloque les requêtes cross-site (CSRF) sur les routes mutantes du BFF
export function memeOrigine(requete) {
  const secFetchSite = requete.headers.get('sec-fetch-site')?.trim().toLowerCase()
  if (secFetchSite === 'cross-site') return false

  const origine = requete.headers.get('origin')?.trim()
  if (!origine) return true

  return originesAutorisees(requete).has(origine)
}

// Ajoute le secret partagé BFF (si configuré) et l'IP client réelle pour le rate limiting
export function appliquerEntetesBff(entetes, requete) {
  const secretBff = process.env.SECRET_BFF?.trim()
  if (secretBff) entetes.set('x-bff-secret', secretBff)

  const ipNetlify = requete?.headers?.get('x-nf-client-connection-ip')?.trim()
  const ipTransmise = requete?.headers?.get('x-forwarded-for')?.trim()
  const ipClient = ipNetlify || ipTransmise?.split(',')[0]?.trim()
  if (ipClient) entetes.set('x-client-ip', ipClient)
  if (ipTransmise) entetes.set('x-forwarded-for', ipTransmise)
}
