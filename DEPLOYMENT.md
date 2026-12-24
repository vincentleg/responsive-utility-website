# Déploiement et migration

## État actuel

- Projet Vercel : `responsive-utility-website` (compte vincentleg, offre Hobby), créé le 24/12/2026 et déployé depuis la ligne de commande.
- URL : https://responsive-utility-website.vercel.app (non indexée, aucun domaine personnalisé, aucune variable d'environnement).
- Le dépôt GitHub n'est pas encore relié au projet : pour des déploiements automatiques à chaque commit, Vercel → Project → Settings → Git → Connect `vincentleg/responsive-utility-website`.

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
| `/ces` | `/en/ces-2027/` (302, URL courte du QR code) |
| `/fr/ces` | `/fr/ces-2027/` (302) |

Avant la bascule : exporter la liste complète des URL indexées de l'ancien site (Search Console, ou `site:responsiveutility.com`) et compléter les redirections, notamment les articles WordPress éventuels et les pièces jointes.

### Signaux en place

- Balises `canonical` et `hreflang` (fr, en, x-default) sur toutes les pages.
- `sitemap.xml` bilingue avec alternates hreflang.
- Données structurées : Organization, WebSite, BreadcrumbList, Service (Solutions), ResearchProject (PE4A), Person (fondatrice), ExhibitionEvent (CES), ContactPage.
- Titres et descriptions uniques par page et par langue.
- Open Graph et Twitter Cards.

### Après la bascule

- Surveiller les erreurs 404 dans Search Console et ajouter les redirections manquantes.
- Mettre à jour l'URL du site sur LinkedIn, Business France, l'UPJV, SHE Changes Climate.

## 5. Après le CES

Dans `src/config/site.ts`, passer `CES.mode` à `'past'` (retour d'expérience) ou `'off'`, puis ajouter une actualité dans `src/content/fr.ts` et `en.ts`. Rediriger `/ces` vers l'actualité si besoin.

## 6. Retour arrière

Chaque déploiement Vercel est immuable : en cas de problème, « Promote to Production » sur le déploiement précédent. Avant la bascule DNS, noter les enregistrements actuels pour pouvoir les restaurer.
