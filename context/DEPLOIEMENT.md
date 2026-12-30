# Déploiement & Infrastructure

## Services de production

| Service | Rôle | Dossier du repo | URL / Ressource |
| --- | --- | --- | --- |
| **MongoDB Atlas** | Base de données NoSQL (M0 Free) | — | `cluster0.j3gdtun.mongodb.net` / base `portfolio` |
| **Render** | API NestJS (plan Free) | `backend` | `https://portfolio-akm.onrender.com` |
| **Netlify** | Site Next.js 15 + plugin OpenNext v5 | `frontend` | `https://abdoulkhoudoss.netlify.app` |
| **Cloudinary** | Hébergement images & CV PDF | — | Compte gratuit Cloudinary |

---

## 1. MongoDB Atlas

- **Base de données** : `portfolio` (collections : `profils`, `projets`, `competences`, `etapes`, `messages`).
- **Database Users** : utilisateur applicatif dédié avec le rôle minimal **`readWrite`** limité à la seule base `portfolio` (éviter `Atlas admin`).
  - Utiliser un mot de passe alphanumérique simple (sans `@`, `#`, `:`, `/`, `?`, `%`) pour éviter tout problème d'encodage d'URL.
- **Network Access → IP Access List** : doit contenir **`0.0.0.0/0`** (*Active*) pour autoriser les serveurs Render (qui n'ont pas d'IP fixe sur le plan Free).
- **Format de `MONGODB_URI`** :
  ```text
  mongodb+srv://Portfolio:<MOT_DE_PASSE>@cluster0.j3gdtun.mongodb.net/portfolio?retryWrites=true&w=majority
  ```

---

## 2. Backend sur Render (`render.yaml`)

- **Root Directory** : `backend`
- **Build Command** : `npm ci && npm run build`
- **Start Command** : `npm run start:prod`
- **Variables d'environnement requises sur Render** :

| Variable | Description |
| --- | --- |
| `NODE_VERSION` | `22` |
| `MONGODB_URI` | Chaîne de connexion MongoDB Atlas vers la base `portfolio` |
| `JWT_SECRET` | Chaîne hexadécimale longue et aléatoire |
| `ADMIN_EMAIL` | Email de connexion à `/admin` |
| `ADMIN_MOT_DE_PASSE_HASH` | Empreinte bcrypt commençant par `$2b$12$...` (**sans apostrophes `'...'` autour**) |
| `CLOUDINARY_URL` | `cloudinary://<cle>:<secret>@<cloud_name>` |
| `SITE_URL` | `https://abdoulkhoudoss.netlify.app` (sans `/` final) |
| `SECRET_REVALIDATION` | Même valeur exacte que sur Netlify |
| `SECRET_BFF` *(recommandé)* | Même chaîne aléatoire que sur Netlify : verrouille l'API au serveur Next.js et active le rate limiting par IP visiteur réelle |

> **Ne pas définir `PORT` sur Render** : Render injecte automatiquement son propre port (ex. `10000`) lu par `backend/src/main.ts`.

---

## 3. Frontend sur Netlify (`netlify.toml`)

- **Base directory** : `frontend`
- **Build command** : `npm run build`
- **Publish directory** : `.next`
- **Plugin** : `@netlify/plugin-nextjs` (`^5.16.14`), déclaré dans `netlify.toml` et installé dans `frontend/package.json` (`devDependencies`).
- **Variables d'environnement requises sur Netlify** :

| Variable | Description |
| --- | --- |
| `API_URL` | `https://portfolio-akm.onrender.com` (sans `/` final) |
| `SECRET_REVALIDATION` | Même valeur exacte que sur Render |
| `SECRET_BFF` *(recommandé)* | Même valeur exacte que sur Render (authentifie le proxy BFF) |
| `GOOGLE_SITE_VERIFICATION` | Code de vérification Google Search Console (contenu de `content="..."`) |
| `SITE_URL` *(optionnel)* | Utile uniquement en cas de domaine personnalisé (sinon Netlify `URL` ou `https://abdoulkhoudoss.netlify.app` est utilisé) |

---

## 4. Guide de dépannage (problèmes déjà rencontrés & résolus)

1. **`ERR_SSL_TLSV1_ALERT_INTERNAL_ERROR` (SSL alert number 80) sur Render** :
   - Cause : l'IP de Render n'est pas autorisée dans **MongoDB Atlas → Network Access → IP Access List** du projet du cluster actif.
   - Solution : ajouter `0.0.0.0/0`, attendre le statut *Active*, puis redéployer Render.
2. **`querySrv ENOTFOUND _mongodb._tcp.cluster0.xxx.mongodb.net`** :
   - Cause : cluster Atlas en pause (*Paused*), supprimé ou mauvaise adresse d'hôte.
   - Solution : vérifier l'onglet **Clusters** sur Atlas (*Resume* si en pause) et recopier le nom d'hôte exact depuis **Connect → Drivers**.
3. **404 « Page not found » sur Netlify (et `/BUILD_ID` accessible en 200)** :
   - Cause : Netlify publie `.next` en statique sans exécuter le runtime Next.js.
   - Solution : garder `@netlify/plugin-nextjs` dans `frontend/package.json` (`devDependencies`) et `[[plugins]] package = "@netlify/plugin-nextjs"` dans `netlify.toml`, puis *Clear cache and deploy site* si nécessaire.
4. **Cold start Render (plan Free)** :
   - Render met le backend en veille après 15 min d'inactivité (~30-50 s au réveil). Le frontend bascule sur `contenu-secours.json` si l'appel dépasse 4 s afin de ne jamais afficher de page d'erreur.
5. **PDF bloqué sur Cloudinary** :
   - Sur un compte gratuit Cloudinary, activer *Settings → Security → PDF and ZIP files delivery*, ou garder le CV local `/cv.pdf` (`frontend/public/cv.pdf`).
