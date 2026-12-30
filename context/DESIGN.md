# Guide de refonte du design (brief pour tout futur agent)

Ce document permet de **refaire entièrement le design du portfolio** (à partir d'une nouvelle maquette Figma, d'une capture d'écran ou d'un site d'inspiration) **sans casser** le backend NestJS, MongoDB Atlas, l'interface `/admin`, la revalidation ISR, le SEO ni les déploiements Render/Netlify.

---

## 1. Zone modifiable vs fichiers intouchables

### Fichiers que l'agent PEUT refaire librement (100 % design public)
- `frontend/composants/*` — Toutes les sections publiques (`Portfolio.jsx`, `Navigation.jsx`, `Accueil.jsx`, `Projets.jsx`, `Competences.jsx`, `Contact.jsx`, etc.). Peuvent être remplacées, renommées ou simplifiées tant que `frontend/app/page.jsx` rend le composant racine avec `{ contenu }`.
- `frontend/app/globals.css` — Tous les styles du site public (palette, typographie, grilles, responsive, thème clair/sombre).
- `frontend/app/layout.jsx` — **Uniquement** le chargement des polices, `viewport.themeColor`, les attributs de thème et le wrapper HTML (conserver `metadata`, `metadataBase`, `openGraph`, `twitter`, `verification.google`).
- `frontend/public/img/*` et `frontend/public/tech/*` — Visuels locaux et icônes de technologies.

### Fichiers à NE PAS casser (socle technique, admin, SEO, infra)
- `backend/*` — Ne pas modifier les schémas ni les routes sans besoin métier explicite.
- `frontend/app/api/*` — Proxy BFF (`/api/connexion`, `/api/deconnexion`, `/api/revalider`, `/api/serveur/[...chemin]`).
- `frontend/app/admin/*` et `frontend/administration/*` — Interface d'administration (`admin.css` est isolé de `globals.css`, mais vérifier que les styles globaux dans `globals.css` ne cassent pas `/admin` !).
- `frontend/bibliotheque/contenu.js` — Chargement ISR + fallback `contenu-secours.json`.
- `frontend/bibliotheque/site.js` — URL canonique centrale.
- `frontend/app/robots.js` et `frontend/app/sitemap.js` — Fichiers SEO.
- `frontend/app/page.jsx` — Conserver `export const revalidate = 60`, `generateMetadata()` (avec `canonical: '/'` et `robots: index, follow` ici uniquement, **jamais** dans `layout.jsx`) et le script JSON-LD `Person` échappé (`replaceAll('<', '\\u003c')`).
- `netlify.toml` et `render.yaml` — Configurations de déploiement.

---

## 2. Contrat exact des données (`contenu`)

`frontend/app/page.jsx` appelle `chargerContenu()` et passe l'objet `contenu` au composant racine du design. Pour que le site reste **100 % pilotable depuis `/admin`**, le nouveau design doit consommer ces champs exacts :

### `contenu.profil` (objet)
| Champ | Type | Notes |
| --- | --- | --- |
| `nom` | `string` | Ex. `"Abdoul Khoudoss Mbacké"` |
| `etiquette` | `string` | Sous-titre / badge discret (ex. `"Développeur web & mobile · Sonatel Academy P8"`) |
| `titre` | `string[]` | Lignes du grand titre hero |
| `accroche` | `string` | Peut contenir `**mots en gras**` (rendu via `frontend/bibliotheque/gras.jsx` ou équivalent sécurisé sans `dangerouslySetInnerHTML`) |
| `mantra` | `string[]` | Ex. `["Apprendre.", "Comprendre.", "Construire."]` |
| `aProposAccroche` | `string` | Phrase d'introduction *À propos* |
| `aPropos` | `string` | Paragraphe biographique complet |
| `stages` | `number` | Nombre de stages (ex. `2`) |
| `formations` | `number` | Nombre de formations (ex. `3`) |
| `contactTexte` | `string` | Texte d'accroche de la section Contact |
| `email` | `string` | Adresse e-mail publique |
| `telephone` | `string` | Numéro de téléphone public |
| `github` | `string` | URL `https://...` (vérifier qu'elle est non vide et commence par `https://`) |
| `linkedin` | `string` | URL `https://...` |
| `cv` | `string` | URL Cloudinary ou `/cv.pdf` par défaut |
| `photoPortrait` | `string` | URL Cloudinary si définie, sinon fallback `/img/moi.webp` |
| `photoBureau` | `string` | Optionnel (URL Cloudinary si définie ; vide par défaut : pas d'image affichée dans *À propos*) |

### `contenu.projets` (tableau trié par `ordre`)
| Champ | Type | Notes |
| --- | --- | --- |
| `_id` | `string` | Clé React (fallback sur `nom` en mode secours) |
| `nom` | `string` | Titre du projet |
| `groupe` | `string` | Contexte (ex. `"Sonatel Academy"`, `"Bakeli"`, `"Personnel"`) |
| `type` | `string` | Catégorie (ex. `"Application de transfert d’argent"`) |
| `resume` | `string` | Description courte |
| `points` | `string[]` | Liste de points fonctionnels/techniques |
| `technos` | `string[]` | Stack utilisée |
| `image` | `string` | URL Cloudinary d'une vraie capture d'écran (peut être `""`) |
| `lien` | `string` | URL démo `https://...` (optionnel) |
| `code` | `string` | URL dépôt `https://...` (optionnel) |
| `animation` | `string` | Optionnel (hérité de l'ancien design, peut être ignoré dans un nouveau design) |
| `vedette` | `boolean` | Projet mis en avant |
| `publie` | `boolean` | Filtré côté API (`true` uniquement sur `/contenu`) |

### `contenu.competences` (tableau trié par `ordre`)
| Champ | Type | Notes |
| --- | --- | --- |
| `categorie` | `string` | Nom du bloc (6 blocs actuellement en base) |
| `technos` | `string[]` | Liste de technologies |

### `contenu.parcours` (tableau trié par `ordre`)
| Champ | Type | Notes |
| --- | --- | --- |
| `date` | `string` | Période ou année |
| `titre` | `string` | Intitulé de l'étape |
| `texte` | `string` | Description |

*(Note : `contenu.parcours` existe en base et dans `/admin`, libre au nouveau design de l'afficher ou non selon la maquette choisie.)*

### Formulaire de contact (`POST /api/serveur/messages`)
Le formulaire de contact du nouveau design doit envoyer une requête `POST` en JSON vers **`/api/serveur/messages`** (jamais directement vers Render) avec exactement ces champs :
```json
{
  "nom": "string (requis, max 100)",
  "email": "email valide (requis, max 200)",
  "message": "string (requis, max 3000)",
  "_gotcha": "champ caché honeypot anti-spam (doit rester vide pour un humain)"
}
```
- Rate limit backend : 5 messages / minute / IP.
- Gérer proprement les états `repos`, `envoi`, `reussi`, `echec` avec `aria-live="polite"`.

---

## 3. Consignes anti-« effet IA » pour la future refonte

Le propriétaire trouve que le design actuel ressemble encore trop à un site généré par IA. Lors d'une refonte, appliquer strictement ces principes :

1. **Partir d'une vraie référence visuelle fournie par le propriétaire** (maquette Figma, captures ou 1-2 sites réels choisis par lui) plutôt que d'inventer un template générique.
2. **Éviter les clichés visuels IA** :
   - Pas de gradients néon/verre dépoli génériques ni d'effets lumineux artificiels gratuits.
   - Pas de micro-animations gadgets partout (privilégier des transitions rares, sèches et maîtrisées — ou du CSS pur sobre).
   - Pas de cartes toutes identiques remplies de pills/badges colorés partout.
   - Pas de statistiques gonflées ni de formulations marketing creuses.
3. **Privilégier l'authenticité et le concret** :
   - Typographie forte, hiérarchie éditoriale claire, respiration (espaces blancs généreux), rythme asymétrique ou grille assumée.
   - Mettre en valeur de **vraies captures d'écran** des projets (téléversées via `/admin` sur Cloudinary) plutôt que des illustrations/animations abstraites.
   - Préserver la sobriété et l'authenticité du ton éditorial (parcours *ndongo daara* → Sonatel Academy P8 → développeur full stack à Dakar).
4. **Sécurité & qualité à vérifier après toute refonte** :
   - Tous les liens externes issus de la base (`github`, `linkedin`, `lien`, `code`, `cv`) doivent être validés (`https://` ou chemin relatif sûr `/...`) — utiliser `urlSure` dans `frontend/bibliotheque/liens.js`.
   - Vérifier que `/admin` reste visuellement intact et fonctionnel (les styles de `globals.css` ne doivent pas écraser `admin.css`).
   - Tester en mobile (`375px`), tablette et desktop, puis exécuter `npm run build` dans `frontend/` et vérifier les balises SEO (`canonical`, `og:*`, JSON-LD, `/robots.txt`, `/sitemap.xml`, `noindex` sur `/admin` et 404).
