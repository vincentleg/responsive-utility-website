# Informations à valider avec Responsive Utility

Les points ci-dessous sont **absents du site public** (ou formulés prudemment) tant qu'ils ne sont pas confirmés. Ce fichier ne contient que des informations déjà publiques ; les échanges internes doivent rester hors du dépôt.

## Priorité haute, avant le CES (6 janvier 2027)

1. **Numéro exact du stand** dans l'îlot 60400 du Pavillon France. Le site indique « Pavillon France, îlot 60400 » et précise que le numéro exact sera communiqué. Note : le lien de plan fourni pointe vers `hallID=D`, alors que les sources officielles situent Eureka Park au Hall G du Venetian Expo. Vérifier le lien définitif du plan.
2. **Outil de prise de rendez-vous** utilisé par Flavie (Calendly, Cal.com, Bookings…). À renseigner dans `CES.bookingUrl` (`src/config/site.ts`). À défaut, les boutons mènent au formulaire de contact.
3. **Ambitions CES** : le texte « Ouvrir de nouvelles collaborations » est une proposition à relire (cibles, partenaires recherchés, annonces éventuelles).
4. **Configuration de l'envoi du formulaire** : choisir le circuit (Resend gratuit ou autre), l'adresse de réception et un domaine expéditeur vérifié. En attendant, le formulaire affiche honnêtement qu'il n'est pas relié et propose l'envoi par email.
5. **URL courte du QR code** `www.responsiveutility.com/ces` : elle ne fonctionnera qu'après la bascule du domaine vers le nouveau site. Si le QR doit être imprimé avant, utiliser une redirection depuis le site actuel ou imprimer l'URL de prévisualisation.

## Identité et coordonnées

6. **Fichiers vectoriels officiels du logo** (SVG/EPS) et charte éventuelle. Le symbole actuel est une reconstruction approximative.
7. **Adresse postale publique** : le site actuel, LinkedIn et le registre du commerce indiquent des adresses différentes (Saint-Ouen-sur-Seine, Paris, Amiens). Aucune adresse n'est publiée ; les mentions légales renvoient vers l'annuaire officiel des entreprises.
8. **Téléphone** : publié sur le site actuel, non repris. Confirmer s'il doit apparaître.
9. **Email de contact** : `flavielorre@responsiveutility.com` est utilisé. Une adresse générique (contact@…) serait préférable pour un usage international.
10. **Hébergeur et éditeur** : confirmer la forme juridique, le capital social et le directeur de la publication pour les mentions légales.

## Fondatrice

11. **Portrait officiel** de Flavie Lorre (droits d'usage) : un monogramme le remplace.
12. **Biographie validée** : parcours, formation, mandats. Les éléments trouvés sur des agrégateurs ne sont pas repris.
13. **Rôles publics** : co-direction du LabCom PE4A, rôle d'ambassadrice SHE Changes Climate (cités sur LinkedIn, non repris).
14. **Date exacte** de la distinction Mariannes du Climat (le site indique 2025).

## Technologies et recherche

15. **Banque de l'énergie®** : enregistrement de la marque, rôle de Responsive Utility dans VERTPOM, fonctionnalités opérationnelles aujourd'hui, niveau de maturité, sites ou réseaux équipés (sans les nommer sans accord).
16. **FlexInGrid** : statut, partenaires, financements, calendrier, ce qui sera montré au CES.
17. **PowerLost** : statut (recherche, prototype, pilote) et partenaires.
18. **Jumeaux numériques et IA prédictive** : niveau de maturité réel (prestations réalisées, outils internes, R&D), pour ajuster la formulation de la page Solutions.
19. **Références clients** : aucune n'est citée. Fournir les références publiables, avec accord écrit.
20. **Logos partenaires** (UPJV, Région Hauts-de-France, FEDER, Business France) : autorisation et fichiers ; certaines aides imposent l'affichage des logos et de la mention FEDER.

## Contenus

21. **Relecture des textes FR et EN** par Flavie, en particulier les pages Santé, Recherche et CES.
22. **Actualités** : autres événements, publications, presse à ajouter.
23. **Photographies réelles** (équipe, sites, stand, démonstrateurs) à substituer progressivement aux photos de banque d'images.
24. **Politique de confidentialité** : durée de conservation (3 ans proposée), sous-traitants (Vercel, service d'envoi d'email), contact RGPD.
