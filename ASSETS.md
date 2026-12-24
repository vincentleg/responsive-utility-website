# Médias : provenance et droits

Tous les médias sont stockés dans le dépôt (aucun lien direct vers un site tiers) et optimisés au build en AVIF et WebP, avec repli JPEG.

## Photographies (Pexels)

[Licence Pexels](https://www.pexels.com/license/) : utilisation gratuite, y compris commerciale, sans attribution obligatoire ; interdiction de revendre la photo telle quelle ou de laisser entendre une approbation par les personnes représentées. Crédits néanmoins affichés dans les mentions légales.

| Fichier (`src/assets/photos/`) | Pexels ID | Usage |
| --- | --- | --- |
| facade-night-teal.jpg | [22812019](https://www.pexels.com/photo/22812019/) | Hero de l'accueil (avec surimpression graphique signalée comme illustration) |
| facade-night-windows.jpg | [31379835](https://www.pexels.com/photo/31379835/) | Hero Solutions |
| hospital-facade.jpg | [9741487](https://www.pexels.com/photo/9741487/) | Secteur santé |
| hospital-dusk.jpg | [9741531](https://www.pexels.com/photo/9741531/) | Hero page santé |
| rooftop-cooling-units.jpg | [38228166](https://www.pexels.com/photo/38228166/) | Solutions (bâtiments) |
| grid-pylon-dusk.jpg | [3334038](https://www.pexels.com/photo/3334038/) | FlexInGrid |
| substation.jpg | [236089](https://www.pexels.com/photo/236089/) | PowerLost |
| solar-array.jpg | [356049](https://www.pexels.com/photo/356049/) | Flexibilité et renouvelables |
| industrial-plant.jpg | [33813584](https://www.pexels.com/photo/33813584/) | Industrie, hero Secteurs |
| city-rooftops.jpg | [8910683](https://www.pexels.com/photo/8910683/) | Collectivités |
| paris-mist.jpg | [30008385](https://www.pexels.com/photo/30008385/) | Vision |
| ev-charging.jpg | [4699781](https://www.pexels.com/photo/4699781/) | Mobilité électrique |
| research-lab.jpg | [34007241](https://www.pexels.com/photo/34007241/) | Recherche |
| switchboard.jpg | [257736](https://www.pexels.com/photo/257736/) | Supervision, Banque de l'énergie® |
| technician-measure.jpg | [17842834](https://www.pexels.com/photo/17842834/) | PE4A, réglementaire |

Téléchargées depuis le CDN officiel Pexels en 2400 px, redimensionnées à 2000 px maximum.

## Imagerie NASA (domaine public)

Les images NASA ne sont pas soumises au droit d'auteur aux États-Unis ([NASA Media Usage Guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/)). Elles ne doivent pas suggérer une approbation de la NASA ; les logos NASA/JPL ont été retirés par recadrage.

| Fichier | Référence | Traitement |
| --- | --- | --- |
| heat-map-paris.jpg | [PIA26190](https://photojournal.jpl.nasa.gov/catalog/PIA26190), ECOSTRESS, Paris, 1er juillet 2025 | Recadrage (zone 1876 × 1078) pour retirer légende et logos ; légende de température reconstituée en HTML |
| nasa-night-lights-mediterranean.jpg | [iss072e000922](https://images.nasa.gov/details/iss072e000922) | Redimensionnement |
| nasa-black-marble-europe.jpg | [GSFC_20171208_Archive_e001591](https://images.nasa.gov/details/GSFC_20171208_Archive_e001591) | Redimensionnement |

## Créations originales (ce dépôt)

- Jumeau numérique isométrique, schéma d'approche, motif d'isolignes topographiques, parcours vers le stand CES : SVG générés au build par le code du projet. Ce sont des **illustrations conceptuelles**, signalées comme telles sur le site.
- Favicons, icônes d'application et image Open Graph : `scripts/make-brand-assets.mjs`.
- QR codes : `scripts/make-qr.mjs` (bibliothèque `qrcode`, MIT).

## Logo (phase 2 : fichiers officiels)

- `src/assets/brand/logo-on-dark.svg` et `logo-on-light.svg` (copies dans `public/brand/`) : **logo vectoriel officiel** repris du microsite CES de Responsive Utility (ru-ces-sketch, Netlify), propriété de l'entreprise. Il remplace la reconstruction approximative de la phase 1 dans `src/components/Logo.astro`.
- `public/brand/logo-on-light.png` : conversion PNG 1200 px du SVG officiel, pour les données structurées (Organization.logo).
- `public/brand/responsive-utility-logo.png` : ancien logo PNG du site historique, conservé pour référence.
- Téléchargeables depuis le kit presse (SVG uniquement). Un pack complet (EPS, PNG, charte) reste à fournir.

## Photographies authentiques de Responsive Utility (phase 2)

Source : microsite CES de Responsive Utility (https://ru-ces-sketch-48de29.netlify.app/ces/), ressources transmises par l'entreprise pour être réutilisées sur son site. Propriété de Responsive Utility. Recompressées en JPEG 2000 px max, puis AVIF/WebP au build.

| Fichier (`src/assets/photos/ru/`) | Sujet | Usages | Statut |
| --- | --- | --- | --- |
| team-lab.jpg | Équipe de recherche dans le laboratoire (banc d'essai, Flavie Lorre au premier plan) | Hero Science & équipe CES, accueil (recherche), Recherche (PE4A), CES accueil | Consentement à l'image des personnes à confirmer |
| seminar-hospital-estate.jpg | Présentation « Préparer le patrimoine du CHU Amiens-Picardie » au laboratoire | Galerie Science & équipe, Recherche (PE4A) | Idem ; accord du CHU sur la diapositive visible à confirmer |
| chu-switchgear-visit.jpg | Visite d'un local électrique (TGBT) | Galerie Science & équipe, À propos | Lieu à confirmer, accord de l'établissement à confirmer |
| generator-room.jpg | Visite d'un groupe électrogène | Galerie Science & équipe, Recherche, page PE4A® Healthcare | Idem |
| team-meeting.jpg | Réunion d'équipe | Galerie Science & équipe, À propos | Consentement à confirmer |
| heat-check-demo.jpg | Démonstration de Heat Check devant un public | Bloc Heat Check (CES, institutionnel), À propos | Consentement à confirmer |

Aucune photo n'a été extraite de LinkedIn (accès restreint, non contourné). Aucun portrait officiel de Flavie Lorre n'était disponible en fichier autorisé : le kit presse ne publie pas de portrait.

## Logos des partenaires (phase 2)

Repris du microsite CES de Responsive Utility (`public/partners/`) : UPJV, CHU Amiens-Picardie, Région Hauts-de-France, Gazelec, « Cofinancé par l'Union européenne ». Affichés avec la mention « leur présence n'implique pas une relation client ». **Autorisation d'usage à confirmer auprès de chaque institution** (VALIDATION.md). Le logo UE suit l'obligation d'affichage liée au FEDER.

## Brochures PE4A® Healthcare et FlexinGrid®

Utilisées **uniquement comme sources d'information**. Aucun PDF, aucune image de page et aucun téléchargement ne sont publiés.

## Visualisations originales (phase 2)

Créées dans ce dépôt, en SVG/CSS animé, sans code issu des applications Responsive Utility : balayage thermique avec comparateur (`components/ces/ThermalScan.astro`), courbes de charge et de température (`PlatformChart`), livrables sectoriels (`DeliverableVisual`), méthode en quatre étapes (`MethodSteps`), coupe d'hôpital pendant le scénario canicule et coupure (`components/offers/HospitalScenario.astro`), territoire énergétique (`FlexTerritory`) et graphique production/demande (`FlexChart`). Toutes signalées comme illustratives, sans données réelles.

## Non utilisés volontairement

- Visuels du site actuel générés par IA (Midjourney) : non réutilisés.
- Logos de Business France et du CES : non affichés.
- Aucun portrait de Flavie Lorre : un portrait officiel autorisé est à fournir.
- Code et captures de Heat Check : l'application n'est pas copiée (voir DEPLOYMENT.md, proxy).

## Polices

Manrope, Inter (SIL Open Font License) et IBM Plex Mono (OFL), auto-hébergées via Fontsource : aucune requête vers Google Fonts.
