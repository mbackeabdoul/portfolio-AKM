# Architecture technique

## Schéma global

```text
Visiteur   ──►  Frontend Next.js 15 (Netlify)   ──►  API NestJS 11 (Render)   ──►  MongoDB Atlas (portfolio)
Admin      ──►  /admin + /api/* (proxy cookie)  ──►  API NestJS 11 (Render)   ──►  MongoDB Atlas + Cloudinary
```

Le frontend sert de **BFF (Backend for Frontend)** : le navigateur ne parle jamais directement à Render pour les opérations sensibles. Le jeton JWT est stocké dans un cookie `httpOnly` géré par les routes Next.js `/api/connexion`, `/api/deconnexion` et `/api/serveur/[...chemin]`.

---

## 1. Frontend (`frontend/`)

- **Stack** : Next.js `15.5.31` (App Router), React `19`, Motion `12`, Node `22`.
- **Pages** :
  - `/` (`app/page.jsx`) : page publique du portfolio, générée avec ISR (`revalidate = 60` + tag `contenu`).
  - `/admin` (`app/admin/page.jsx` & `app/admin/layout.jsx`) : tableau de bord protégé (`noindex, nofollow`).
- **Routes API Next.js (`app/api/`)** :
  - `POST /api/connexion` : authentifie auprès du backend et pose le cookie `httpOnly`.
  - `POST /api/deconnexion` : supprime le cookie de session.
  - `POST /api/revalider` : appelée par le backend (`SECRET_REVALIDATION`) pour invalider immédiatement le cache Next.js (`revalidateTag('contenu')`) après chaque modification dans `/admin`.
  - `ALL /api/serveur/[...chemin]` : relaie les requêtes authentifiées (et le formulaire de contact `/api/serveur/messages`) vers `API_URL`.
- **Résilience (mode secours)** :
  - `bibliotheque/contenu.js` appelle `${API_URL}/contenu` avec un timeout de 4 s.
  - Si l'API est en veille (cold start Render) ou indisponible, le site affiche automatiquement `bibliotheque/contenu-secours.json` au lieu de planter.
- **Composants publics (`composants/`)** :
  `Navigation`, `Accueil`, `PhotoParallaxe`, `BandeauStack`, `Competences`, `Projets`, `Visuel`, `Transfert`, `Techno`, `Compteur`, `Apparition`, `Titre`, `Contact`, `RetourHaut`, `Portfolio` (et `Frise` conservé dans le repo).
- **Administration (`administration/`)** :
  `Connexion`, `TableauDeBord`, `EditeurProfil`, `GestionListe`, `Formulaire`, `Messages`, `champs.js`, `admin.css`.

---

## 2. Backend (`backend/`)

- **Stack** : NestJS `11`, Mongoose `8`, Express, Helmet `8`, `@nestjs/throttler` `6`, `bcryptjs`, `cloudinary` `2`, Node `22`.
- **Configuration globale (`src/main.ts`, `src/app.module.ts`)** :
  - `helmet()` pour les en-têtes HTTP de sécurité.
  - `trust proxy = 1` (derrière le proxy Netlify / Render).
  - `ValidationPipe({ whitelist: true, transform: true })` et `FiltreValidationMongoose`.
  - Limitation de débit globale : `120` requêtes/minute par IP (`5`/min sur connexion et formulaire de contact).
  - Port d'écoute : `process.env.PORT ?? 3001` (Render injecte `10000`).

### Modules et routes REST

| Module | Préfixe | Routes | Accès |
| --- | --- | --- | --- |
| `ContenuModule` | `/contenu` | `GET /contenu` | Public (agrège profil, projets visibles, compétences, parcours) |
| `AuthentificationModule` | `/authentification` | `POST /connexion`, `GET /moi` | Public (login) / JWT |
| `ProfilModule` | `/profil` | `GET`, `PUT` | Public (GET) / JWT (PUT) |
| `ProjetsModule` | `/projets` | `GET`, `GET /administration`, `POST`, `PATCH /:id`, `DELETE /:id` | Public (GET) / JWT |
| `CompetencesModule` | `/competences` | `GET`, `GET /administration`, `POST`, `PATCH /:id`, `DELETE /:id` | Public (GET) / JWT |
| `ParcoursModule` | `/parcours` | `GET`, `GET /administration`, `POST`, `PATCH /:id`, `DELETE /:id` | Public (GET) / JWT |
| `MessagesModule` | `/messages` | `POST` (formulaire contact), `GET`, `PATCH /:id`, `DELETE /:id` | Public (POST) / JWT |
| `TeleversementModule` | `/televersements` | `POST` (upload image/PDF vers Cloudinary) | JWT |
| `RevalidationModule` | interne | Notifie `${SITE_URL}/api/revalider` après chaque mutation | Interne (`SECRET_REVALIDATION`) |

### Scripts utilitaires (`backend/package.json`)

- `npm run graine` (`src/graine/graine.ts`) : remplit les collections vides à partir de `src/graine/donnees-initiales.json`. Option `-- --reinitialiser` pour tout écraser.
- `npm run mot-de-passe -- "motDePasse"` (`src/scripts/hacher-mot-de-passe.ts`) : génère le hash bcrypt (`ADMIN_MOT_DE_PASSE_HASH`) pour un mot de passe d'au moins 10 caractères.

---

## 3. Mesures de sécurité en place

- Mot de passe administrateur stocké uniquement sous forme d'empreinte bcrypt (`ADMIN_MOT_DE_PASSE_HASH`).
- Cookie de session `httpOnly` non lisible par le JavaScript client.
- Validation stricte des liens externes (`https://` requis, blocage des schémas `javascript:`).
- Échappement XSS sur le JSON-LD (`<` remplacé par `\u003c`).
- `.env` et `.env.*` exclus de Git via `.gitignore` (seuls `.env.example` sont suivis).
