// Demande à Cloudinary une image plus légère (format et qualité automatiques, largeur donnée)
export function optimiser(adresse, largeur = 900) {
  if (typeof adresse !== 'string' || !adresse) return adresse
  try {
    const url = new URL(adresse)
    if (url.protocol !== 'https:' || url.hostname !== 'res.cloudinary.com' || !url.pathname.includes('/upload/')) {
      return adresse
    }
    return adresse.replace('/upload/', `/upload/f_auto,q_auto,w_${largeur}/`)
  } catch {
    return adresse
  }
}
