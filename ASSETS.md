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

| Fichier (`src/assets/photos/ru/`) | Sujet | Emplacements (phase 3) | Statut |
| --- | --- | --- | --- |
| team-lab.jpg | Équipe de recherche dans le laboratoire, banc d'essai | Accueil (recherche), Recherche, Actualités (lancement PE4A, avec légende « illustration, photo non prise lors du lancement »), CES accueil, CES Science & équipe (hero), kit presse | Consentement à l'image des personnes à confirmer |
| seminar-hospital-estate.jpg | Présentation scientifique au laboratoire (diapositive sur un parc hospitalier) | À propos (expertises), Recherche, galerie CES Science & équipe, page CES Collectivités | Idem ; accord sur la diapositive visible à confirmer. Les textes alternatifs ne nomment pas l'établissement |
| chu-switchgear-visit.jpg | Visite d'un local électrique (TGBT) | PE4A® Healthcare, À propos, galerie CES, page CES Santé, kit presse | Lieu non confirmé : légendes et textes alternatifs neutres (« un local électrique ») |
| generator-room.jpg | Visite d'un groupe électrogène | Accueil et Secteurs (santé et infrastructures critiques), Recherche, galerie CES, page CES Industrie, kit presse | Idem (« un local technique ») |
| team-meeting.jpg | Réunion d'équipe | Accueil (entreprise et équipe, à la place du monogramme), À propos, galerie CES | Consentement à confirmer |
| heat-check-demo.jpg | Démonstration de Heat Check devant un public | Bloc Heat Check (pages CES), Actualités (CES 2027, avec légende « présentation avant le salon, et non au CES »), À propos, kit presse | Consentement à confirmer |

Nombre de photos authentiques visibles par page (mesure automatique, phase 2 → phase 3) : accueil 1 → 5, Actualités 0 → 2, À propos 3 → 4, Secteurs 0 → 1 ; Science & équipe 6 et Recherche 3 inchangés.

Aucune photo n'a été extraite de LinkedIn (accès restreint, non contourné). Aucun portrait officiel de Flavie Lorre n'était disponible en fichier autorisé : le kit presse ne publie pas de portrait.

## Logos des partenaires (phase 2)

Repris du microsite CES de Responsive Utility (`public/partners/`) : UPJV, CHU Amiens-Picardie, Région Hauts-de-France, Gazelec, « Cofinancé par l'Union européenne ». Affichés avec la mention « leur présence n'implique pas une relation client ». **Autorisation d'usage à confirmer auprès de chaque institution** (VALIDATION.md). Le logo UE suit l'obligation d'affichage liée au FEDER.

## Brochures PE4A® Healthcare et FlexinGrid®

Utilisées **uniquement comme sources d'information**. Aucun PDF, aucune image de page et aucun téléchargement ne sont publiés.

## Visualisations originales (phase 2)

Créées dans ce dépôt, en SVG/CSS animé, sans code issu des applications Responsive Utility : balayage thermique avec comparateur (`components/ces/ThermalScan.astro`), courbes de charge et de température (`PlatformChart`), livrables sectoriels (`DeliverableVisual`), méthode en quatre étapes (`MethodSteps`), coupe d'hôpital pendant le scénario canicule et coupure (`components/offers/HospitalScenario.astro`), territoire énergétique (`FlexTerritory`) et graphique production/demande (`FlexChart`). Toutes signalées comme illustratives, sans données réelles.

## Phase 3 : recherche de nouvelles photographies

- Site historique responsiveutility.com : les visuels portent des noms de fichiers de type « prompt » et ont l'aspect d'images générées par IA. **Non réutilisés**, car ils ne montrent pas de réalité de l'entreprise.
- LinkedIn (vue publique) : des photos d'événements existent (VivaTech 2026, annonce CES). Elles ne sont pas téléchargées : droits non établis et accès restreint. À demander en fichiers originaux (VALIDATION.md).
- UPJV, page de lancement de PE4A : pas de photo réutilisable sous licence identifiée.
- Aucune image générée ne représente une personne, un portrait, une installation ou une réalisation.

## Non utilisés volontairement

- Visuels du site actuel générés par IA (Midjourney) : non réutilisés.
- Logos de Business France et du CES : non affichés.
- Aucun portrait de Flavie Lorre : un portrait officiel autorisé est à fournir.
- Code et captures de Heat Check : l'application n'est pas copiée (voir DEPLOYMENT.md, proxy).

## Polices

Manrope, Inter (SIL Open Font License) et IBM Plex Mono (OFL), auto-hébergées via Fontsource : aucune requête vers Google Fonts.

## Consolidation du 25/12/2026 : répétitions et légendes

- Les trois pages sectorielles du microsite CES n'affichent plus toutes la photo de l'équipe au laboratoire : chacune reprend une photo différente du lot (Santé : local électrique ; Collectivités : présentation scientifique ; Industrie : groupe électrogène).
- Restent communes à toutes les pages CES, par construction : la photo de l'équipe dans le bloc « Science » de l'accueil et de Science & équipe, et la photo de démonstration dans le bloc Heat Check présent en bas de chaque page CES.
- Textes alternatifs neutralisés là où l'identité des personnes ou le lieu ne sont pas établis (« deux personnes », « une équipe de recherche », sans mention de l'UPJV ni d'un hôpital).
- Aucune photo n'illustre un événement auquel elle ne correspond pas sans le dire : l'actualité CES 2027 et l'actualité du lancement de PE4A portent une légende qui précise que la photo n'a pas été prise lors de l'événement.

## Phase 4 (25/12/2026) : visuels originaux

| Fichier | Nature | Usage | Statut |
| --- | --- | --- | --- |
| `public/twin/{normal,heat,grid}-{800,1200,1600}.webp` | Rendus de la maquette 3D procédurale du site (`src/scripts/twin3d.ts`), générés par `scripts/twin-posters.mjs` | Premier affichage et solution de repli du hero d'accueil | Création originale, illustrative, sans données réelles ; mention affichée sur la maquette |
| Coupe d'hôpital (`HospitalCutaway.astro`) | SVG dessiné au build | Page PE4A® Healthcare | Création originale, hôpital type, niveaux qualitatifs |

Aucune photographie, aucun modèle 3D et aucune texture tiers n'ont été ajoutés en phase 4.

## Phase 6 (26/12/2026)

| Élément | Origine | Usage | Statut |
| --- | --- | --- | --- |
| Comparateur thermique CES (`ThermalScan.astro`) | Scènes axonométriques générées au build en SVG (campus, hôpital, patrimoine public, halle industrielle), cinq couches de géométrie identique | Accueil et pages secteurs du microsite CES | Création originale. Palette relative « échanges faibles → forts », sans température ni mesure ; mention affichée |
| Maquette 3D (`twin3d.ts`) : rues, parking des bornes, arbres, bandeaux vitrés | Géométrie procédurale Three.js (MIT, déjà installé) | Hero d'accueil ; images fixes `public/twin/*` régénérées | Création originale |
| Scénario de la coupe d'hôpital, graphique FlexinGrid, chaîne technologique | SVG et CSS dessinés au build | PE4A® Healthcare, FlexinGrid®, Recherche & Innovation | Création originale, qualitative |

Aucune nouvelle dépendance, aucune photographie, aucun modèle 3D, aucune texture et aucun code tiers ajoutés en phase 6.
