# Responsive Utility, site officiel (v1)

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
| `npm run qr` | Régénère les QR codes CES dans `public/qr/` |
| `node scripts/make-brand-assets.mjs` | Régénère favicons et image Open Graph |

### QA de bout en bout

```bash
npm run build
cd .vercel/output/static && python3 -m http.server 4321 &   # sert la version statique
cd -
QA_SHOTS=1 npm run test:e2e
```

Le script lit le `sitemap.xml`, ouvre chaque page dans les deux langues à 320, 375, 390, 430, 768, 1024, 1440 et 1920 px et contrôle : débordement horizontal, erreurs JavaScript et console, ressources en échec, images cassées, éléments restés invisibles, nombre de H1, attributs `alt`, sélecteur de langue, menu mobile, liens internes. Résultats dans `qa/qa-results.json`, captures dans `qa/screenshots/` (non versionnées).

## Organisation

```
src/
  config/       site.ts (société, CES, indexation), form.ts (formulaire)
  i18n/         routes.ts (toutes les URL FR/EN, hreflang, sélecteur), ui.ts (libellés d'interface)
  content/      fr.ts, en.ts (tous les textes éditoriaux), credits.ts
  components/   composants communs (Header, Footer, DigitalTwin, ApproachDiagram, Photo…)
  views/        une vue par page, partagée par les deux langues
  pages/        routes FR et EN (fichiers minces), api/contact.ts, sitemap.xml, robots.txt
  layouts/      Base.astro (SEO, hreflang, Open Graph, JSON-LD)
  scripts/      main.ts (header, menu, animations)
  styles/       global.css (tokens de design, typographie, mouvements)
  lib/          images.ts, isolines.ts (motif topographique généré au build)
  assets/       photos (optimisées au build en AVIF/WebP), image OG
public/         favicons, logo, QR codes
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

- `'upcoming'` : bandeau en haut de page, lien dans la navigation, section sur l'accueil ;
- `'past'` : la page CES devient un retour d'expérience, le bandeau disparaît ;
- `'off'` : toutes les mises en avant CES sont masquées (la page reste accessible).

`CES.bookingUrl` : si Flavie utilise un outil de prise de rendez-vous (Calendly, Cal.com, Microsoft Bookings…), renseigner son URL publique ; les boutons « Prendre rendez-vous » y pointeront. Sinon ils mènent au formulaire de contact avec le sujet « CES » présélectionné.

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
