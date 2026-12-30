# Contexte du projet — Portfolio Abdoul Khoudoss Mbacké (AKM)

Ce dossier regroupe toute la documentation de référence du projet (architecture, déploiement, SEO et contenu éditorial) afin que n'importe quel développeur ou agent puisse reprendre le projet immédiatement sans rien deviner.

> **Règle de sécurité** : aucun mot de passe, clé API, secret JWT ni empreinte bcrypt n'est stocké dans ce dossier. Les secrets vivent uniquement dans `backend/.env`, `frontend/.env.local` (ignorés par Git) et les tableaux de bord Render / Netlify.

## Vue d'ensemble

| Élément | Valeur |
| --- | --- |
| Propriétaire | Abdoul Khoudoss Mbacké — Développeur full stack web & mobile (Dakar, Sénégal) |
| Dépôt GitHub | `https://github.com/mbackeabdoul/portfolio-AKM` (branche `main`) |
| Site public (Netlify) | `https://abdoulkhoudoss.netlify.app` |
| Page d'administration | `https://abdoulkhoudoss.netlify.app/admin` |
| API Backend (Render) | `https://portfolio-akm.onrender.com` |
| Base de données | MongoDB Atlas — base `portfolio` (`cluster0.j3gdtun.mongodb.net`) |
| Stockage médias | Cloudinary (images de projets, photos de profil, CV PDF) |

## Structure du dépôt

```text
portfolio-complet/
├── frontend/               # Application Next.js 15 (App Router, React 19, Motion)
│   ├── app/                # Pages (/ et /admin), API proxy (/api/*), SEO (robots.js, sitemap.js)
│   ├── administration/     # Interface d'administration (connexion, profil, CRUD, messages)
│   ├── bibliotheque/       # Chargement contenu, secours JSON, URL site, helpers
│   ├── composants/         # Sections publiques (Accueil, Projets, Compétences, Contact, etc.)
│   └── public/             # Images locales (moi.webp, bureau.jpg), icônes /tech/, cv.pdf
├── backend/                # API NestJS 11 + Mongoose 8 + JWT + Cloudinary
│   └── src/                # Modules métier, authentification, revalidation, script de graine
├── context/                # Documentation complète du projet (ce dossier)
├── docker-compose.yml      # MongoDB 7 local pour le développement hors ligne
├── netlify.toml            # Configuration de déploiement frontend (Netlify + @netlify/plugin-nextjs)
├── render.yaml             # Blueprint de déploiement backend (Render)
└── README.md               # Guide de démarrage rapide
```

## Documents disponibles dans `context/`

1. [ARCHITECTURE.md](./ARCHITECTURE.md) — Flux de données, modules NestJS, routes REST, pages Next.js, proxy BFF, cache ISR et sécurité.
2. [DEPLOIEMENT.md](./DEPLOIEMENT.md) — Configuration complète MongoDB Atlas, Render, Netlify, Cloudinary, variables d'environnement et guide de dépannage.
3. [SEO.md](./SEO.md) — Métadonnées, Open Graph, Twitter Card, JSON-LD `Person`, `robots.txt`, `sitemap.xml` et Google Search Console.
4. [CONTENU.md](./CONTENU.md) — Positionnement éditorial, collections MongoDB, gestion via `/admin` et réinitialisation via `npm run graine`.
5. [DESIGN.md](./DESIGN.md) — Guide de refonte visuelle pour tout futur agent (zones modifiables vs intouchables, contrat exact des données `contenu`, formulaire contact, règles anti-« effet IA »).

## Commandes essentielles (développement local)

```bash
# Backend (port 3001)
cd backend
npm install
npm run graine           # Remplit les collections vides sur MongoDB (local ou Atlas selon .env)
npm run start:dev        # Démarrage en mode watch
npm run build            # Vérification de compilation TypeScript / NestJS

# Frontend (port 3000)
cd frontend
npm install
npm run dev              # Serveur Next.js local
npm run build            # Build de production Next.js
```
