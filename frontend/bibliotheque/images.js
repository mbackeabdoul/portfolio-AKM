// Demande à Cloudinary une image plus légère (format et qualité automatiques, largeur donnée)
export function optimiser(adresse, largeur = 900) {
  if (!adresse || !adresse.includes('res.cloudinary.com') || !adresse.includes('/upload/')) return adresse
  return adresse.replace('/upload/', `/upload/f_auto,q_auto,w_${largeur}/`)
}
