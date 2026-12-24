# Rapport de tests, v2 : microsite CES, Heat Check, offres (24 décembre 2026)

## Résumé phase 2

| Contrôle | Résultat |
| --- | --- |
| Build de production | OK : 44 pages HTML (institutionnel FR/EN, 16 pages CES, 4 pages d'offres) + sitemap, robots, 404, fonctions `/api/contact` et `/api/lead` |
| TypeScript (`astro check`, 131 fichiers) | 0 erreur, 0 avertissement |
| Lint éditorial | OK |
| QA Playwright locale : 44 pages × 10 largeurs (320, 375, 390, 430, 768, **820**, 1024, **1180**, 1440, 1920 ; 820 et 1180 = tablettes portrait/paysage) | **440/440 OK** (débordement à 320 px sur le microsite détecté puis corrigé) |
| Menus mobiles institutionnel et CES (ouverture, Échap) | OK à toutes les largeurs < 1200 px |
| Sélecteur de langue (y compris microsite) | Page équivalente sur les 44 pages |
| Liens internes | Aucun lien cassé (`/ces/demo/` vérifié en ligne) |
| Questionnaire CES en 4 étapes (390 px) | Erreurs affichées à chaque étape vide, progression 1 → 4, récapitulatif, code source `?src=` transmis ; réponses 503 → message « non relié » + email ; 200 → succès ; hors ligne → avertissement, rien n'est envoyé |
| QA Playwright sur la prévisualisation Vercel (390 et 1440 px) | **88/88 OK** |
| Heat Check sous `/ces/demo/` (tablette 1180×820 et 820×1180) | Chargé, service worker enregistré sur `/ces/demo/`, aucune erreur JS ; seul 404 : script HUD propre à Netlify (`/.netlify/scripts/hud`), sans effet |
| En-têtes | `X-Robots-Tag: noindex` sur `*.vercel.app` et `/ces/demo/*` |
| Redirections en ligne | `/ces` → `/ces/` ; `/en/ces-2027/` → `/ces/` ; `/fr/ces-2027/` et `/fr/ces/` → `/ces/fr/` ; anciennes URL du site historique inchangées |
| `/api/lead` en ligne | 503 `not_configured` sur une demande valide, 400 `invalid` / `spam` sinon |

Non testé : vrais appareils iOS/Android, Safari, fonctionnement hors ligne de Heat Check sur la tablette du stand (à faire sur place, voir VALIDATION.md).

### Lighthouse 13.8.0, phase 2 (mesuré)

| Page | Profil | Perf. | Access. | Bonnes pratiques | SEO* |
| --- | --- | --- | --- | --- | --- |
| /ces/ (Vercel) | mobile | 100 | 100 | 100 | 69 |
| /en/solutions/pe4a-healthcare/ (Vercel) | mobile | 100 | 100 | 100 | 69 |
| /ces/ (local) | mobile / desktop | 98 / 100 | 100 / 100 | 100 / 100 | 69 |
| /ces/fr/health/ (local) | mobile / desktop | 98 / 100 | 100 / 100 | 100 / 100 | 69 |
| /en/solutions/pe4a-healthcare/ (local) | mobile / desktop | 97 / 100 | 100 / 100 | 100 / 100 | 69 |
| /fr/solutions/flexingrid/ (local) | mobile / desktop | 97 / 100 | 100 / 100 | 100 / 100 | 66 |
| /ces/science-team/ (local) | mobile / desktop | 99 / 100 | 100 / 100 | 100 / 100 | 69 |

\* Seul audit SEO en échec : `noindex` volontaire de la prévisualisation. Un défaut de contraste pendant l'animation des pastilles d'années (Heat Check) a été corrigé (accessibilité 97 → 100).

---

# Rapport de tests, v1 (24 décembre 2026)

Build testé : sortie statique `.vercel/output/static` servie en local (serveur Python, **sans compression ni HTTP/2** : les scores de performance en production sur Vercel devraient être égaux ou meilleurs).

## Résumé

| Contrôle | Résultat |
| --- | --- |
| Build de production (`astro build`) | OK, 26 pages + sitemap + robots + 404 + fonction `/api/contact` |
| TypeScript (`astro check`, 81 fichiers) | 0 erreur, 0 avertissement |
| Lint éditorial (`npm run lint`) | OK : parité des clés FR/EN, aucun tiret cadratin, aucun emoji, aucun placeholder |
| QA Playwright : 26 pages × 8 largeurs (320, 375, 390, 430, 768, 1024, 1440, 1920) | **208/208 OK** |
| Liens internes | Aucun lien cassé |
| Menu mobile (ouverture, Échap, piège du focus) | OK à toutes les largeurs < 1200 px |
| Sélecteur de langue | Pointe vers la page équivalente sur les 26 pages |
| `prefers-reduced-motion` | Aucune animation, tous les contenus visibles |
| Jumeau numérique (scénarios, points interactifs) | OK, aucune erreur JavaScript |
| API contact | Voir ci-dessous |

Chaque contrôle de page vérifie : absence de débordement horizontal, d'erreur JavaScript ou console, de requête en échec ou en erreur HTTP, d'image cassée, d'élément resté invisible après défilement ; un seul H1 ; `alt` présent sur toutes les images. Détail : `qa/qa-results-mobile.json`, `qa/qa-results-desktop.json`.

## Lighthouse 13.8.0 (mesuré)

| Page | Profil | Perf. | Access. | Bonnes pratiques | SEO* |
| --- | --- | --- | --- | --- | --- |
| /fr/ | mobile | 92 | 100 | 100 | 69 |
| /fr/ | desktop | 100 | 100 | 100 | 69 |
| /en/ | mobile | 84 | 100 | 100 | 69 |
| /en/sectors/healthcare-critical-infrastructure/ | mobile | 95 | 100 | 100 | 69 |
| /en/sectors/healthcare-critical-infrastructure/ | desktop | 100 | 100 | 100 | 69 |
| /fr/ces-2027/ | mobile | 99 | 100 | 100 | 66 |
| /fr/ces-2027/ | desktop | 100 | 100 | 100 | 66 |
| /en/contact/ | mobile | 100 | 100 | 100 | 66 |
| /en/contact/ | desktop | 100 | 100 | 100 | 66 |

\* **SEO** : le seul audit en échec est « La page est bloquée de l'indexation », volontaire sur la prévisualisation (`noindex`). Avec `SITE_INDEXABLE=true`, ce critère passe. Aucun autre audit SEO en échec.

Performance mobile de l'accueil : le premier passage donnait 59 (Total Blocking Time 3,1 s). Cause : l'animation des motifs topographiques SVG repeignait tout le SVG à chaque image. Corrigé (animation déplacée sur une couche composée, désactivée sous 768 px) : TBT 10 ms. L'écart entre /fr/ (92) et /en/ (84) relève de la variance du LCP sur serveur local non compressé ; à remesurer sur Vercel.

## Mesures sur Vercel (prévisualisation en ligne, Lighthouse 13.8.0)

URL : https://responsive-utility-website.vercel.app

| Page | Profil | Perf. | Access. | Bonnes pratiques | SEO* | LCP |
| --- | --- | --- | --- | --- | --- | --- |
| /fr/ | mobile | 100 | 100 | 100 | 69 | 1,5 s |
| /fr/ | desktop | 100 | 100 | 100 | 69 | 0,5 s |
| /en/ | mobile | 99 | 100 | 100 | 69 | 2,0 s |
| /en/ | desktop | 100 | 100 | 100 | 69 | 0,5 s |
| /fr/secteurs/sante-infrastructures-critiques/ | mobile | 99 | 100 | 100 | 69 | 2,1 s |
| /fr/secteurs/sante-infrastructures-critiques/ | desktop | 100 | 100 | 100 | 69 | 0,4 s |
| /en/ces-2027/ | mobile | 100 | 100 | 100 | 66 | 1,1 s |
| /en/ces-2027/ | desktop | 100 | 100 | 100 | 66 | 0,3 s |

\* Seul audit SEO en échec : l'exclusion volontaire de l'indexation.

QA Playwright sur le site en ligne (390 et 1440 px, 26 pages) : 52/52 OK. Vérifiés en ligne : redirections (`/` selon la langue du navigateur, `/ces` → `/en/ces-2027/`, anciennes URL en 308), en-tête `X-Robots-Tag: noindex`, `robots.txt` bloquant, 404, API contact (503 `not_configured`).

## API de contact (serveur de développement)

| Cas | Réponse |
| --- | --- |
| Formulaire valide, envoi non configuré | 503 `not_configured` ; l'interface affiche que le message **n'a pas été envoyé** et propose un email prérempli |
| Champs invalides | 400 `invalid` avec le détail par champ |
| Honeypot rempli / envoi en moins de 3 s | 400 `spam` |
| Navigateur sans JavaScript | Message `<noscript>` avec l'adresse email ; l'API renvoie une page HTML explicite |
| GET | 405 |

L'envoi réel via Resend n'a pas été testé (aucune clé configurée, volontairement).

## Revue visuelle

Captures pleine page à 390 et 1440 px de toutes les pages, revues à l'œil. Corrections apportées : espacement sous les grands titres animés, marge d'une section CES, URL du QR code qui se coupait, libellé de consentement dupliqué, en-tête trop large à 320 px.

## Non testé / limites

- Appareils physiques iOS et Android (tests en émulation Chromium uniquement ; Safari/WebKit non testé).
- Lecteurs d'écran réels (structure, libellés ARIA et focus vérifiés automatiquement et manuellement).
- Performance sur le réseau Vercel réel (à mesurer après déploiement).
