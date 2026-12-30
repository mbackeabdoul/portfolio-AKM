# Portfolio : Next.js + NestJS + MongoDB + Cloudinary

Le même portfolio, mais son contenu (projets, compétences, parcours, textes, photos) est dans une base de données. Tu le modifies depuis une **page admin**, sans toucher au code.

```
Visiteur  →  site Next.js (port 3000)  →  API NestJS (port 3001)  →  MongoDB
Toi       →  /admin (connexion)        →  API NestJS              →  MongoDB + Cloudinary (photos, PDF)
```

- `backend/` : l'API NestJS (données, connexion, envoi des images vers Cloudinary, messages du formulaire de contact).
- `frontend/` : le site Next.js (pages publiques et page `/admin`).

## Démarrage (première fois)

### 1. MongoDB

```
docker compose up -d
```

### 2. Cloudinary (pour les photos)

1. Crée un compte gratuit sur cloudinary.com.
2. Dans le tableau de bord, copie la ligne **API Environment variable** (elle commence par `cloudinary://`).

### 3. Le backend (API)

```
cd backend
cp .env.example .env
npm install
npm run mot-de-passe -- "ton mot de passe d'au moins 10 caractères"
```

La dernière commande affiche une ligne `ADMIN_MOT_DE_PASSE_HASH='...'` : colle-la dans `backend/.env`.
Remplis aussi dans `backend/.env` : `JWT_SECRET` (une longue chaîne au hasard), `CLOUDINARY_URL` (étape 2) et `SECRET_REVALIDATION`.

Puis remplis la base avec ton contenu actuel et lance l'API :

```
npm run graine
npm run start:dev
```

### 4. Le frontend (site)

```
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

`SECRET_REVALIDATION` doit être **identique** dans `backend/.env` et `frontend/.env.local`.

- Site : http://localhost:3000
- Administration : http://localhost:3000/admin

## Utiliser l'administration

- **Projets** : ajouter, modifier, supprimer, monter ou descendre, masquer (« Visible sur le site » décoché). Chaque projet peut avoir une capture d'écran : elle est envoyée sur Cloudinary et s'affiche sur la carte.
- **Compétences** et **Parcours** : même principe.
- **Profil et textes** : nom, accroche, textes, photos, liens, CV (PDF).
- **Messages** : ceux envoyés par le formulaire de contact du site.

Après chaque enregistrement, le site se met à jour tout de suite.

## Bon à savoir

- Si l'API est éteinte, le site affiche le contenu de secours `frontend/bibliotheque/contenu-secours.json` au lieu de planter.
- `npm run graine -- --reinitialiser` efface la base et remet le contenu de départ (attention : tu perds tes modifications).
- Cloudinary peut bloquer l'ouverture des PDF sur un compte gratuit (Paramètres > Sécurité > « PDF and ZIP files delivery »). Sinon garde `/cv.pdf` : remplace le fichier `frontend/public/cv.pdf`.

## Sécurité

- Le mot de passe n'est jamais stocké : seulement son empreinte (bcrypt).
- Le jeton de connexion est dans un cookie `httpOnly` : le JavaScript de la page ne peut pas le lire.
- La connexion est limitée à 5 essais par minute, le formulaire de contact à 5 messages par minute.
- Les liens enregistrés doivent commencer par `https://` : un `javascript:` est refusé.
- **L'API doit rester privée** : seul le site doit pouvoir l'appeler. En production, ne l'expose pas publiquement (réseau privé, ou pare-feu qui n'autorise que le serveur du site).
- Ne publie jamais `backend/.env` (il est dans `.gitignore`).

## Mise en ligne

- MongoDB : MongoDB Atlas (gratuit) → colle son adresse dans `MONGODB_URI`.
- API : Render (`render.yaml`, `npm ci && npm run build` puis `npm run start:prod`).
- Site : Netlify (`netlify.toml` + `@netlify/plugin-nextjs`), avec `API_URL`, `SECRET_REVALIDATION` et `SECRET_BFF` (recommandé). Dans l'API, `SITE_URL` = l'adresse publique du site.
- Détails complets dans `context/DEPLOIEMENT.md`.
