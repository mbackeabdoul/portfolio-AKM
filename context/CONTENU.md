# Identité éditoriale & Contenu

## Positionnement du portfolio

- **Nom** : Abdoul Khoudoss Mbacké
- **Titre** : Développeur full stack web & mobile · Sonatel Academy P8 (Dakar, Sénégal)
- **Angle éditorial** : parcours authentique *ndongo daara* (école coranique et sciences islamiques → certification Bakeli School of Technology → 2 stages chez Volkeno et Oukhiri Digital → Sonatel Academy P8), accompagnement projet de bout en bout (analyse du besoin client, cahier des charges, modélisation UML, développement, déploiement et maintenance).
- **Liens publics** :
  - GitHub : `https://github.com/mbackeabdoul`
  - LinkedIn : `https://www.linkedin.com/in/abdou-khoudoss-mbacke-bb7746185`
  - CV : `/cv.pdf` (`frontend/public/cv.pdf`, surchargeable depuis `/admin`)

## Collections MongoDB (`portfolio`)

Initialisées par `backend/src/graine/graine.ts` depuis `backend/src/graine/donnees-initiales.json` :

- **Profil (`1` document)** : nom, étiquette, titre hero, accroche, mantra, textes *À propos*, compteurs (stages, formations), coordonnées, liens sociaux, URLs photos & CV.
- **Projets (`10` documents)** : ordre, visibilité (`publie`), mise en avant (`vedette`), groupe, type, résumé, points clés, technologies, image Cloudinary, lien démo et code source.
- **Compétences (`6` documents)** : catégories et technologies associées (affichées en grille de 6 blocs).
- **Parcours (`7` documents)** : étapes chronologiques (formations et expériences).
- **Messages** : messages reçus depuis le formulaire de contact public, consultables et gérables depuis `/admin`.

## Mise à jour du contenu

- **Au quotidien** : se connecter sur `https://abdoulkhoudoss.netlify.app/admin` pour ajouter/modifier/masquer des projets, compétences, étapes de parcours, textes, photos ou lire les messages. Chaque enregistrement déclenche automatiquement une revalidation du site public.
- **Réinitialisation complète (attention : destructif)** :
  ```bash
  cd backend
  npm run graine -- --reinitialiser
  ```
- **Contenu de secours** : si le texte de référence change beaucoup, garder `frontend/bibliotheque/contenu-secours.json` synchronisé avec le contenu principal en base pour un affichage cohérent lors des cold starts Render.
