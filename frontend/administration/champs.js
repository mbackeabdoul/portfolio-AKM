// Description de chaque formulaire de l'administration.
// Types : texte, zone (texte long), liste (une valeur par ligne), nombre, case, choix, image, fichier

export const champsProjet = [
  { nom: 'nom', etiquette: 'Nom du projet', type: 'texte', requis: true },
  { nom: 'groupe', etiquette: 'Groupe (sert de filtre sur le site)', type: 'texte', suggestions: ['Sonatel Academy', 'Stages', 'Autres'] },
  { nom: 'type', etiquette: 'Type de projet', type: 'texte', aide: 'Ex. : Réservation de salles · Volkeno' },
  { nom: 'resume', etiquette: 'Résumé', type: 'zone', aide: 'Une ou deux phrases : à quoi sert le projet ?' },
  { nom: 'points', etiquette: 'Ce que j’ai fait', type: 'liste', aide: 'Un point par ligne (2 ou 3 suffisent).' },
  { nom: 'technos', etiquette: 'Technologies', type: 'liste', aide: 'Une technologie par ligne. Les logos s’affichent pour React, Laravel, Docker, etc.' },
  { nom: 'image', etiquette: 'Capture d’écran', type: 'image' },
  { nom: 'lien', etiquette: 'Lien de la démo', type: 'texte', placeholder: 'https://…' },
  { nom: 'code', etiquette: 'Lien du code (GitHub)', type: 'texte', placeholder: 'https://github.com/…' },
  { nom: 'animation', etiquette: 'Animation à la place de la capture', type: 'choix', options: [['', 'Aucune'], ['transfert', 'Transfert d’argent (Tingma)']] },
  { nom: 'vedette', etiquette: 'Afficher en grande carte, pleine largeur', type: 'case' },
  { nom: 'publie', etiquette: 'Visible sur le site', type: 'case' },
  { nom: 'ordre', etiquette: 'Position (1 = en premier)', type: 'nombre' },
]

export const champsCompetence = [
  { nom: 'categorie', etiquette: 'Catégorie', type: 'texte', requis: true },
  { nom: 'technos', etiquette: 'Technologies', type: 'liste', aide: 'Une par ligne.' },
  { nom: 'ordre', etiquette: 'Position (1 = en premier)', type: 'nombre' },
]

export const champsEtape = [
  { nom: 'date', etiquette: 'Date ou période', type: 'texte', requis: true, aide: 'Ex. : 2024 – 2025' },
  { nom: 'titre', etiquette: 'Titre', type: 'texte', requis: true },
  { nom: 'texte', etiquette: 'Description courte', type: 'zone' },
  { nom: 'ordre', etiquette: 'Position (1 = en premier)', type: 'nombre' },
]

export const champsProfil = [
  { nom: 'nom', etiquette: 'Nom complet', type: 'texte' },
  { nom: 'etiquette', etiquette: 'Sous le nom (page d’accueil)', type: 'texte' },
  { nom: 'titre', etiquette: 'Grand titre de l’accueil', type: 'liste', aide: 'Une ligne par ligne du titre (3 lignes en tout).' },
  { nom: 'accroche', etiquette: 'Phrase d’accroche', type: 'zone', aide: 'Entourez les mots en gras de deux étoiles : **patience**.' },
  { nom: 'mantra', etiquette: 'Mots manuscrits à côté de la photo', type: 'liste', aide: 'Un mot par ligne.' },
  { nom: 'photoPortrait', etiquette: 'Photo de l’accueil', type: 'image', aide: 'Laissez vide pour garder la photo d’origine.' },
  { nom: 'aProposAccroche', etiquette: 'À propos : phrase d’accroche', type: 'texte' },
  { nom: 'aPropos', etiquette: 'À propos : texte', type: 'zone' },
  { nom: 'photoBureau', etiquette: 'Photo de la section À propos', type: 'image', aide: 'Optionnel : laissez vide pour afficher la section À propos sans image.' },
  { nom: 'stages', etiquette: 'Nombre de stages', type: 'nombre' },
  { nom: 'formations', etiquette: 'Nombre de formations', type: 'nombre' },
  { nom: 'contactTexte', etiquette: 'Phrase de la section Contact', type: 'texte' },
  { nom: 'email', etiquette: 'E-mail', type: 'texte' },
  { nom: 'telephone', etiquette: 'Téléphone (sans l’indicatif)', type: 'texte' },
  { nom: 'github', etiquette: 'Lien GitHub', type: 'texte', placeholder: 'https://github.com/…' },
  { nom: 'linkedin', etiquette: 'Lien LinkedIn', type: 'texte', placeholder: 'https://www.linkedin.com/in/…' },
  { nom: 'cv', etiquette: 'CV (PDF)', type: 'fichier', aide: 'Envoyez un PDF, ou gardez /cv.pdf pour le fichier du site.' },
]

export const configurations = {
  projets: { chemin: 'projets', titre: 'Projets', nouveau: 'Nouveau projet', champs: champsProjet, valeursParDefaut: { publie: true, groupe: 'Autres' }, nomElement: (element) => element.nom, detailElement: (element) => `${element.groupe}${element.publie ? '' : ' · masqué'}${element.vedette ? ' · grande carte' : ''}` },
  competences: { chemin: 'competences', titre: 'Compétences', nouveau: 'Nouvelle catégorie', champs: champsCompetence, valeursParDefaut: {}, nomElement: (element) => element.categorie, detailElement: (element) => element.technos.join(' · ') },
  parcours: { chemin: 'parcours', titre: 'Parcours', nouveau: 'Nouvelle étape', champs: champsEtape, valeursParDefaut: {}, nomElement: (element) => element.titre, detailElement: (element) => element.date },
}
