# Rapport de tests, v3 : phase 3, optimisation (24 décembre 2026)

## Phase 6 (26/12/2026) : expérience scientifique

Contrôles ciblés, sur build local servi sans compression :
- `astro check` : 0 erreur, 0 avertissement. Lint de contenu : OK. Build : 52 pages HTML.
- Navigation (`scripts/nav.mjs`, 52 pages, 165 liens internes) : Chromium 4427 contrôles, 0 échec ; WebKit 4427 contrôles, 0 échec.
- Contrôle visuel desktop (1280 à 1440) et mobile (390) : comparateur thermique (quatre variantes, trois comparaisons), maquette 3D (images fixes régénérées), scénario de la coupe d'hôpital, graphique FlexinGrid, chaîne technologique, page Secteurs, ressources. Aucune erreur JavaScript, aucun débordement horizontal.
- Correctif d'accessibilité : sur mobile, le bouton « Retour au site principal » du bandeau CES n'avait plus de nom accessible, et le nom du logo CES ne reprenait pas son texte visible. Les deux défauts sont corrigés (accessibilité 97 → 100).

Lighthouse local (mobile / desktop ; SEO limité à 69 par le noindex volontaire de la prévisualisation) :

| Page | Perf. mobile | Perf. desktop | Accessibilité | Bonnes pratiques | LCP mobile | CLS |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| /fr/ | 90 | 100 | 100 | 100 | 3,1 s | 0 |
| /ces/ | 97 | 100 | 100 | 100 | 2,1 s | 0 |
| /ces/fr/health/ | 96 | n. m. | 100 | 100 | 2,3 s | 0 |
| /fr/solutions/pe4a-healthcare/ | 95 | 100 | 100 | 100 | 2,4 s | 0 |
| /en/research-innovation/ | 95 | 100 | 100 | 100 | 2,6 s | 0 |

Le serveur local ne compresse pas les fichiers : en phase 5, /fr/ mesurait 91 en local et 99 en ligne. Il s'agit de mesures de laboratoire et non de données réelles d'utilisateurs. Non testés : Firefox, appareils physiques.

Branche `phase-3-premium-optimization`, comparée à la fin de phase 2 (tag `phase2-final`, commit `1ddd4f7`). Les mesures « avant » sont prises sur un build du tag `phase2-final` servi en local, dans les mêmes conditions que les mesures « après ».


## Consolidation finale de la navigation (25/12/2026)

Bugs trouvés en simulant un vrai visiteur (tapotements, molette, clavier) et corrigés à la source :
- Menu mobile et tablette : en haut de page, le panneau recouvrait le logo et le bouton Fermer. Après défilement, il ne s'affichait plus. Cause : le panneau était imbriqué dans le header, dont le `transform` et le `backdrop-filter` en faisaient le repère. Le panneau est sorti du header et placé sous son bord réel.
- Header masqué pendant les défilements automatiques (ancres, retour arrière, chargement d'une URL avec ancre). Il laissait une bande vide au-dessus du titre. Il reste désormais visible.
- Retour arrière sur WebKit : la position était restaurée trop bas. Le site la mémorise et la réapplique lui-même.
- Menus déroulants : ouverture au survol réservée aux souris (sur tablette, un tap sur l'intitulé ouvre directement la page). Fermeture après un choix et au retour arrière.
- Heat Check : le bouton Relancer n'ajoute plus d'entrée à l'historique, donc Précédent quitte bien la démo.

Tests : `npm run test:nav`, section 6 ajoutée. Chromium : 3924 contrôles, 0 échec. Firefox : 3924 contrôles, 0 échec, mesuré juste avant le dernier correctif WebKit. WebKit : 2 échecs au dernier passage complet, sur le retour arrière, corrigés depuis. Le correctif est vérifié par le build, mais sans nouveau passage complet WebKit. Sur l'ancienne version en ligne, ces tests donnaient 482 échecs : ils détectent bien les bugs. Vérification en ligne : codes HTTP, noindex, menu et ancres (64 contrôles OK), retour depuis Heat Check à 1280 et 390 px.

## Contrôles

| Contrôle | Résultat |
| --- | --- |
| Build de production | OK, 44 pages + sitemap, robots, `llms.txt`, 404, fonctions `/api/contact` et `/api/lead` |
| TypeScript (`astro check`, 132 fichiers) | 0 erreur, 0 avertissement |
| Lint éditorial (parité FR/EN, pas de tiret cadratin, d'emoji ni de texte provisoire) | OK |
| QA Playwright Chromium, local, 44 pages × 13 largeurs (320, 360, 375, 390, 414, 430, 768, 820, 1024, 1280, 1440, 1920, 2560) | **572/572** |
| QA Playwright Firefox, local (390, 1440) | **88/88** |
| QA Playwright WebKit, local (390, 820, 1440) | **132/132** |
| Non-régression après les dernières retouches (Chromium, 320, 390, 820, 1440) | **176/176** |
| QA sur https://responsive-utility-website.vercel.app (Chromium 390 et 1440 ; WebKit 390) | **88/88** et **44/44** |
| Clavier : menus déroulants (Tab, Entrée, Échap, retour du focus), menu mobile, comparateur thermique (flèches), focus visible 2 px | OK |
| Questionnaire CES en 4 étapes | Erreurs à chaque étape ; réponse 503 → « non relié », rien n'est envoyé ; 200 → succès ; hors ligne → avertissement, rien n'est envoyé |
| Heat Check sous `/ces/demo/` (tablette 1180×820 et 820×1180) | Chargé, service worker enregistré, aucune erreur JS ; seul 404 : script propre à Netlify, sans effet |
| En ligne | 200 sur les pages, 308 sur les anciennes adresses, 404 propre, `X-Robots-Tag: noindex`, meta `noindex`, robots.txt `Disallow: /` |
| Configuration production testée en local (`SITE_INDEXABLE=true`) | robots `index, follow`, robots.txt ouvert avec sitemap, canonical et hreflang absolus ; **SEO Lighthouse 100** sur 6 pages |
| `npm audit --omit=dev` | 4 avis (css-what, domutils, path-to-regexp, tar), tous dans des outils de build (svgo, routage et traçage Vercel). Aucun n'est exécuté par le site servi. Correctif seulement via des versions majeures cassantes, non appliqué |
| Secrets | Aucun dans Git (`.env*` et `.vercel` ignorés) ; téléphone personnel absent du dépôt |

WebKit automatisé n'est pas un test sur un vrai iPhone ou un vrai Safari. Le fonctionnement hors ligne de Heat Check sur la tablette du stand n'a pas été vérifié.

## Avant / après

Hauteur totale des 44 pages : **289 379 → 250 253 px à 1440 (−14 %)** ; **367 813 → 351 075 px à 390 (−5 %)**. Vides de plus de 160 px, cumulés : **60 598 → 23 299 px à 1440** ; **16 680 → 2 045 px à 390**.

| Page | Hauteur 1440 | Hauteur 390 | Vides 1440 (px) | H1 1440 | Photos réelles |
| --- | --- | --- | --- | --- | --- |
| Accueil `/fr/` | 12 670 → 11 866 (−6 %) | 16 483 → 15 667 (−5 %) | 1 825 → 958 | 90 → 61 px, 5 → 3 lignes | 1 → 5 |
| CES `/ces/` | 11 099 → 8 633 (−22 %) | 14 028 → 12 552 (−11 %) | 3 639 → 1 252 | 80 → 59 px | 2 → 2 |
| Solutions | 10 761 → 8 930 (−17 %) | 14 081 → 12 644 (−10 %) | 1 509 → 0 | 70 → 51 px | 0 → 0 |
| PE4A® Healthcare | 8 429 → 6 995 (−17 %) | 10 452 → 9 573 (−8 %) | 1 556 → 861 | 70 → 51 px | 1 → 1 |
| FlexinGrid® | 7 268 → 6 378 (−12 %) | 8 099 → 8 408 (+4 %) | 1 831 → 959 | 70 → 51 px | 0 → 0 |
| Recherche | 6 325 → 6 066 (−4 %) | 7 089 → 7 585 (+7 %) | 1 368 → 356 | 70 → 51 px | 3 → 3 |
| Science & équipe CES | 7 758 → 6 412 (−17 %) | 9 297 → 8 216 (−12 %) | 2 119 → 1 000 | 70 → 51 px | 6 → 6 |
| Actualités | 3 359 → 3 944 (+17 %) | 4 150 → 5 599 (+35 %) | 317 → 173 | 70 → 51 px | 0 → 2 |
| Contact | 2 213 → 1 905 (−14 %) | 3 118 → 2 894 (−7 %) | 214 → 0 | 70 → 51 px | 0 → 0 |

Les hausses s'expliquent par du contenu ajouté et non par de l'espace perdu : 4 actualités rédigées et sourcées (avant : 3 cartes courtes), le tableau « Qui fait quoi » et la FAQ (Recherche), les sections « Avancer, différer, réduire » et les cas d'application (FlexinGrid®). Sur mobile, le gain reste en deçà de l'objectif de 20 à 35 %, pour la même raison.

## Lighthouse 13.8 (mesuré)

En ligne, https://responsive-utility-website.vercel.app (après déploiement de la phase 3) :

| Page | Mobile (perf. / access. / BP / SEO*) | LCP mobile | Desktop |
| --- | --- | --- | --- |
| /fr/ | 98 / 100 / 100 / 69 | 2,2 s | 100 / 100 / 100 / 69 |
| /en/ | 99 / 100 / 100 / 69 | 2,0 s | 100 / 100 / 100 / 69 |
| /ces/ | 100 / 100 / 100 / 69 | 1,1 s | 100 / 100 / 100 / 69 |
| /ces/fr/health/ | 100 / 100 / 100 / 69 | 1,1 s | 100 / 100 / 100 / 69 |
| /en/solutions/pe4a-healthcare/ | 100 / 100 / 100 / 69 | 1,2 s | 100 / 100 / 100 / 69 |
| /fr/solutions/flexingrid/ | 100 / 100 / 100 / 66 | 1,2 s | 100 / 100 / 100 / 66 |
| /en/research-innovation/ | 100 / 100 / 100 / 69 | 1,7 s | 100 / 100 / 100 / 69 |
| /fr/actualites/ | 99 / 100 / 100 / 69 | 1,8 s | 100 / 100 / 100 / 69 |

CLS ≤ 0,006 partout ; TBT ≤ 70 ms. \* Seul audit SEO en échec : « page bloquée à l'indexation », volontaire sur la prévisualisation. En configuration indexable, SEO 100.

Avant / après en local, mêmes conditions (serveur statique sans compression, donc plus sévère qu'en ligne) :

| Page (mobile) | Avant | Après |
| --- | --- | --- |
| /fr/ | 92 (LCP 2,7 s) | 84 (LCP 3,8 s) |
| /ces/ | 98 | 98 |
| /en/solutions/pe4a-healthcare/ | 97 | 96 |
| /fr/actualites/ | 91 (LCP 3,4 s) | 95 (LCP 2,9 s) |

Sur l'accueil, la cascade réseau est identique avant et après. Le titre, plus petit, n'est plus l'élément LCP : c'est désormais la photo du hero, et le serveur local sert 290 Ko de HTML non compressé. En ligne, la même page obtient 98 (LCP 2,2 s). Desktop : 100 sur toutes les pages, avant comme après. L'INP n'est pas mesurable en laboratoire : il faudra le suivre en données réelles (Search Console, Vercel Speed Insights) après la mise en ligne.

---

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


## Phase 5 (26/12/2026)

- Build, `astro check` (0 erreur, 0 avertissement) et lint des contenus : OK.
- Navigation (`scripts/nav.mjs`, 44 pages, 145 liens, 3 911 contrôles), en local :
  - WebKit : 0 échec, après correction de la restauration du défilement lors de l'avance dans l'historique vers une ancre (WebKit renvoyait un `history.state` vide et restaurait trop tôt) ;
  - Chromium : 1 échec, venu du test (position lue avant la fin du défilement à la molette). Le test est corrigé, et le scénario a été revérifié isolément, 3 fois sur Chromium et 3 fois sur WebKit : position restaurée à 2 400 px, header visible.
- Corrections du harnais de test : correspondance exacte des URL (le test du logo se terminait avant le clic) et séquence de retours rapides stabilisée sous WebKit.
- Contrôle visuel du premier écran de 7 pages prioritaires, à 1440 et 390 px : aucune erreur JavaScript, aucun débordement horizontal.
- Firefox et vrais appareils : non testés dans cette phase.
