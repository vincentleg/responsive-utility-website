# Déploiement et migration

## État actuel

- Projet Vercel : `responsive-utility-website` (compte vincentleg, offre Hobby), créé le 24/12/2026 et déployé depuis la ligne de commande.
- URL : https://responsive-utility-website.vercel.app (non indexée, aucun domaine personnalisé, aucune variable d'environnement).
- Le dépôt GitHub n'est pas encore relié au projet : pour des déploiements automatiques à chaque commit, Vercel → Project → Settings → Git → Connect `vincentleg/responsive-utility-website`.
- **Phase 3** : la branche `phase-3-premium-optimization` est déployée en production sur https://responsive-utility-website.vercel.app (accès public, toujours `noindex`). Les déploiements précédents restent disponibles. Pour revenir à la fin de phase 2 : `vercel rollback https://responsive-utility-website-nlrw59l8m-vincentleg.vercel.app`, ou « Instant Rollback » dans le tableau de bord. Le code correspondant est conservé par le tag `phase2-final`.
- Les déploiements de prévisualisation (`*-vincentleg.vercel.app`) restent protégés par l'authentification Vercel. Un secret de contournement créé automatiquement par `vercel curl` pendant les tests a été révoqué le 24/12/2026 : aucun secret actif.

## Architecture phase 2 : trois expériences, un seul domaine

| Expérience | Chemins | Technique |
| --- | --- | --- |
| Site institutionnel | `/fr/…`, `/en/…` | Astro (ce dépôt) |
| Microsite CES 2027 | `/ces/` (EN), `/ces/fr/` (FR), `/ces/health/`, `/ces/city/`, `/ces/industry/`, `/ces/science-team/`, `/ces/press/`, `/ces/contact/`, `/ces/privacy/` et équivalents `/ces/fr/…` | Astro (ce dépôt), en-tête et pied de page propres (`variant="ces"`) |
| Heat Check | `/ces/demo/` | **Réécriture Vercel** vers `https://ru-heat-check.netlify.app/` (voir `vercel.json`) : l'application reste hébergée sur Netlify, son code n'entre pas dans ce dépôt public |

Choix : les dépôts sources étant privés et l'application Heat Check fonctionnelle, elle n'est ni reconstruite ni copiée. La réécriture fonctionne parce que l'application utilise des chemins relatifs. Dépendance : si le déploiement Netlify change d'adresse ou s'arrête, mettre à jour `CES.heatCheckOrigin` (`src/config/site.ts`) et les deux règles `rewrites` de `vercel.json`. `/ces/demo/*` reçoit un en-tête `X-Robots-Tag: noindex`.

Alternatives étudiées : sous-domaine `demo.responsiveutility.com` pointant sur Netlify (nécessite un enregistrement DNS, donc une validation) ; intégration du build statique de Heat Check dans `public/ces/demo/` (nécessite l'autorisation de publier le code dans un dépôt public, ou un dépôt privé distinct).

Redirections phase 2 (permanentes) : `/en/ces-2027/` → `/ces/`, `/fr/ces-2027/` → `/ces/fr/`, `/en/ces/` → `/ces/`, `/fr/ces/` → `/ces/fr/`. `/ces` sert désormais directement le microsite (URL du QR code).

Formulaires : `/api/contact` (site) et `/api/lead` (questionnaire CES en 4 étapes et formulaire investisseurs/partenaires) partagent `src/lib/mailer.ts` : même validation, même anti-spam (pot de miel, délai minimal, limite de liens), même fournisseur. Variables : `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` (domaine vérifié). Sans elles, l'API répond 503 et l'interface propose un email prérempli, sans prétendre à un envoi. Aucune donnée n'est stockée côté serveur (pas de base de données) : les prospects arrivent uniquement par email.

Hébergement : l'offre Vercel Hobby est réservée à un usage non commercial. Pour le site officiel d'une entreprise, prévoir le passage à Vercel Pro (payant, à décider par vous) ou un hébergement statique compatible (le site est statique, à l'exception des deux fonctions de formulaire). Rien n'a été souscrit. OVH (registrar évoqué) : aucune modification DNS ni MX n'a été faite.

## 1. Prévisualisation Vercel (sans domaine)

1. Créer un **nouveau projet Vercel** relié au dépôt `vincentleg/responsive-utility-website`, branche `main`. Ne réutiliser aucun projet existant.
2. Framework : Astro (détecté). Build : `npm run build`. Node.js : 24.x.
3. Variables d'environnement : **aucune** pour la prévisualisation. `SITE_INDEXABLE` n'étant pas défini :
   - toutes les pages portent `<meta name="robots" content="noindex, nofollow">` ;
   - `robots.txt` bloque tous les robots ;
   - `vercel.json` ajoute l'en-tête `X-Robots-Tag: noindex` sur tout domaine `*.vercel.app`.
4. Plan Hobby gratuit suffisant. Ne pas souscrire d'option payante.

En ligne de commande :

```bash
npx vercel login
npx vercel link        # créer un nouveau projet, ne pas lier un projet existant
npx vercel deploy      # URL de prévisualisation
```

## 2. Formulaire de contact

Sans configuration, le formulaire valide les champs puis indique clairement que le message n'a pas été envoyé et propose un email prérempli.

Pour l'activer (exemple avec Resend, offre gratuite limitée) :

| Variable | Exemple |
| --- | --- |
| `RESEND_API_KEY` | clé API Resend (secret, jamais dans le dépôt) |
| `CONTACT_TO_EMAIL` | adresse de réception |
| `CONTACT_FROM_EMAIL` | `Responsive Utility <site@responsiveutility.com>` (domaine vérifié chez Resend) |

La vérification du domaine expéditeur ajoute des enregistrements DNS (SPF/DKIM) : à faire **uniquement** au moment de la bascule validée, sans toucher aux enregistrements MX existants.

## 3. Mise en production (après validation de la v1)

À ne réaliser qu'après accord explicite de Responsive Utility.

1. Dans le projet Vercel, ajouter `SITE_INDEXABLE=true` et `PUBLIC_SITE_URL=https://www.responsiveutility.com` pour l'environnement Production, puis redéployer.
2. Ajouter les domaines `www.responsiveutility.com` (principal) et `responsiveutility.com` (redirection vers www).
3. Modifier uniquement les enregistrements DNS **A / CNAME du site web** indiqués par Vercel. Ne pas modifier les enregistrements **MX, SPF, DKIM, DMARC** liés aux emails.
4. Vérifier HTTPS, puis les redirections ci-dessous.
5. Google Search Console : vérifier la propriété, soumettre `https://www.responsiveutility.com/sitemap.xml`, suivre la couverture pendant 4 à 6 semaines.

## 4. Migration SEO

### Redirections 301 (déjà configurées dans `vercel.json`)

| Ancienne URL | Nouvelle URL |
| --- | --- |
| `/` | `/fr/` (navigateur en français) ou `/en/` (302, selon la langue) |
| `/about/`, `/a-propos/` | `/fr/a-propos/` |
| `/nos-solutions-2/`, `/nos-solutions/` | `/fr/solutions/` |
| `/services/` | `/fr/recherche-innovation/` |
| `/actualites/` | `/fr/actualites/` |
| `/contact/` | `/fr/contact/` |
| `/feed/*` | `/fr/actualites/` |
| `/ces` | `/ces/` (microsite CES, URL courte du QR code) |
| `/en/ces-2027/` | `/ces/` |
| `/fr/ces-2027/`, `/fr/ces/` | `/ces/fr/` |

Avant la bascule : exporter la liste complète des URL indexées de l'ancien site (Search Console, ou `site:responsiveutility.com`) et compléter les redirections, notamment les articles WordPress éventuels et les pièces jointes.

### Signaux en place

- Balises `canonical` et `hreflang` (fr, en, x-default) sur toutes les pages.
- `sitemap.xml` bilingue avec alternates hreflang.
- Données structurées : Organization, WebSite, BreadcrumbList, Service (Solutions, PE4A® Healthcare, FlexinGrid®), ResearchProject (PE4A), Person (fondatrice), Event (CES), NewsArticle (une par actualité, avec date et source), ContactPage. Aucun champ inventé.
- `llms.txt` : résumé factuel du site pour les assistants IA, généré depuis les contenus. Il n'offre aucune garantie de visibilité.
- Titres et descriptions uniques par page et par langue.
- Open Graph et Twitter Cards.

### Après la bascule

- Surveiller les erreurs 404 dans Search Console et ajouter les redirections manquantes.
- Mettre à jour l'URL du site sur LinkedIn, Business France, l'UPJV, SHE Changes Climate.

### Vérification locale des deux configurations (phase 3)

| | Prévisualisation (défaut) | Production (`SITE_INDEXABLE=true`) |
| --- | --- | --- |
| `<meta name="robots">` | `noindex, nofollow` | `index, follow, max-image-preview:large` |
| `robots.txt` | `Disallow: /` | `Allow: /`, `Disallow: /api/`, lien vers le sitemap |
| Canonical / hreflang | absolus sur `https://www.responsiveutility.com` | idem |
| `sitemap.xml` | 44 URL avec alternates fr/en/x-default | idem |
| `X-Robots-Tag` | ajouté sur `*.vercel.app` et `/ces/demo/*` | ajouté seulement sur `/ces/demo/*` (domaine officiel) |

Commande : `SITE_INDEXABLE=true npm run build`, puis inspecter `.vercel/output/static`. Ne jamais définir cette variable pour l'environnement Preview.

## 5. Après le CES

Dans `src/config/site.ts`, passer `CES.mode` à `'past'` : le bandeau institutionnel disparaît, le microsite passe en mode archive (barre d'événement « archive », plus de prise de rendez-vous ni de lien Heat Check). `'off'` retire en plus toute mention CES du site institutionnel ; les pages `/ces/` restent en ligne comme archive non liée. Ajouter ensuite une actualité dans `src/content/fr.ts` et `en.ts`.

## 6. Retour arrière

Chaque déploiement Vercel est immuable : en cas de problème, « Promote to Production » sur le déploiement précédent. Avant la bascule DNS, noter les enregistrements actuels pour pouvoir les restaurer.
