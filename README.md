# Responsive Utility, site officiel (v2 : site institutionnel, microsite CES 2027, Heat Check)

Site bilingue FR/EN de Responsive Utility : intelligence énergétique, IA prédictive, jumeaux numériques et résilience des infrastructures.

- Framework : [Astro](https://astro.build) 7 (sortie statique + une fonction serverless pour le formulaire)
- Langage : TypeScript strict
- Animations : GSAP 3 + ScrollTrigger (licence gratuite, usage commercial autorisé), CSS
- Hébergement prévu : Vercel

## Pourquoi Astro plutôt que Next.js

Le site est institutionnel et éditorial : pages statiques, SEO international, performances, deux langues. Astro produit du HTML statique sans framework JavaScript côté client, n'hydrate que les rares éléments interactifs (menu, jumeau numérique, formulaire) et gère une fonction serveur unique pour `/api/contact`. Next.js n'apporterait ici que du poids et de la complexité.

## Prérequis

- Node.js ≥ 22.23.4 (voir `.nvmrc` : `nvm use`)
- npm

## Commandes

| Commande | Rôle |
| --- | --- |
| `npm install` | Installe les dépendances (versions figées) |
| `npm run dev` | Serveur de développement sur http://localhost:4321 |
| `npm run build` | Build de production (`.vercel/output/`) |
| `npm run check` | Vérification TypeScript / Astro |
| `npm run lint` | Contrôle éditorial : parité FR/EN, tirets cadratins, emojis, placeholders |
| `npm run test:e2e` | QA Playwright (voir plus bas) |
| `npm run test:nav` | Tests de navigation : clics réels dans les menus, ancres, changement de langue, historique, Heat Check |
| `npm run qr` | Régénère les QR codes CES dans `public/qr/` |
| `node scripts/make-brand-assets.mjs` | Régénère favicons et image Open Graph |

### QA de bout en bout

```bash
npm run build
cd .vercel/output/static && python3 -m http.server 4321 &   # sert la version statique
cd -
QA_SHOTS=1 npm run test:e2e
QA_BROWSER=firefox QA_WIDTHS=390,1440 npm run test:e2e   # ou webkit
QA_BROWSER=webkit npm run test:nav                       # navigation et ancres
```

Le script lit le `sitemap.xml`, ouvre chaque page dans les deux langues aux largeurs de `QA_WIDTHS` (par défaut 320 à 1920 px), avec Chromium, Firefox ou WebKit (`QA_BROWSER`), et contrôle : débordement horizontal, erreurs JavaScript et console, ressources en échec, images cassées, éléments restés invisibles, nombre de H1, attributs `alt`, sélecteur de langue, menu mobile, liens internes. Résultats dans `qa/qa-results.json`, captures dans `qa/screenshots/` (non versionnées).

## Organisation

```
src/
  config/       site.ts (société, CES, indexation), form.ts (formulaire)
  i18n/         routes.ts (toutes les URL FR/EN, hreflang, sélecteur), ui.ts (libellés d'interface)
  content/      fr.ts, en.ts (tous les textes éditoriaux), credits.ts
    ces/        en.ts, fr.ts : textes du microsite CES (type CesContent commun)
    offers/     en.ts, fr.ts : pages PE4A® Healthcare et FlexinGrid® (type OffersContent)
  components/   composants communs (Header, Footer, DigitalTwin, ApproachDiagram, Photo, OffersBand…)
    ces/        en-tête/pied CES, balayage thermique, graphiques, méthode, formulaires CES
    offers/     coupe d'hôpital (scénario), territoire et graphique FlexinGrid®
  views/        une vue par page, partagée par les deux langues ; views/ces/ pour le microsite
  pages/        routes FR et EN (fichiers minces), ces/ et ces/fr/, api/contact.ts, api/lead.ts, sitemap.xml, robots.txt
  layouts/      Base.astro (SEO, hreflang, Open Graph, JSON-LD)
  scripts/      main.ts (header, menu, animations), ces-forms.ts (questionnaire en 4 étapes)
  styles/       global.css (tokens), header.css, ces.css
  lib/          images.ts, isolines.ts, mailer.ts (validation, anti-spam et envoi communs aux deux API)
  assets/       photos (dont photos/ru/ : photos authentiques), brand/ (logo officiel SVG), image OG
public/         favicons, logo, logos partenaires, QR codes
scripts/        QA, lint, QR, génération des assets de marque
```

## Modifier les contenus

- **Textes** : `src/content/fr.ts` et `src/content/en.ts`. Les deux fichiers ont la même structure (le type `Content` l'impose : une clé manquante en anglais casse `npm run check`).
- **Libellés d'interface, formulaire, messages** : `src/i18n/ui.ts`.
- **URL** : `src/i18n/routes.ts`. Toute nouvelle page doit y être déclarée : le sitemap, les balises hreflang et le sélecteur de langue en dépendent.
- **Photos** : déposer le fichier dans `src/assets/photos/`, le déclarer dans `src/lib/images.ts`, documenter sa licence dans `ASSETS.md` et `src/content/credits.ts`.
- **Coordonnées, CES** : `src/config/site.ts`.

### Mode CES

Dans `src/config/site.ts`, `CES.mode` vaut :

- `'upcoming'` : bandeau en haut du site institutionnel, lien dans la navigation, section sur l'accueil ; microsite complet avec rendez-vous et Heat Check ;
- `'past'` : le bandeau disparaît, le microsite devient une archive (sans rendez-vous ni Heat Check) ;
- `'off'` : toutes les mises en avant CES sont masquées sur le site institutionnel (le microsite reste accessible, non lié).

`CES.bookingUrl` : lien Calendly de Flavie (à confirmer). Mettre `null` pour que les boutons mènent au formulaire de contact.
`CES.heatCheckOrigin` : adresse du déploiement Heat Check servi sous `/ces/demo/` (à répercuter dans `vercel.json`).

Microsite : textes dans `src/content/ces/{en,fr}.ts`, URL dans `src/i18n/routes.ts` (clés `ces*`), menu propre dans `components/ces/CesHeader.astro`. Le menu institutionnel n'est pas modifié.

## Variables d'environnement

Aucune n'est requise pour construire le site. Voir `DEPLOYMENT.md`.

| Variable | Effet |
| --- | --- |
| `SITE_INDEXABLE` | `true` uniquement en production sur le domaine officiel. Sinon : `noindex` partout et `robots.txt` bloquant. |
| `PUBLIC_SITE_URL` | URL canonique (défaut : `https://www.responsiveutility.com`). |
| `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL` | Envoi des messages du formulaire via l'API Resend. Sans elles, le formulaire l'indique honnêtement et propose l'envoi par email. |

## Documents

- `SOURCES.md` : sources publiques et statut des affirmations
- `ASSETS.md` : provenance et licences des médias
- `VALIDATION.md` : informations à confirmer avec Responsive Utility
- `DEPLOYMENT.md` : déploiement Vercel, migration SEO, bascule du domaine
- `qa/REPORT.md` : rapport de tests

### Tests de navigation (`scripts/nav.mjs`)

Sur le build servi en local (ou un site déployé via `QA_BASE`), le script : vérifie l'absence d'identifiants HTML en double et que chaque sélecteur de langue mène à la page équivalente (hreflang) ; charge directement chacun des liens internes du site et, pour chaque ancre, contrôle que le titre de la section est entièrement visible sous l'en-tête et correspond à l'intitulé du lien ; clique réellement sur chaque lien de l'en-tête, des menus déroulants, du pied de page et des boutons (ordinateur), puis du menu mobile et tablette (390 et 820 px) ; teste les ancres internes, le retour et l'avance du navigateur ; vérifie le bandeau de Heat Check (logo, retour au CES dans la bonne langue, site principal). Sur un site déployé, il contrôle aussi les redirections de `vercel.json` et le chargement de l'application Heat Check.

### Ancres et défilement

`src/scripts/main.ts` gère les liens `#ancre` : saut immédiat (sans animation) au chargement d'une URL avec ancre, puis recalage après le chargement des polices et des images ; défilement doux pour les clics dans la même page (désactivé si l'utilisateur demande moins d'animations) ; position calculée sur le titre de la section et la hauteur réelle de l'en-tête (`--scroll-offset`).

## Expériences interactives (phase 4)

- `src/components/EnergyTwin3D.astro` et `src/scripts/twin3d.ts` : maquette 3D de l'accueil (Three.js, chargée après le chargement de la page et seulement à l'écran). Contenus dans `src/content/twin3d.ts`.
- Après toute modification de la scène, régénérer les images fixes et les positions des points d'intérêt : servir le build sur :4321, puis `node scripts/twin-posters.mjs`. Reporter les positions affichées dans la constante `ANCHORS` d'`EnergyTwin3D.astro`.
- `src/components/offers/HospitalCutaway.astro` : coupe d'hôpital, contenus dans `src/content/cutaway.ts`.
- `src/components/offers/FlexChart.astro` : graphique FlexinGrid® avec curseur horaire.
