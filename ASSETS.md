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

## Logo

- `public/brand/responsive-utility-logo.png` : logo officiel récupéré sur le site actuel de Responsive Utility (propriété de l'entreprise).
- `src/components/Logo.astro` : reconstruction vectorielle approximative du symbole pour un rendu net à toutes les tailles. **À remplacer par les fichiers vectoriels officiels** (voir `VALIDATION.md`).

## Non utilisés volontairement

- Visuels du site actuel générés par IA (Midjourney) : non réutilisés.
- Logos de l'UPJV, de la Région, du FEDER, de Business France, du CES : non affichés tant que leur usage n'est pas autorisé ; les partenaires sont cités en texte.
- Aucune photo de Flavie Lorre : un portrait autorisé est à fournir.

## Polices

Manrope, Inter (SIL Open Font License) et IBM Plex Mono (OFL), auto-hébergées via Fontsource : aucune requête vers Google Fonts.
