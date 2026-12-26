# Phase 4 : état d'avancement (pause du 25/12/2026)

Branche : `phase-4-immersive-excellence`, partie de `main` (`9e91f42`). Sauvegarde de la version stable : tag `phase3-final`.
La version en ligne (https://responsive-utility-website.vercel.app) n'a pas été modifiée : c'est toujours la version de `main` (déploiement `5th4r0csk`).

## Fait

- Hero d'accueil « Anticiper. Simuler. Protéger. » avec une maquette 3D signature d'un territoire énergétique (Three.js 0.188, MIT) :
  - trois scénarios : normal, chaleur extrême, réseau sous contrainte ;
  - six points d'intérêt accessibles au clavier ;
  - images fixes pré-rendues comme premier affichage et solution de repli ;
  - rendu seulement quand la scène est à l'écran, aucune capture du défilement.
  Fichiers : `src/components/EnergyTwin3D.astro`, `src/scripts/twin3d.ts`, `src/content/twin3d.ts`, `public/twin/`, `scripts/twin-posters.mjs`.
- PE4A® Healthcare : coupe d'hôpital interactive (13 espaces, 5 vues, vue éclatée, fiche détaillée par espace). Fichiers : `src/components/offers/HospitalCutaway.astro`, `src/content/cutaway.ts`.
- FlexinGrid® : curseur horaire ajouté au graphique avant/après (production, demande, bilan, état de cinq usages flexibles). Fichier : `src/components/offers/FlexChart.astro`.
- Accueil plus court : −18 % de hauteur sur ordinateur, −15 % sur mobile. Le bloc santé est renvoyé vers les pages dédiées, la section vision est resserrée.
- Vérifications faites : build et TypeScript sans erreur, lint des contenus, contrôle visuel des trois expériences (ordinateur, mobile, tablette pour le hero), aucune erreur JavaScript après correction d'un bug de pas de temps dans la scène 3D.

## Clôture (25/12/2026, soir)

- Déployée sur https://responsive-utility-website.vercel.app (déploiement `8arseg7c9`), noindex actif.
- Retour à la version stable : `npx vercel rollback responsive-utility-website-5th4r0csk-vincentleg.vercel.app`.
- Navigation : Chromium en local, 3 922 contrôles sans échec. WebKit en local : 3 échecs, provoqués par une recompilation lancée pendant le test. Ces 3 points ont été revérifiés sur le site en ligne avec WebKit, à 1440 et 390 px, sans échec.
- Lighthouse en ligne (mobile / ordinateur) : accueil FR 99 / 100, accueil EN 99 / 100, PE4A® Healthcare 100 / 100, FlexinGrid® 100 / 100. Accessibilité et bonnes pratiques à 100. Le SEO est limité à 66–69 par le noindex volontaire.
- Sur téléphone et tablette, la maquette 3D affiche une image fixe jusqu'au premier toucher. Sans ce réglage, l'accueil mobile tombait à 68.
- Hors périmètre de la phase 4 : comparateurs thermiques du CES, microsite CES, nouvelles actualités et photos, pages sectorielles.
