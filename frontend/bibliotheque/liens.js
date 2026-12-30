export const liens = [
  ['accueil', 'Accueil'],
  ['apropos', 'À propos'],
  ['competences', 'Compétences'],
  ['projets', 'Projets'],
  ['contact', 'Contact'],
]

// Valide une adresse provenant de la base (https://... ou chemin local sûr /... hors //... et /\...)
export function urlSure(valeur, { autoriserCheminRelatif = false } = {}) {
  if (typeof valeur !== 'string') return ''
  const propre = valeur.trim()
  if (!propre || /\s/.test(propre)) return ''

  if (propre.startsWith('https://')) {
    try {
      const url = new URL(propre)
      return url.protocol === 'https:' && url.hostname ? url.href : ''
    } catch {
      return ''
    }
  }

  if (autoriserCheminRelatif && propre.startsWith('/') && !propre.startsWith('//') && !propre.startsWith('/\\')) {
    try {
      const base = 'https://exemple.invalid'
      const url = new URL(propre, base)
      return url.origin === base ? propre : ''
    } catch {
      return ''
    }
  }

  return ''
}

// Construit une URL absolue sans jamais lever d'exception (ex. JSON-LD et Open Graph)
export function urlAbsolueSure(valeur, base, secours = '/img/moi.webp') {
  const valide = urlSure(valeur, { autoriserCheminRelatif: true })
  try {
    return new URL(valide || secours, base).href
  } catch {
    return new URL(secours, 'https://abdoulkhoudoss.netlify.app').href
  }
}
