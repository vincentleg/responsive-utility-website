# Informations à obtenir de Responsive Utility

Les points ci-dessous sont **absents du site public**, ou formulés prudemment, tant qu'ils ne sont pas confirmés. Ce fichier ne contient que des informations déjà publiques. Les échanges internes et les coordonnées personnelles restent hors du dépôt. Mise à jour : 25 décembre 2026.

## 1. Bloquant pour la publication officielle (bascule du domaine)

1. **Relecture des textes FR et EN par Flavie**, en priorité : accueil, PE4A® Healthcare, FlexinGrid®, Recherche (tableau « Qui fait quoi »), À propos, kit presse.
2. **Mentions légales** : forme juridique, capital, directeur de la publication, adresse du siège à publier (trois adresses différentes circulent : site, LinkedIn, registre).
3. **Circuit d'envoi des formulaires** : service (Resend gratuit ou autre), adresse de réception, domaine expéditeur vérifié. Tant que `RESEND_API_KEY`, `CONTACT_TO_EMAIL` et `CONTACT_FROM_EMAIL` ne sont pas définis, les formulaires indiquent qu'ils ne sont pas reliés et proposent l'email.
4. **Politique de confidentialité** : durée de conservation (3 ans proposée), sous-traitants (Vercel, service d'email), contact RGPD.
5. **Hébergement professionnel** : l'offre gratuite de Vercel (Hobby) est réservée à un usage non commercial. Décision à prendre (Vercel Pro ou autre hébergeur). Rien n'a été souscrit.
6. **Logos partenaires** (UPJV, CHU Amiens-Picardie, Région Hauts-de-France, Gazelec, UE) : autorisation de chaque institution.

## 2. Nécessaire pour le CES (6 janvier 2027)

7. **Emplacement exact dans l'îlot 60400.** La liste officielle des exposants (état au 24/12/2026) attribue 60400 à 22 exposants du Pavillon France : c'est un îlot, pas un stand individuel. Le site parle d'« îlot 60400 ». Le lien de plan fourni contient `hallID=D` alors qu'Eureka Park est au Hall G : confirmer le lien définitif.
8. **Lien Calendly** `https://calendly.com/flavielorre/rendez-vous-avec-flavie` (centralisé dans `CES.bookingUrl`, `src/config/site.ts`). Confirmer, ou mettre `null` pour revenir au formulaire.
9. **QR code** `www.responsiveutility.com/ces` : ne fonctionnera qu'après la bascule du domaine. Si l'impression a lieu avant, ajouter une redirection sur le site actuel ou imprimer l'URL de prévisualisation.
10. **Adresse `info@responsiveutility.com`** : confirmer qu'elle est relevée pendant le salon.
11. **Heat Check sur la tablette du stand** : le fonctionnement hors connexion n'a **pas** été vérifié sur un appareil réel. Tester sur la tablette : ouvrir `/ces/demo/` (ou `/ces/demo/fr/`) avec connexion, laisser charger une simulation complète, passer en mode avion, recharger et relancer un scénario.
11 bis. **QR code de l'écran de fin de Heat Check** : il affiche `ces.responsiveutility.com/ces/health`, qui répond aujourd'hui 403 (le sous-domaine pointe sur l'hébergement actuel). Soit l'équipe Heat Check le remplace par `www.responsiveutility.com/ces/health/`, soit le sous-domaine `ces` est relié au nouveau site lors de la bascule (voir LAUNCH.md). Nous ne modifions pas l'application.
12. **Fichiers du kit presse** : communiqués FR/EN, fiche institutionnelle, portrait officiel, pack photos haute définition. Le kit ne publie aujourd'hui que les logos SVG ; les autres fichiers ont été retirés de la page en attendant.

## 3. Photographies à autoriser ou à fournir

13. **Consentement des personnes visibles** sur les six photos du microsite et **accord des établissements** (local électrique, groupe électrogène, diapositive sur un parc hospitalier). Les légendes sont restées neutres sur les lieux.
14. **Portrait officiel de Flavie Lorre** (droits d'usage). Aucun portrait n'est publié ; la photo LinkedIn n'est pas utilisée.
15. **Photos à fournir** en fichiers originaux : VivaTech 2026, laboratoire PE4A, Banque de l'énergie®, équipe, stand CES. Elles remplaceraient les dernières photos de banque d'images (secteurs, solutions). Les publications LinkedIn qui en contiennent sont listées en section 7.

## 4. Informations scientifiques et commerciales à confirmer

16. **CHU Amiens-Picardie et PE4A Santé** : aucune source publique ne relie le CHU à PE4A. Confirmer la formulation « partenaire de recherche » (non client).
17. **FlexinGrid®** : maturité commerciale de l'offre, rôle exact de Gazelec.
18. **Banque de l'énergie®** : enregistrement de la marque, rôle de Responsive Utility dans VERTPOM, fonctions opérationnelles aujourd'hui.
19. **GridFlow et PowerLost** : stade (le site indique « en développement » et « projet de R&D ») et partenaires.
20. **Affirmations de la page LinkedIn « À propos » non publiées** : reprise de VERTPOM début 2022 avec l'ADEME, pilotes 2023 à l'UPJV et à Paris, environ 70 % de réduction des coûts de maintenance, environ 1 M€/an pour une collectivité de 8 000 habitants. Fournir les sources ou les laisser hors du site.
21. **Délégation Girls & Tech / Nexus Luxembourg (Women Founders) au CES 2027** et chiffre « jusqu'à 20 % d'économies » : participation et chiffre à confirmer avant toute actualité (publication en section 7).
22. **Affirmations du microsite à sourcer** : Beauvais juin 2026, incidents IRM en Angleterre, FHF juillet 2026, 35 à 37 °C dans les hôpitaux parisiens, fermetures d'écoles (2 200 et 845), décret 2025-482.
23. **Biographie de Flavie** (Sanofi, LNA Santé, Audencia, Polytechnique) et rôles publics (co-direction du LabCom PE4A, ambassadrice SHE Changes Climate).
24. **Références clients publiables**, avec accord écrit : aucune n'est citée.

## 5. Accès nécessaires

25. **Dépôts sources** `cagudeloFR/ru-ces-demo` et `cagudeloFR/ru-heat-check` (privés, aucune invitation pour `vincentleg`), et **autorisation écrite** avant toute copie de code dans ce dépôt public.
26. **Traduction française de Heat Check** : impossible sans le code. Le site indique « démonstration en anglais ».
27. **Connexion GitHub ↔ Vercel** pour le déploiement automatique (Vercel → Settings → Git), à faire par le titulaire du compte.

## 6. Peut attendre

28. **Écart de coût « Night cooling »** (hôpital, 2050) : non reproduit sur la version en ligne (carte et total à 30–80 k€ ; 10–30 k€ correspond à l'EHPAD). À vérifier par l'équipe dans le code ; aucun calcul modifié.
29. **Actualités supplémentaires** : publications, presse, conférences à venir.
30. **Pack logo complet** (EPS, PNG, charte).

## 7. Publications et photos LinkedIn identifiées, non intégrées

Consultées en vue publique, sans connexion, le 25/12/2026. Les dates sont déduites de l'identifiant public de chaque publication. Les images ne sont pas lisibles sans connexion : leur contenu exact reste à voir avec Flavie. Pour chaque ligne, demander l'autorisation de reprendre la photo (fichier original) et, le cas échéant, le texte.

| Date | Publication | Contenu | Statut sur le site | À demander |
| --- | --- | --- | --- | --- |
| 23/12/2026 | [Responsive Utility, annonce CES 2027](https://www.linkedin.com/posts/responsive-utility_ces2027-energyresilience-deeptech-activity-7541490936263106560-51o_) | IA prédictive et jumeaux numériques au CES, Eureka Park, Pavillon France, #60400 ; reprend un texte de Flavie sur la délégation Business France | Source de l'actualité CES (texte reformulé, sans image) | Visuel de l'annonce, s'il existe |
| 17/06/2026 | [Responsive Utility, VivaTech 2026](https://www.linkedin.com/posts/responsive-utility_happy-to-join-the-weconnect-international-activity-7473035945274118145-kTx5) | Délégation WEConnect International à VivaTech, recherche de partenaires et de projets pilotes | Source de l'actualité VivaTech, publiée sans photo | Les photos jointes (environ 7) et l'accord des personnes visibles |
| 28/04/2026 | [Responsive Utility, Girls & Tech](https://fr.linkedin.com/posts/responsive-utility_ce-post-met-le-doigt-sur-un-d%C3%A9s%C3%A9quilibre-activity-7454905123547488257-dSaM) | Partage d'un post de Gwenaëlle Bailly (Girls & Tech) sur la flexibilité de la demande ; délégation Nexus Luxembourg (Women Founders) au CES 2027, entretien | Non publié (point 21) | Confirmation de la délégation, de l'entretien et du chiffre de 20 % |
| – | [Image de couverture de la page entreprise](https://www.linkedin.com/company/responsive-utility/) | Bannière de la page LinkedIn | Non utilisée | Fichier original et droits, si elle doit servir |
| Mai 2025 | Publications de Flavie Lorre : [« Et si on plaçait enfin… »](https://www.linkedin.com/posts/flavielorre_%F0%9D%90%84%F0%9D%90%AD-%F0%9D%90%AC%F0%9D%90%A2-%F0%9D%90%A8%F0%9D%90%A7-%F0%9D%90%A9%F0%9D%90%A5%F0%9D%90%9A%F0%9D%90%9C%F0%9D%90%9A%F0%9D%90%A2%F0%9D%90%AD-%F0%9D%90%9E%F0%9D%90%A7%F0%9D%90%9F%F0%9D%90%A2%F0%9D%90%A7-activity-7327569490697728000-zUu3) (12/05/2025), [« L'industrie avance… »](https://www.linkedin.com/posts/flavielorre_%F0%9D%90%8B%F0%9D%90%A2%F0%9D%90%A7%F0%9D%90%9D%F0%9D%90%AE%F0%9D%90%AC%F0%9D%90%AD%F0%9D%90%AB%F0%9D%90%A2%F0%9D%90%9E-%F0%9D%90%9A%F0%9D%90%AF%F0%9D%90%9A%F0%9D%90%A7%F0%9D%90%9C%F0%9D%90%9E-%F0%9D%90%8B%F0%9D%90%9E-activity-7328294245532901377-D2pB) (14/05/2025) | Tribunes sur l'énergie et l'industrie | Non reprises : le site cite déjà trois tribunes (mars et mai 2025) | Choix des tribunes à mettre en avant, et visuels associés |
| Avril 2025 | Publications de Flavie Lorre : [« 3/5 des technologies… »](https://www.linkedin.com/posts/flavielorre_%F0%9D%9F%91%F0%9D%9F%93-%F0%9D%90%9D%F0%9D%90%9E%F0%9D%90%AC-%F0%9D%90%AD%F0%9D%90%9E%F0%9D%90%9C%F0%9D%90%A1%F0%9D%90%A7%F0%9D%90%A8%F0%9D%90%A5%F0%9D%90%A8%F0%9D%90%A0%F0%9D%90%A2%F0%9D%90%9E%F0%9D%90%AC-%F0%9D%90%A7-activity-7318872177888407552-O-I9) (18/04/2025), [« La chute du capital-risque »](https://www.linkedin.com/posts/flavielorre_%F0%9D%90%8B%F0%9D%90%9A-%F0%9D%90%9C%F0%9D%90%A1%F0%9D%90%AE%F0%9D%90%AD%F0%9D%90%9E-%F0%9D%90%9D%F0%9D%90%AE-%F0%9D%90%9C%F0%9D%90%9A%F0%9D%90%A9%F0%9D%90%A2%F0%9D%90%AD%F0%9D%90%9A%F0%9D%90%A5-%F0%9D%90%AB%F0%9D%90%A2%F0%9D%90%AC%F0%9D%90%AA%F0%9D%90%AE%F0%9D%90%9E-activity-7319959328185081856-hyp2) (21/04/2025), [« Chief Economists Outlook 2025 »](https://www.linkedin.com/posts/flavielorre_chief-economists-outlook-2025-activity-7318147399967780865-ezzL) (16/04/2025) | Commentaires d'actualité économique | Non reprises (hors cœur de métier) | Rien, sauf souhait contraire |

Non consultés : la page LinkedIn [PE4A](https://www.linkedin.com/company/pe4a) et les publications des partenaires (UPJV, Gazelec, Business France), à vérifier pour d'éventuelles photos du laboratoire ou du lancement du 13/10/2025.

Photos publiées sur le site : les six photos fournies avec le microsite CES (inventaire et statut dans ASSETS.md). Aucune photo LinkedIn n'est publiée.


## Phase 4 : contenus à faire relire (25/12/2026)

- Maquette 3D de l'accueil : textes des six points d'intérêt et des trois scénarios (`src/content/twin3d.ts`). Mention « Émulation de réseau basse tension sur la Banque de l’énergie® » reprise des sources déjà validées.
- Coupe d'hôpital PE4A® Healthcare : fiches des 13 espaces (`src/content/cutaway.ts`). Niveaux qualitatifs d'un hôpital type, à faire valider par l'équipe scientifique.
- Curseur horaire FlexinGrid® : horaires des usages flexibles purement illustratifs.


## Phase 5 : points ajoutés le 26/12/2026

- **Numéros INPI** des marques PE4A, FlexinGrid, LabCom PE4A, Banque de l'énergie et Positive Energy For All (titulaire, date, classes). Les mentions légales disent désormais « dénominations utilisées par Responsive Utility ».
- **Adresse du siège** (Paris 20e) : publication de l'adresse complète dans les mentions légales, obligatoire pour la mise en ligne officielle. Le site cite seulement la ville.
- **Établissement de Saint-Ouen-sur-Seine** (ouvert le 18/11/2024) : rôle à préciser si l'on souhaite le mentionner ailleurs que dans les mentions légales.
- **Fiche Entrepreneurs pour la planète** : elle décrit encore l'entreprise au stade « idée ». Mise à jour à demander à l'association.
- **CTA des offres** : PE4A® Healthcare et FlexinGrid® mènent désormais au formulaire de contact permanent (sujet présélectionné), et non au questionnaire CES. Choix à confirmer après le salon.

## Phase 6 (26/12/2026)

- **Ressources éditoriales** : relecture par Flavie des quatre articles (jumeau numérique énergétique, risques thermiques des hôpitaux, flexibilité, décret tertiaire et BACS). Ils sont signés « Responsive Utility », sans nom de personne. Une signature nominative suppose l'accord de la personne concernée.
- **Scénario illustratif de la coupe d'hôpital** (canicule, perte du froid, coupure, secours) : qualitatif, cohérent avec la brochure PE4A® Healthcare ; formulation à valider.
- **Comparateur thermique CES** : les points numérotés reprennent les libellés existants du microsite ; les zones marquées « vulnérables » sont illustratives.
- **Chaîne technologique** (Recherche & Innovation) : huit étapes décrites en termes généraux, sans interface produit ; à confirmer par l'équipe scientifique.
- **Non réalisé faute d'accès** : traduction française et version hors ligne de Heat Check (dépôt source non accessible), vérification du QR code intégré à l'application originale.
