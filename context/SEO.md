# SEO & Indexation Google

## Configuration technique en place

| Élément | Fichier | Rôle |
| --- | --- | --- |
| URL canonique centrale | `frontend/bibliotheque/site.js` | Résout `SITE_URL` → `URL` (Netlify) → `https://abdoulkhoudoss.netlify.app` |
| Métadonnées globales & Open Graph | `frontend/app/layout.jsx` | `metadataBase`, `title`, `description`, `keywords`, `authors`, `openGraph`, `twitter`, `verification.google` |
| Métadonnées dynamiques & JSON-LD | `frontend/app/page.jsx` | Synchronise titre/description/image avec le profil MongoDB, pose `canonical: '/'`, `robots: index, follow` et le schéma `Person` (`schema.org`) |
| Blocage indexation admin | `frontend/app/admin/layout.jsx` | `robots: { index: false, follow: false }` sans balise `canonical` vers `/` |
| Directives robots | `frontend/app/robots.js` | Sert `/robots.txt` : `Allow: /`, `Disallow: /admin` et `/api/`, lien vers `sitemap.xml` |
| Plan du site | `frontend/app/sitemap.js` | Sert `/sitemap.xml` avec `https://abdoulkhoudoss.netlify.app` |

> **Règle d'architecture importante** : ne pas remettre `robots: index` ni `alternates.canonical: '/'` dans `frontend/app/layout.jsx`, sinon Next.js les propage aux pages 404 (`_not-found`) et `/admin`. Ils doivent rester uniquement dans `frontend/app/page.jsx`.

## Google Search Console

- **Propriété** : `https://abdoulkhoudoss.netlify.app`
- **Vérification** : balise `<meta name="google-site-verification" content="h5iG9QcnBxQUaUDMe82SXrnEet_w6nHfxfMbicb2GB8" />`, pilotée par la variable `GOOGLE_SITE_VERIFICATION` sur Netlify (avec valeur de secours dans `frontend/app/layout.jsx`).
- **Actions à faire dans Google Search Console** :
  1. Cliquer sur **Valider** une fois le déploiement Netlify publié.
  2. Dans **Sitemaps**, soumettre : `https://abdoulkhoudoss.netlify.app/sitemap.xml`.
  3. Dans **Inspection de l'URL**, tester `https://abdoulkhoudoss.netlify.app` et cliquer sur **Demander une indexation**.
- **Bonnes pratiques pour monter sur son nom** :
  - Ajouter `https://abdoulkhoudoss.netlify.app` dans la bio GitHub (`mbackeabdoul`), le profil LinkedIn et le CV PDF.
