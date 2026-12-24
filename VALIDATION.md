# Informations à valider avec Responsive Utility

Les points ci-dessous sont **absents du site public** (ou formulés prudemment) tant qu'ils ne sont pas confirmés. Ce fichier ne contient que des informations déjà publiques ; les échanges internes doivent rester hors du dépôt.

## Priorité haute, avant le CES (6 janvier 2027)

1. **Position exacte dans l'îlot 60400** (Pavillon France, Eureka Park, Venetian Expo, Hall G). Le site affiche « Booth 60400 » et précise que la position exacte sera indiquée. Le lien de plan fourni contient `hallID=D` alors que les sources placent Eureka Park au Hall G : vérifier le lien définitif.
2. **Lien Calendly** `https://calendly.com/flavielorre/rendez-vous-avec-flavie` : repris du microsite, centralisé dans `CES.bookingUrl` (`src/config/site.ts`), **à confirmer par Flavie**. Mettre `null` pour revenir au formulaire.
3. **Ambitions CES** : le texte « Ouvrir de nouvelles collaborations » est une proposition à relire (cibles, partenaires recherchés, annonces éventuelles).
4. **Configuration de l'envoi du formulaire** : choisir le circuit (Resend gratuit ou autre), l'adresse de réception et un domaine expéditeur vérifié. En attendant, le formulaire affiche honnêtement qu'il n'est pas relié et propose l'envoi par email.
5. **URL courte du QR code** `www.responsiveutility.com/ces` : elle ne fonctionnera qu'après la bascule du domaine vers le nouveau site. Si le QR doit être imprimé avant, utiliser une redirection depuis le site actuel ou imprimer l'URL de prévisualisation.

## Identité et coordonnées

6. **Fichiers vectoriels officiels du logo** (SVG/EPS) et charte éventuelle. Le symbole actuel est une reconstruction approximative.
7. **Adresse postale publique** : le site actuel, LinkedIn et le registre du commerce indiquent des adresses différentes (Saint-Ouen-sur-Seine, Paris, Amiens). Aucune adresse n'est publiée ; les mentions légales renvoient vers l'annuaire officiel des entreprises.
8. **Téléphone** de Flavie (figurant dans les supports CES) : **non publié** tant que la validation finale n'est pas donnée.
9. **Emails** : `flavielorre@responsiveutility.com` (contact presse et institutionnel) et `info@responsiveutility.com` (microsite CES, pied de page CES) sont affichés comme dans les supports CES. Confirmer que `info@` est bien relevée.
10. **Hébergeur et éditeur** : confirmer la forme juridique, le capital social et le directeur de la publication pour les mentions légales.

## Fondatrice

11. **Portrait officiel** de Flavie Lorre (droits d'usage) : absent du site et du kit presse ; la photo LinkedIn temporaire n'est pas utilisée.
12. **Biographie validée** : parcours, formation, mandats. Les éléments trouvés sur des agrégateurs ne sont pas repris.
13. **Rôles publics** : co-direction du LabCom PE4A, rôle d'ambassadrice SHE Changes Climate (cités sur LinkedIn, non repris).
14. **Date exacte** de la distinction Mariannes du Climat (le site indique 2025).

## Technologies et recherche

15. **Banque de l'énergie®** : enregistrement de la marque, rôle de Responsive Utility dans VERTPOM, fonctionnalités opérationnelles aujourd'hui, niveau de maturité, sites ou réseaux équipés (sans les nommer sans accord).
16. **FlexinGrid®** : maturité commerciale. Le site le présente comme « programme de R&D cofinancé par l'UE » (Responsive Utility, Gazelec, UPJV, FEDER) dont l'offre « stress test de flexibilité » est décrite d'après la brochure ; confirmer qu'elle peut être proposée commercialement aujourd'hui, et le rôle exact de Gazelec.
17. **PowerLost** : statut (recherche, prototype, pilote) et partenaires.
18. **Jumeaux numériques et IA prédictive** : niveau de maturité réel (prestations réalisées, outils internes, R&D), pour ajuster la formulation de la page Solutions.
19. **Références clients** : aucune n'est citée. Fournir les références publiables, avec accord écrit.
20. **Logos partenaires** (UPJV, CHU Amiens-Picardie, Région Hauts-de-France, Gazelec, UE) : repris du microsite ; autorisation formelle de chaque institution à confirmer. **Rôle du CHU Amiens-Picardie** (PE4A Santé) : partenaire de recherche, pas client ; confirmer la formulation.

## Contenus

21. **Relecture des textes FR et EN** par Flavie, en particulier les pages Santé, Recherche et CES.
22. **Actualités** : autres événements, publications, presse à ajouter.
23. **Photographies réelles** : six photos du microsite sont désormais utilisées (ASSETS.md). Confirmer le consentement des personnes visibles et l'accord des établissements filmés (local électrique, groupe électrogène). Fournir d'autres photos (stand, laboratoire PE4A, Banque de l'énergie) pour remplacer les photos de banque d'images restantes.
24. **Politique de confidentialité** : durée de conservation (3 ans proposée), sous-traitants (Vercel, service d'envoi d'email), contact RGPD.

## Phase 2 : microsite CES et Heat Check

25. **Accès aux dépôts sources** `cagudeloFR/ru-ces-demo` et `cagudeloFR/ru-heat-check` : privés, aucune invitation en attente pour le compte `vincentleg` (vérifié via l'API GitHub). Sans accès, le microsite a été reconstruit à partir des pages publiques et Heat Check est servi tel quel par proxy.
26. **Autorisation explicite** de Responsive Utility avant toute copie de code des deux applications dans ce dépôt public (non fait).
27. **Traduction française de Heat Check** : impossible sans le code source ; le site indique « la démonstration est en anglais ».
28. **Écart de coût « Night cooling »** (hôpital, 2050) : non reproduit sur la version en ligne au 24/12/2026. La carte affiche 30–80 k€ et le total après sélection 30–80 k€. La plage 10–30 k€ apparaît pour l'EHPAD. Hypothèses : version antérieure de l'application, ou confusion avec un autre bâtiment ou une combinaison de mesures (le total peut agréger différemment). À vérifier par l'équipe dans le code ; aucun calcul n'a été modifié.
29. **Mode hors ligne de Heat Check** : l'application est une PWA (service worker). Servie sous `/ces/demo/` via proxy, son fonctionnement hors ligne doit être testé sur la tablette du stand avant le salon. Recommandation : charger l'app une fois avec connexion, l'installer sur l'écran d'accueil, puis tester en mode avion.
30. **Formulaire de qualification** (4 étapes) et formulaire investisseurs : envoi vers `/api/lead`, inactif tant que `RESEND_API_KEY`, `CONTACT_TO_EMAIL` et `CONTACT_FROM_EMAIL` ne sont pas définis. Choisir l'adresse de réception et vérifier le domaine expéditeur.
31. **Affirmations du microsite à sourcer** (voir SOURCES.md) : Beauvais juin 2026, incidents IRM en Angleterre, FHF juillet 2026, 35–37 °C dans les hôpitaux parisiens, fermetures d'écoles, décret 2025-482, etc. Elles sont reprises telles que publiées par Responsive Utility.
32. **Téléchargements du kit presse** : communiqués FR/EN, fiche institutionnelle, photos d'équipe et scientifiques, portrait, signalés « Bientôt disponible ». Seuls les logos SVG sont téléchargeables.
