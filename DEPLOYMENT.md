# Déploiement et migration

Ce document décrit l'état réel de l'hébergement. La procédure de bascule vers responsiveutility.com est dans [LAUNCH.md](LAUNCH.md).

## 1. État actuel (25/12/2026)

| Élément | Valeur |
| --- | --- |
| Projet Vercel | `responsive-utility-website` (compte vincentleg, offre Hobby), déployé depuis la ligne de commande |
| Adresse consultable | https://responsive-utility-website.vercel.app : accès public, sans authentification |
| Version servie | Branche `phase-3-premium-optimization` (phase 3 et consolidation finale), déployée en environnement « Production » de Vercel |
| Indexation | Bloquée : `<meta name="robots" content="noindex, nofollow">`, `robots.txt` `Disallow: /`, en-tête `X-Robots-Tag: noindex, nofollow` sur `*.vercel.app` |
| Domaine personnalisé | Aucun. responsiveutility.com, OVH, DNS et MX n'ont pas été modifiés |
| Variables d'environnement | Aucune (formulaires non reliés, indexation désactivée) |
| Branche `main` | Contient la phase 1 ; la fusion des phases 2 et 3 attend votre validation |
| Liaison GitHub ↔ Vercel | Absente : un commit ne déclenche pas de déploiement. Pour l'activer : Vercel → Project → Settings → Git → Connect `vincentleg/responsive-utility-website` |

« Production » désigne ici l'environnement Vercel qui alimente l'adresse `responsive-utility-website.vercel.app`, et non le site officiel. Les autres déploiements (`responsive-utility-website-<id>-vincentleg.vercel.app`) restent protégés par l'authentification Vercel. Aucun secret de contournement n'est actif (celui créé automatiquement par `vercel curl` pendant les tests a été révoqué le 24/12/2026).

### Déployer une nouvelle version sur l'adresse consultable

```bash
npm run check && npm run lint && npm run build
npx vercel deploy --prod      # met à jour responsive-utility-website.vercel.app, toujours en noindex
```

Ne jamais définir `SITE_INDEXABLE` dans ce projet tant que le domaine officiel n'est pas basculé.

### Revenir à une version précédente

Chaque déploiement est conservé. Dans le tableau de bord Vercel, « Instant Rollback » sur le déploiement voulu, ou :

| Version | Déploiement | Code |
| --- | --- | --- |
| Consolidation finale (actuelle, 25/12/2026) | `responsive-utility-website-5th4r0csk-vincentleg.vercel.app` | commit `7b2b7b7` |
| Phase 3, avant la consolidation finale | `responsive-utility-website-b9wxbh46n-vincentleg.vercel.app` | commit `99fa768` |
| Phase 2 | `responsive-utility-website-nlrw59l8m-vincentleg.vercel.app` | tag `phase2-final` |

```bash
npx vercel rollback responsive-utility-website-b9wxbh46n-vincentleg.vercel.app
```

## 2. Architecture : trois expériences, un seul domaine

| Expérience | Chemins | Technique |
| --- | --- | --- |
| Site institutionnel | `/fr/…`, `/en/…` | Astro (ce dépôt) |
| Microsite CES 2027 | `/ces/` (EN), `/ces/fr/` (FR) et leurs pages `health`, `city`, `industry`, `science-team`, `press`, `contact`, `privacy` | Astro (ce dépôt), en-tête et pied de page propres |
| Heat Check, bandeau de navigation | `/ces/demo/` (EN), `/ces/demo/fr/` (FR) | Astro (ce dépôt) : `src/components/ces/HeatCheckShell.astro` |
| Heat Check, application | `/ces/demo/app/` | Réécriture Vercel vers `https://ru-heat-check.netlify.app/` (`vercel.json`) ; code non copié dans ce dépôt public |

### Heat Check

- Le bandeau affiche le logo, le nom de la démonstration, « ← Retour au CES » / « ← Back to CES » (vers `/ces/fr/` ou `/ces/` selon la langue) et « Site principal » / « Main website ». Sur un téléphone à l'horizontale, il devient une colonne étroite à gauche pour laisser toute la hauteur à l'application.
- L'application tourne, inchangée, dans un cadre de même origine. Le bandeau lit seulement son écran de fin (élément `.close`) pour proposer trois actions : relancer une simulation (rechargement de l'application), revenir au microsite CES, contacter Responsive Utility. Aucun calcul, seuil ni texte de l'application n'est modifié.
- Hors connexion : l'application garde son propre service worker (portée `/ces/demo/app/`). `public/ces/demo/sw.js` remplace l'ancien worker de l'application à la portée `/ces/demo/` (les tablettes qui avaient déjà ouvert la démo passent ainsi au nouveau bandeau), met en cache le seul bandeau (réseau d'abord) et laisse passer les requêtes de l'application.
- Dépendance : si l'adresse Netlify change, mettre à jour `CES.heatCheckOrigin` (`src/config/site.ts`) et les deux règles `rewrites` de `vercel.json`. `/ces/demo/*` reçoit `X-Robots-Tag: noindex` sur tous les domaines.
- Alternatives possibles plus tard : sous-domaine `demo.responsiveutility.com` (nécessite un enregistrement DNS) ou build statique de Heat Check dans un dépôt privé (nécessite l'accord de Responsive Utility).

### Formulaires

`/api/contact` (site) et `/api/lead` (questionnaire CES en 4 étapes, formulaire investisseurs et partenaires) partagent `src/lib/mailer.ts` : même validation serveur, même anti-spam (pot de miel, délai minimal, limite de liens), même fournisseur. Sans configuration, l'API répond 503 et l'interface propose un email prérempli, sans prétendre à un envoi. Aucune donnée n'est stockée côté serveur : les demandes arrivent uniquement par email.

| Variable | Rôle |
| --- | --- |
| `RESEND_API_KEY` | clé API du service d'envoi (secret, jamais dans le dépôt) |
| `CONTACT_TO_EMAIL` | adresse de réception |
| `CONTACT_FROM_EMAIL` | expéditeur, sur un domaine vérifié (par exemple `Responsive Utility <site@responsiveutility.com>`) |

La vérification du domaine expéditeur ajoute des enregistrements SPF/DKIM : à faire seulement lors de la bascule validée, sans toucher aux MX.

### Hébergement

L'offre Vercel Hobby est réservée à un usage non commercial : elle convient à la prévisualisation actuelle, pas au site officiel d'une entreprise. Avant la bascule, choisir entre Vercel Pro (payant) et un autre hébergeur compatible (le site est statique, à l'exception des deux fonctions de formulaire). Rien n'a été souscrit.

## 3. Configurations prévisualisation et production

| | Prévisualisation (actuelle) | Production officielle (`SITE_INDEXABLE=true`) |
| --- | --- | --- |
| `<meta name="robots">` | `noindex, nofollow` | `index, follow, max-image-preview:large` |
| `robots.txt` | `Disallow: /` | `Allow: /`, `Disallow: /api/`, lien vers le sitemap |
| Canonical et hreflang | absolus sur `https://www.responsiveutility.com` | idem |
| `sitemap.xml` | 44 URL avec alternates fr, en, x-default | idem |
| `X-Robots-Tag` | sur `*.vercel.app` et `/ces/demo/*` | sur `/ces/demo/*` seulement |

Vérification locale : `SITE_INDEXABLE=true npm run build`, puis inspecter `.vercel/output/static` (testé le 24/12/2026 : SEO Lighthouse 100 sur 6 pages). Reconstruire ensuite sans la variable.

## 4. Migration SEO

### Redirections permanentes (déjà dans `vercel.json`)

| Ancienne URL | Nouvelle URL |
| --- | --- |
| `/` | `/fr/` (navigateur en français) ou `/en/` (temporaire, selon la langue) |
| `/about/`, `/a-propos/` | `/fr/a-propos/` |
| `/nos-solutions-2/`, `/nos-solutions/` | `/fr/solutions/` |
| `/services/` | `/fr/recherche-innovation/` |
| `/actualites/` | `/fr/actualites/` |
| `/contact/` | `/fr/contact/` |
| `/feed/*` | `/fr/actualites/` |
| `/ces` | `/ces/` (microsite CES, adresse courte du QR code) |
| `/en/ces-2027/`, `/en/ces/` | `/ces/` |
| `/fr/ces-2027/`, `/fr/ces/` | `/ces/fr/` |
| `/ces/fr/demo/` | `/ces/demo/fr/` (temporaire) |

Vercel répond 308 pour les redirections permanentes ; Google les traite comme des 301.

### Signaux en place

- `canonical` et `hreflang` (fr, en, x-default) sur toutes les pages ; `sitemap.xml` bilingue.
- Données structurées : Organization, WebSite, BreadcrumbList, Service (Solutions, PE4A® Healthcare, FlexinGrid®), ResearchProject (PE4A), Person (fondatrice), Event (CES), NewsArticle (une par actualité, avec date et sources), ContactPage. Aucun champ inventé.
- `llms.txt` : résumé factuel pour les assistants IA, sans garantie de visibilité.
- Titres et descriptions uniques par page et par langue ; Open Graph et Twitter Cards.

## 5. Après le CES

Dans `src/config/site.ts`, passer `CES.mode` à `'past'` : le bandeau institutionnel disparaît, le microsite passe en archive (plus de rendez-vous ni de lien Heat Check). `'off'` retire en plus toute mention CES du site institutionnel ; les pages `/ces/` restent en ligne comme archive non liée. Ajouter ensuite une actualité dans `src/content/fr.ts` et `en.ts`.

## Phase 5 (26/12/2026)

- Prévisualisation distincte : `https://responsive-utility-website-gwe3qxauw-vincentleg.vercel.app` (branche `phase-5-final-excellence`). Elle est protégée par la connexion Vercel, comme toutes les prévisualisations du projet.
- L'adresse principale `responsive-utility-website.vercel.app` sert toujours la phase 4 (déploiement `8arseg7c9`). Pour y passer la phase 5, après validation : `npx vercel promote responsive-utility-website-gwe3qxauw-vincentleg.vercel.app`.
- Sauvegardes : tags `phase3-final` (`9e91f42`) et `phase4-final` (`87a2d5a`).

## Phase 6 (26/12/2026)

- Sauvegarde : tag `phase5-final` (= `20846e4`, version en ligne avant la phase 6, déploiement `responsive-utility-website-fmzh4w9v4-vincentleg.vercel.app`).
- Branche : `phase-6-ultimate-scientific-experience`, fusionnée dans `main` après vérifications.
- Retour arrière immédiat : `npx vercel rollback responsive-utility-website-fmzh4w9v4-vincentleg.vercel.app` (réaffecte l'adresse principale à la version précédente sans rebuild). Retour du code : `git revert -m 1 <commit de fusion>` ou redéploiement du tag `phase5-final`.
- Nouvelles URL : `/fr/actualites/ressources/*` et `/en/news/resources/*` (sitemap et hreflang automatiques). Le noindex de la prévisualisation est inchangé.
