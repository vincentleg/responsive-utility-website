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

## Reste à faire pour reprendre

1. Relancer une fois `npm run test:nav` sur Chromium, puis WebKit. Le dernier passage a été interrompu volontairement pendant l'inventaire, sans aucun échec relevé jusque-là.
2. Mesurer Lighthouse sur l'accueil, PE4A® Healthcare et FlexinGrid®. Le serveur local ne compresse pas les fichiers : comparer avec la phase 3 dans les mêmes conditions, ou mesurer après déploiement.
3. Déployer : `npx vercel deploy`. Les prévisualisations sont protégées par la connexion Vercel. Une URL sans authentification suppose de déployer en production (`--prod`, restaurable par `npx vercel rollback responsive-utility-website-5th4r0csk-vincentleg.vercel.app`) : c'est à décider.
4. Non traité en phase 4 : comparateurs thermiques du CES, microsite CES, nouvelles actualités et photos, pages sectorielles.
