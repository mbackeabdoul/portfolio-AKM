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

// Normalise un numéro de téléphone en chiffres internationaux (sans "+"), avec indicatif Sénégal (+221) par défaut
export function normaliserTelephone(telephone) {
  if (typeof telephone !== 'string') return ''
  const brut = telephone.trim()
  if (!brut) return ''

  const sansSeparateurs = brut.replace(/[\s.()-]/g, '')
  let chiffres = ''
  if (sansSeparateurs.startsWith('+')) {
    chiffres = sansSeparateurs.slice(1)
  } else if (sansSeparateurs.startsWith('00')) {
    chiffres = sansSeparateurs.slice(2)
  } else if (sansSeparateurs.startsWith('221') && sansSeparateurs.length > 9) {
    chiffres = sansSeparateurs
  } else {
    chiffres = `221${sansSeparateurs}`
  }

  if (!/^\d{8,15}$/.test(chiffres)) return ''
  return chiffres
}

// Formate un numéro pour tel: sans doubler l'indicatif +221
export function lienTelephone(telephone) {
  const chiffres = normaliserTelephone(telephone)
  return chiffres ? `tel:+${chiffres}` : ''
}

// Construit un lien direct WhatsApp (https://wa.me/...) avec message pré-rempli optionnel
export function lienWhatsapp(telephone, message = '') {
  const chiffres = normaliserTelephone(telephone)
  if (!chiffres) return ''
  const texte = typeof message === 'string' ? message.trim() : ''
  return texte
    ? `https://wa.me/${chiffres}?text=${encodeURIComponent(texte)}`
    : `https://wa.me/${chiffres}`
}
