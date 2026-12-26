/**
 * Contenus éditoriaux, version française.
 * Chaque affirmation factuelle est documentée dans SOURCES.md.
 * Les informations non confirmées ne figurent pas ici : voir VALIDATION.md.
 */
export const fr = {
  meta: {
    home: {
      title: 'Responsive Utility · Intelligence et résilience énergétiques',
      description:
        'IA prédictive et jumeaux numériques fondés sur la physique pour soumettre hôpitaux, bâtiments et réseaux à des stress tests : canicule, coupure, capacité.',
    },
    solutions: {
      title: 'Solutions d’intelligence énergétique',
      description:
        'Supervision énergétique, IA prédictive, jumeau numérique du bâtiment, flexibilité électrique, GTB, mobilité électrique et accompagnement réglementaire.',
    },
    sectors: {
      title: 'Secteurs d’intervention',
      description:
        'Résilience énergétique et climatique des hôpitaux, collectivités, sites industriels, réseaux et bâtiments : enjeux, méthodes et bénéfices attendus.',
    },
    health: {
      title: 'Résilience thermique des hôpitaux',
      description:
        'Canicules, besoins de froid, équipements sollicités : comment l’IA prédictive et les jumeaux numériques aident les hôpitaux à anticiper leurs fragilités.',
    },
    research: {
      title: 'Recherche et innovation énergétique : PE4A',
      description:
        'Recherche appliquée en flexibilité électrique, émulation de réseau, détection des pertes et modélisation énergétique, avec l’Université de Picardie Jules Verne.',
    },
    pe4a: {
      title: 'PE4A, laboratoire commun avec l’UPJV',
      description:
        'PE4A (Positive Energy For All), laboratoire de recherche public-privé de Responsive Utility et de l’Université de Picardie Jules Verne, lancé le 13 octobre 2025.',
    },
    energyBank: {
      title: 'Banque de l’énergie® : plateforme de recherche',
      description:
        'La Banque de l’énergie® émule un réseau basse tension pour tester la coordination de la production, de la demande et du stockage avant tout déploiement.',
    },
    about: {
      title: 'À propos de Responsive Utility et de Flavie Lorre',
      description:
        'Entreprise française de deeptech fondée par Flavie Lorre, lauréate des Mariannes du Climat, spécialisée en intelligence énergétique et infrastructures critiques.',
    },
    news: {
      title: 'Actualités et tribunes',
      description:
        'Actualités datées et sourcées de Responsive Utility : CES 2027, VivaTech 2026, lancement de PE4A, Mariannes du Climat, et tribunes de sa fondatrice.',
    },
    ces: {
      title: 'Responsive Utility au CES 2027, Las Vegas',
      description:
        'Responsive Utility expose au CES 2027 du 6 au 9 janvier, Eureka Park, Pavillon France : stress tests hospitaliers, FlexinGrid® et démonstration Heat Check.',
    },
    contact: {
      title: 'Contacter Responsive Utility',
      description:
        'Contactez Responsive Utility pour un stress test hospitalier, une étude de flexibilité, la résilience d’une infrastructure ou un partenariat de recherche.',
    },
    legal: {
      title: 'Mentions légales',
      description: 'Mentions légales du site Responsive Utility : éditeur, hébergeur, propriété intellectuelle et crédits.',
    },
    privacy: {
      title: 'Politique de confidentialité',
      description: 'Comment Responsive Utility traite les données personnelles transmises via ce site : finalités, base légale, durée de conservation, destinataires et droits.',
    },
  },

  /* ------------------------------------------------------------------ ACCUEIL */
  home: {
    hero: {
      eyebrow: 'Intelligence énergétique. Résilience des infrastructures.',
      title: 'Anticiper. Simuler. Protéger.',
      lead:
        'Responsive Utility associe IA prédictive et jumeaux numériques fondés sur la physique pour anticiper les risques énergétiques et thermiques des hôpitaux, des collectivités et des sites industriels, renforcer leur résilience et piloter leur flexibilité.',
      sub: 'Deux stress tests pour décider avant d’investir : PE4A® Healthcare pour les hôpitaux, FlexinGrid® pour la flexibilité et la capacité.',
      primary: 'Découvrir nos solutions',
      secondary: 'Nous contacter',
      secondaryCes: 'Nous rencontrer au CES 2027',
      imageAlt: 'Façade vitrée d’un bâtiment tertiaire éclairée de nuit, étages visibles à travers les vitres',
      overlay: [
        { label: 'Façade', value: 'apports thermiques' },
        { label: 'Production de froid', value: 'sollicitation' },
        { label: 'Réseau', value: 'disponibilité' },
      ],
    },
    ces: {
      eyebrow: 'CES 2027 · Las Vegas',
      title: 'Rendez-vous au CES 2027.',
      text:
        'Du 6 au 9 janvier 2027, Responsive Utility présente à Las Vegas son approche de la résilience thermique et énergétique des hôpitaux, ainsi que le projet de recherche FlexinGrid®.',
      facts: [
        { k: 'Dates', v: '6–9 janvier 2027' },
        { k: 'Lieu', v: 'Venetian Expo, Eureka Park' },
        { k: 'Pavillon', v: 'Pavillon France, îlot 60400' },
      ],
      cta: 'Découvrir nos pages CES 2027',
      pastTitle: 'Retour sur le CES 2027.',
      pastText:
        'Du 6 au 9 janvier 2027, Responsive Utility a présenté à Las Vegas son approche de la résilience des hôpitaux et le projet FlexinGrid®.',
    },
    vision: {
      eyebrow: 'Vision',
      title: 'L’énergie est devenue une question de résilience.',
      p1:
        'Épisodes de chaleur plus fréquents, réseaux plus sollicités, équipements vieillissants, obligations réglementaires : les exploitants d’infrastructures doivent désormais décider avec un temps d’avance. Réduire les consommations reste indispensable. Il faut aussi anticiper.',
      p2:
        'Responsive Utility réunit données, modélisation scientifique et intelligence artificielle pour rendre lisible le comportement énergétique d’un bâtiment, d’un site ou d’un territoire, identifier ses fragilités et éclairer les arbitrages, de l’exploitation quotidienne aux investissements de long terme.',
      figure: '+4 °C',
      figureText:
        'C’est le niveau de réchauffement à l’horizon 2100 retenu comme trajectoire de référence pour adapter la France hexagonale, dans le troisième Plan national d’adaptation au changement climatique (PNACC-3, mars 2025).',
      figureSource: 'Ministère de la Transition écologique',
      imageAlt: 'Toits de Paris dans la brume, la tour Eiffel au loin',
      compare: {
        title: 'Observer une consommation n’est pas anticiper un risque',
        head: ['Tableau de bord de suivi énergétique', 'Responsive Utility'],
        rows: [
          ['Montre ce que le bâtiment a consommé hier.', 'Simule son comportement l’été prochain, en 2030 ou en 2050.'],
          ['Signale un dépassement une fois survenu.', 'Repère les zones et les équipements qui atteindront leurs limites en premier, et dans quel délai.'],
          ['Compare les sites à des moyennes et à des ratios.', 'Modélise chaque bâtiment à partir de sa physique, calibré sur des mesures de terrain, avec des plages d’incertitude explicites.'],
          ['Laisse ouverte la décision d’investissement.', 'Teste chaque option dans un jumeau numérique avant tout engagement financier.'],
        ] as [string, string][],
      },
    },
    approach: {
      eyebrow: 'Notre approche',
      title: 'Des données à la décision.',
      lead:
        'Un même fil relie la mesure, la modélisation et l’action. Chaque étape rend la suivante plus fiable.',
      steps: [
        {
          k: 'Mesurer',
          title: 'Collecter et unifier',
          text: 'Compteurs multi-fluides, capteurs, gestion technique du bâtiment, météo et réseau : les données sont rassemblées dans un référentiel cohérent.',
        },
        {
          k: 'Modéliser',
          title: 'Comprendre et simuler',
          text: 'Modèles physiques et jumeaux numériques reproduisent le comportement thermique et énergétique des bâtiments et de leurs équipements.',
        },
        {
          k: 'Prédire',
          title: 'Anticiper',
          text: 'L’intelligence artificielle prédictive estime les besoins à venir, repère les dérives et prépare les scénarios de tension.',
        },
        {
          k: 'Décider',
          title: 'Agir en connaissance de cause',
          text: 'Pilotage, flexibilité, maintenance, adaptation et priorisation des investissements s’appuient sur des informations explicables.',
        },
      ],
      diagram: {
        sources: ['Compteurs', 'Capteurs', 'GTB', 'Météo', 'Réseau'],
        core: ['Jumeau numérique', 'IA prédictive'],
        outputs: ['Pilotage', 'Flexibilité', 'Maintenance', 'Investissement'],
        label: 'Schéma : les sources de données alimentent un jumeau numérique et des modèles prédictifs, qui éclairent quatre familles de décisions.',
      },
    },
    health: {
      eyebrow: 'Santé et infrastructures critiques',
      title: 'Quand la chaleur met l’hôpital sous tension.',
      lead:
        'Un établissement de santé fonctionne sans interruption. Lors d’un épisode de chaleur extrême, les besoins de refroidissement augmentent, les équipements techniques sont davantage sollicités et la moindre fragilité du système énergétique pèse sur l’organisation.',
      questions: [
        'Comment anticiper les effets d’une vague de chaleur sur les besoins énergétiques ?',
        'Quels équipements seront les plus sollicités, et à quel moment ?',
        'Où se situent les vulnérabilités, avant qu’une situation critique ne survienne ?',
        'Quels investissements prioriser pour adapter durablement le site ?',
      ],
      mapAlt:
        'Carte des températures de surface de Paris le 1er juillet 2025 au matin : les quartiers denses apparaissent en rouge, le bois de Boulogne en bleu',
      mapCaption:
        'Paris, 1er juillet 2025, 6 h 57, pendant la vague de chaleur européenne : plusieurs îlots dépassaient déjà 27 °C en surface avant 7 heures. Données NASA/JPL-Caltech, instrument ECOSTRESS.',
      legendMin: '15 °C',
      legendMax: '28 °C',
      legendLabel: 'Température de surface',
      cta: 'Voir notre approche pour les établissements de santé',
    },
    solutions: {
      eyebrow: 'Solutions',
      title: 'Un socle technologique, sept domaines d’intervention.',
      lead:
        'Les activités historiques de Responsive Utility, de la supervision à la mobilité électrique, s’organisent autour d’un même cœur : l’intelligence des données énergétiques.',
    },
    sectors: {
      eyebrow: 'Secteurs',
      title: 'Pour celles et ceux qui exploitent des infrastructures.',
    },
    research: {
      eyebrow: 'Recherche & Innovation',
      title: 'Une entreprise adossée à la recherche.',
      lead:
        'Responsive Utility développe ses technologies avec des laboratoires universitaires et des partenaires industriels. Cette exigence scientifique se traduit par des projets de recherche appliquée aux résultats transférables.',
      imageAlt: 'Laboratoire d’électronique équipé d’oscilloscopes et d’alimentations, chercheurs au travail en arrière-plan',
    },
    founder: {
      eyebrow: 'L’entreprise',
      title: 'Fondée par Flavie Lorre.',
      text:
        'Flavie Lorre a fondé Responsive Utility avec une conviction : la transition énergétique se joue autant dans la donnée et le pilotage que dans les équipements. Engagée dans les Hauts-de-France, elle fédère autour de ses projets des PME, des établissements de santé, des collectivités et des équipes académiques.',
      quote:
        'Transition énergétique, ce ne sont pas toujours les moyens qui manquent. Souvent, c’est la vision, les données… et le pilotage.',
      quoteSource: 'Flavie Lorre, tribune publiée sur LinkedIn, mai 2025',
      award: 'Lauréate des Mariannes du Climat, catégorie Recherche appliquée et ingénierie, décernées par SHE Changes Climate France.',
      cta: 'Découvrir l’entreprise',
    },
    news: {
      eyebrow: 'Actualités',
      title: 'À suivre.',
      cta: 'Toutes les actualités',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Parlons de vos infrastructures.',
      text:
        'Un site à fiabiliser, un patrimoine à piloter, un projet de recherche à construire : décrivez-nous votre contexte, nous revenons vers vous pour un premier échange.',
      primary: 'Écrire à l’équipe',
    },
  },

  /* ---------------------------------------------------------------- SOLUTIONS */
  solutions: {
    hero: {
      eyebrow: 'Solutions',
      title: 'L’intelligence énergétique, de la mesure à l’anticipation.',
      lead:
        'Sept domaines d’intervention, un même objectif : donner aux exploitants une vision claire de leur système énergétique et les moyens d’agir avant que les contraintes ne s’imposent.',
    },
    items: [
      {
        id: 'supervision',
        title: 'Intelligence énergétique et supervision',
        short: 'Suivi multi-fluides, détection des dérives, tableaux de bord pour piloter.',
        lead:
          'Première étape de toute stratégie énergétique : savoir précisément ce qui est consommé, où, quand et pourquoi.',
        points: [
          'Suivi en temps réel des consommations d’électricité, de gaz et d’eau',
          'Identification des gaspillages et des anomalies par analyse avancée des données',
          'Centralisation des données de plusieurs bâtiments ou sites',
          'Rapports mensuels et tableaux de bord personnalisés pour une gestion proactive',
        ],
        image: 'switchboard',
        imageAlt: 'Technicien intervenant sur un tableau électrique équipé de disjoncteurs modulaires',
      },
      {
        id: 'ia-predictive',
        title: 'Intelligence artificielle prédictive',
        short: 'Anticiper consommations, pics de puissance et besoins de refroidissement.',
        lead:
          'Les modèles prédictifs transforment l’historique des consommations, la météo et les usages en anticipations exploitables par les équipes.',
        points: [
          'Prévision des consommations et des appels de puissance',
          'Anticipation des besoins de refroidissement lors des épisodes de chaleur',
          'Détection précoce des dérives et des comportements anormaux',
          'Préparation de scénarios pour l’exploitation et les arbitrages',
        ],
        note: 'Ces travaux s’appuient sur des collaborations académiques, notamment le projet PE4A, qui mobilise des compétences en intelligence artificielle et en modélisation.',
        image: 'nightLights',
        imageAlt: 'Lumières des villes du pourtour méditerranéen photographiées de nuit depuis la Station spatiale internationale',
      },
      {
        id: 'jumeaux-numeriques',
        title: 'Jumeaux numériques',
        short: 'Représenter et simuler le comportement thermique et énergétique d’un site.',
        lead:
          'Un jumeau numérique énergétique reproduit un bâtiment, ses zones et ses équipements pour tester des situations avant qu’elles ne se produisent.',
        points: [
          'Représentation du bâtiment, de ses zones et de ses équipements techniques',
          'Simulation de scénarios : chaleur extrême, perturbation du réseau, évolution des usages',
          'Évaluation des vulnérabilités et des marges de manœuvre',
          'Comparaison d’options d’investissement avant tout engagement',
        ],
        image: 'facadeWindows',
        imageAlt: 'Façade d’immeuble de bureaux la nuit, fenêtres éclairées d’une lumière bleu-vert',
      },
      {
        id: 'flexibilite',
        title: 'Flexibilité énergétique et renouvelables',
        short: 'Autoconsommation, stockage et pilotage des flux pour mieux intégrer les ENR.',
        lead:
          'Adapter la consommation à la production renouvelable, lisser les charges et anticiper les pics : la flexibilité devient une ressource à part entière.',
        points: [
          'Solutions d’autoconsommation solaire pour bâtiments tertiaires et industriels',
          'Modélisation des besoins énergétiques et recommandations stratégiques',
          'Stockage et gestion des flux pour maximiser l’usage des énergies renouvelables',
          'Pilotage des usages pour lisser les charges et réduire les pointes',
        ],
        image: 'solar',
        imageAlt: 'Rangées de panneaux photovoltaïques sous un ciel clair',
      },
      {
        id: 'batiments-intelligents',
        title: 'Bâtiments intelligents et automatisation',
        short: 'GTB et BACS, scénarios d’automatisation, optimisation des équipements.',
        lead:
          'La gestion technique du bâtiment fait le lien entre l’analyse et l’action sur les équipements.',
        points: [
          'Intégration de solutions de gestion technique du bâtiment (GTB, BMS)',
          'Optimisation des équipements et automatisation des scénarios énergétiques',
          'Mise en conformité avec le décret BACS et la RE2020',
        ],
        image: 'rooftopCooling',
        imageAlt: 'Unités de climatisation installées sur le toit d’un bâtiment contemporain',
      },
      {
        id: 'mobilite-electrique',
        title: 'Mobilité électrique',
        short: 'Infrastructures de recharge dimensionnées et pilotées pour limiter l’impact réseau.',
        lead:
          'La recharge des véhicules électriques modifie le profil de consommation d’un site. Elle se conçoit avec le reste du système énergétique.',
        points: [
          'Déploiement d’infrastructures de recharge (IRVE) pour entreprises et collectivités',
          'Optimisation des stratégies de recharge pour limiter l’impact sur le réseau',
          'Accompagnement au financement et à l’obtention des aides publiques',
        ],
        image: 'ev',
        imageAlt: 'Bornes de recharge pour véhicules électriques sur un parking arboré',
      },
      {
        id: 'reglementaire',
        title: 'Accompagnement réglementaire',
        short: 'Décret tertiaire, décret BACS, financements : sécuriser la conformité.',
        lead:
          'Les obligations se multiplient et évoluent. Elles peuvent aussi devenir un levier pour financer la transformation.',
        points: [
          'Mise en conformité avec les obligations légales et réglementaires',
          'Valorisation de la démarche auprès des partenaires et des institutions publiques',
          'Accès facilité aux aides, subventions et financements publics',
        ],
        image: 'rooftops',
        imageAlt: 'Vue en surplomb d’immeubles haussmanniens et de leurs toitures',
      },
    ],
    closing: {
      title: 'Un besoin qui ne rentre dans aucune case ?',
      text: 'La plupart des projets combinent plusieurs de ces briques. Parlons de votre situation.',
    },
  },

  /* ------------------------------------------------------------------ SECTEURS */
  sectors: {
    hero: {
      eyebrow: 'Secteurs',
      title: 'Des infrastructures différentes, une même exigence de fiabilité.',
      lead:
        'Responsive Utility accompagne les organisations qui exploitent des bâtiments et des réseaux : là où l’énergie conditionne la continuité de l’activité, la maîtrise des coûts et l’adaptation au climat.',
    },
    items: [
      {
        id: 'sante',
        title: 'Santé et infrastructures critiques',
        short: 'Anticiper la chaleur, comprendre la sollicitation des équipements, prioriser l’adaptation.',
        challenge:
          'Hôpitaux, cliniques et EHPAD fonctionnent sans interruption. Lors d’une canicule prolongée, les besoins de froid augmentent au moment même où les groupes froids perdent de la capacité, et blocs opératoires, imagerie, pharmacie et salles informatiques ont chacun des limites de température strictes.',
        help: [
          'Cartographie, service par service, de l’exposition à la chaleur et des heures au-delà des seuils convenus',
          'Vérification de la capacité des groupes froids et de ce que l’alimentation de secours maintient réellement',
          'Chronologie des défaillances en cascade possibles entre froid, électricité, informatique et services de soins',
        ],
        how: 'Un jumeau numérique fondé sur la physique de chaque bâtiment et de ses installations, calibré sur les données de comptage et des mesures ciblées, est soumis à des scénarios de canicule et de coupure, aujourd’hui, en 2030 et en 2050.',
        benefits: ['Savoir quels services protéger en premier', 'Dimensionner le froid et le secours sur des faits', 'Classer les investissements par risque réduit et par coût'],
        image: 'generator',
        imageAlt: 'Deux personnes visitent un groupe électrogène dans un local technique',
        offer: 'pe4aHealthcare',
        link: true,
      },
      {
        id: 'collectivites',
        title: 'Collectivités et territoires',
        short: 'Prioriser les bâtiments publics et planifier l’énergie locale.',
        challenge:
          'Écoles, bibliothèques, mairies et gymnases ont été conçus pour un climat plus frais. Les collectivités doivent choisir quels bâtiments rénover en premier, protéger enfants et agents pendant les fortes chaleurs et planifier la production locale avec des budgets contraints.',
        help: [
          'Classement des bâtiments publics selon leur vulnérabilité thermique et énergétique',
          'Comparaison des réglages rapides avec les options de rénovation',
          'Étude du solaire local, du stockage et de la flexibilité à l’échelle d’un quartier',
        ],
        how: 'Les données existantes (factures, courbes de charge, fiches patrimoniales) sont analysées d’abord ; les bâtiments prioritaires sont ensuite mesurés et modélisés pour comparer les options avec leurs plages d’incertitude.',
        benefits: ['Un ordre de rénovation argumenté', 'Moins de fermetures et d’inconfort pendant les canicules', 'Des plans d’investissement prêts pour les demandes de financement'],
        image: 'nightLights',
        imageAlt: 'Territoires éclairés la nuit, vus depuis l’espace',
        offer: 'flexingrid',
        ces: 'cesCity',
      },
      {
        id: 'industrie',
        title: 'Industrie et entreprises',
        short: 'Sécuriser la capacité, maîtriser les pics, protéger la production.',
        challenge:
          'Électrifier un procédé, ajouter des pompes à chaleur ou des bornes de recharge peut dépasser la puissance de raccordement d’un site. Chaleur de production, pertes du bâtiment, ventilation et froid se mélangent souvent derrière un seul compteur.',
        help: [
          'Séparation de l’énergie des procédés et des pertes du bâtiment et de la ventilation',
          'Vérification de la capacité de raccordement avant un projet d’électrification',
          'Repérage des consommations déplaçables ou réductibles pendant les pics',
        ],
        how: 'Courbes de charge et sous-comptage alimentent des modèles prédictifs de la demande et de la production locale ; un jumeau numérique teste les plannings de fonctionnement avant leur application sur site.',
        benefits: ['Éviter ou reporter une augmentation de puissance coûteuse', 'Réduire les pics sans perturber la production', 'Prioriser les travaux d’isolation, de ventilation et de froid'],
        image: 'industry',
        imageAlt: 'Tuyauteries et structures métalliques d’un site industriel',
        offer: 'flexingrid',
        ces: 'cesIndustry',
      },
      {
        id: 'energie',
        title: 'Énergie et réseaux',
        short: 'Intégrer les renouvelables, mobiliser la flexibilité, optimiser la capacité.',
        challenge:
          'La production locale culmine à midi, la demande le soir. Gestionnaires de réseaux, producteurs d’énergie et communautés énergétiques doivent faire coïncider les deux sans surdimensionner les réseaux.',
        help: [
          'Prévisions heure par heure de la demande et de la production renouvelable locale',
          'Potentiel de flexibilité de la recharge, du chauffage, du stockage et des charges industrielles',
          'Comparaison de la flexibilité avec le coût d’un renforcement de capacité',
        ],
        how: 'Les stratégies sont d’abord éprouvées sur la Banque de l’énergie®, plateforme de recherche qui émule un réseau basse tension, puis dans des jumeaux numériques propres à chaque site.',
        benefits: ['Mieux valoriser l’énergie produite localement', 'Traiter les contraintes de capacité avant de renforcer', 'Des scénarios fondés sur des données mesurées'],
        image: 'pylon',
        imageAlt: 'Pylône haute tension sur un ciel de crépuscule',
        offer: 'flexingrid',
      },
      {
        id: 'immobilier',
        title: 'Immobilier et gestionnaires de bâtiments',
        short: 'Valoriser le patrimoine, répondre aux obligations, réduire les consommations.',
        challenge:
          'Propriétaires et gestionnaires doivent concilier performance énergétique, confort des occupants, obligations réglementaires (décret tertiaire, décret BACS) et valeur future de leurs actifs dans un climat plus chaud.',
        help: [
          'Gestion technique du bâtiment et conformité au décret BACS',
          'Trajectoire du décret tertiaire et suivi des indicateurs',
          'Jumeaux numériques pour comparer les options de rénovation et le confort d’été',
        ],
        how: 'Données de suivi et modèles de bâtiment calibrés sont combinés pour tester des scénarios de rénovation et d’exploitation face au climat actuel et futur.',
        benefits: ['Une conformité suivie dans le temps', 'Des choix de rénovation comparés avant travaux', 'Des actifs préparés à des étés plus chauds'],
        image: 'rooftops',
        imageAlt: 'Immeubles résidentiels vus du ciel',
        offer: null,
      },
    ],
    healthLink: 'Lire le cas d’usage hospitalier',
  },

  /* --------------------------------------------------------------- SANTÉ PAGE */
  health: {
    hero: {
      eyebrow: 'Santé et infrastructures critiques',
      title: 'Résilience thermique et énergétique des établissements de santé.',
      lead:
        'Comprendre les besoins, mesurer la sollicitation des équipements et évaluer les vulnérabilités avant qu’une situation critique ne survienne : l’IA prédictive et les jumeaux numériques au service des décisions hospitalières.',
      imageAlt: 'Bâtiment de santé contemporain photographié en contre-plongée au crépuscule',
    },
    context: {
      eyebrow: 'Le constat',
      title: 'Une infrastructure qui ne s’arrête jamais, face à un climat qui change.',
      p1:
        'Un hôpital associe des espaces aux besoins très différents : hébergement, blocs, imagerie, laboratoires, locaux techniques. Tous dépendent d’installations de production de chaleur, de froid, de traitement d’air et d’alimentation électrique qui doivent fonctionner jour et nuit.',
      p2:
        'Les épisodes de chaleur extrême combinent plusieurs contraintes à la fois : hausse des besoins de refroidissement, équipements poussés vers leurs limites, réseau électrique plus sollicité. Les anticiper suppose de comprendre le bâtiment comme un système.',
    },
    stakes: {
      eyebrow: 'Les enjeux',
      title: 'Sept points de vigilance.',
      items: [
        { t: 'Vagues de chaleur', d: 'Des épisodes plus fréquents et plus intenses, à intégrer dans l’exploitation comme dans la conception.' },
        { t: 'Besoins de refroidissement', d: 'Des besoins qui augmentent avec la température extérieure et l’occupation.' },
        { t: 'Pression sur les équipements', d: 'Groupes froids, centrales de traitement d’air et distribution sollicités au plus près de leurs limites.' },
        { t: 'Disponibilité énergétique', d: 'Un réseau plus tendu lors des pics, des moyens de secours à dimensionner correctement.' },
        { t: 'Continuité des activités', d: 'Des services qui ne peuvent pas être interrompus et doivent être hiérarchisés.' },
        { t: 'Adaptation des infrastructures', d: 'Isolation, protections solaires, production de froid : des choix structurants à long terme.' },
        { t: 'Priorisation des investissements', d: 'Des budgets contraints, qui imposent de cibler les actions les plus utiles en premier.' },
      ],
    },
    twin: {
      eyebrow: 'Jumeau numérique',
      title: 'Visualiser un établissement sous contrainte.',
      lead:
        'Cette maquette pédagogique montre comment un jumeau numérique relie le bâtiment, ses équipements techniques et le réseau. Choisissez un scénario pour voir évoluer, de façon qualitative, les besoins et les points de vigilance.',
      disclaimer:
        'Illustration conceptuelle à visée pédagogique. Elle ne repose sur aucune donnée réelle et ne constitue pas un outil de simulation.',
      scenariosLabel: 'Choisir un scénario',
      scenarios: {
        normal: {
          label: 'Conditions normales',
          summary: 'Le système fonctionne dans sa zone nominale. Les données servent à optimiser les réglages et à préparer la maintenance.',
        },
        heat: {
          label: 'Chaleur extrême',
          summary: 'Les apports solaires et la température extérieure font grimper les besoins de froid. Les groupes froids et le traitement d’air sont fortement sollicités : le jumeau aide à anticiper les heures critiques.',
        },
        grid: {
          label: 'Perturbation réseau',
          summary: 'L’alimentation du réseau devient incertaine. Le jumeau aide à identifier les usages prioritaires et le rôle des moyens de secours et du stockage.',
        },
      },
      indicatorsLabel: 'Indicateurs qualitatifs',
      indicators: {
        cooling: 'Besoin de refroidissement',
        equipment: 'Sollicitation des équipements',
        grid: 'Dépendance au réseau',
        margin: 'Marge d’anticipation',
      },
      levels: ['Faible', 'Modérée', 'Élevée', 'Critique'],
      hotspotsLabel: 'Éléments modélisés',
      hotspots: {
        envelope: { t: 'Enveloppe du bâtiment', d: 'Façades, vitrages et toiture déterminent les apports solaires et la vitesse à laquelle le bâtiment se réchauffe.' },
        chillers: { t: 'Production de froid', d: 'Les groupes froids en toiture fournissent l’eau glacée. Leur rendement se dégrade quand la température extérieure monte.' },
        ahu: { t: 'Traitement d’air', d: 'Les centrales de traitement d’air assurent renouvellement, filtration et climatisation des zones sensibles.' },
        care: { t: 'Zones de soins', d: 'Blocs, réanimation et hébergement ont des exigences de température différentes, à hiérarchiser.' },
        pv: { t: 'Production solaire', d: 'Les panneaux photovoltaïques réduisent les appels au réseau aux heures ensoleillées, souvent les plus chaudes.' },
        storage: { t: 'Stockage et secours', d: 'Batteries et groupes électrogènes prennent le relais des usages prioritaires en cas de défaillance du réseau.' },
        grid: { t: 'Raccordement réseau', d: 'Le poste de livraison relie l’établissement au réseau public, dont la disponibilité varie lors des pics.' },
      },
    },
    approach: {
      eyebrow: 'Méthode',
      title: 'Comprendre, modéliser, anticiper, décider.',
      steps: [
        { k: 'Comprendre', d: 'Inventaire des usages, des équipements et des données disponibles. Analyse des consommations et de leur sensibilité à la météo.' },
        { k: 'Modéliser', d: 'Construction d’un jumeau numérique thermique et énergétique du site, calé sur ses données réelles.' },
        { k: 'Anticiper', d: 'Simulation de scénarios de chaleur et de tension réseau. Identification des équipements et des zones les plus exposés.' },
        { k: 'Décider', d: 'Hiérarchisation des actions d’exploitation et des investissements d’adaptation, argumentée et partageable avec la direction.' },
      ],
    },
    commitment: {
      title: 'Ce que nos outils font, et ce qu’ils ne prétendent pas faire.',
      text:
        'Nos analyses éclairent les décisions des équipes techniques et de direction. Elles ne garantissent pas à elles seules la continuité des soins et ne se substituent ni aux plans de continuité existants, ni aux obligations réglementaires des établissements.',
    },
    cta: {
      title: 'Évaluer la résilience de votre établissement.',
      text: 'Directions techniques, directions générales, groupements hospitaliers : échangeons sur votre contexte.',
      button: 'Prendre contact',
    },
  },

  /* ---------------------------------------------------------------- RECHERCHE */
  research: {
    hero: {
      eyebrow: 'Recherche & Innovation',
      title: 'La recherche appliquée comme moteur.',
      lead:
        'Responsive Utility construit ses technologies avec des laboratoires universitaires et des partenaires industriels. Chaque projet vise des résultats concrets, transférables aux exploitants d’infrastructures.',
    },
    principles: [
      { t: 'Pluridisciplinarité', d: 'Énergie, intelligence artificielle, cybersécurité, sciences sociales et droit : les enjeux énergétiques se traitent comme des systèmes.' },
      { t: 'Ancrage territorial', d: 'Les Hauts-de-France comme territoire démonstrateur, avec l’ambition de solutions réplicables ailleurs.' },
      { t: 'Transparence', d: 'Les projets sont présentés à leur stade réel de maturité : recherche, développement ou déploiement.' },
    ],
    projects: {
      pe4a: {
        name: 'PE4A',
        full: 'Positive Energy For All',
        status: 'Recherche appliquée public-privé',
        text:
          'Projet associant Responsive Utility et l’Université de Picardie Jules Verne, lancé officiellement le 13 octobre 2025. Il réunit quatre unités de recherche autour de l’autonomie et de la résilience énergétique des territoires. Avec PE4A Santé, le laboratoire travaille avec le CHU Amiens-Picardie sur la résilience thermique et énergétique des hôpitaux.',
        cta: 'Découvrir PE4A',
      },
      flexingrid: {
        name: 'FlexinGrid®',
        full: 'Flexibilité énergétique et capacité des réseaux',
        status: 'Programme de R&D financé par l’UE',
        text:
          'Mené par Responsive Utility avec Gazelec et l’Université de Picardie Jules Verne, avec le soutien du FEDER, FlexinGrid® étudie comment les sites et les réseaux locaux peuvent adapter la demande à la production renouvelable et à la capacité disponible : prévision, réduction des pics et déplacement des consommations, testés dans des jumeaux numériques avant tout déploiement. Le programme fonde le stress test de flexibilité énergétique et de capacité FlexinGrid®.',
        cta: 'Découvrir FlexinGrid®',
        ces: 'Présenté au CES 2027.',
        imageAlt: 'Pylônes de lignes à haute tension se découpant sur un ciel de crépuscule',
      },
      powerlost: {
        name: 'PowerLost',
        full: 'Détection et analyse des pertes énergétiques',
        status: 'Projet de R&D',
        text:
          'PowerLost vise à identifier les pertes d’énergie sur les réseaux électriques. Le projet combine modélisation avancée, capteurs intelligents et intelligence artificielle pour détecter les anomalies et orienter les actions correctives. Il est mené avec des partenaires industriel et académique.',
        imageAlt: 'Équipements d’un poste électrique haute tension : isolateurs, sectionneurs et structures métalliques',
      },
      bank: {
        name: 'Banque de l’énergie®',
        full: 'Plateforme de données énergétiques et d’émulation réseau',
        status: 'Plateforme de recherche',
        text:
          'Un cockpit pour unifier les données énergétiques d’un réseau connecté, intégrer renouvelables et stockage, valoriser la flexibilité et anticiper les pics grâce à la modélisation. Plateforme de recherche, elle émule un réseau électrique basse tension pour tester des stratégies de gestion énergétique avant leur déploiement sur site. Elle s’inscrit dans la continuité du démonstrateur smart grid VERTPOM, et GridFlow, qui coordonne production, consommation et stockage, est construite sur elle.',
        cta: 'Découvrir la Banque de l’énergie®',
      },
    },
    mapTitle: 'Qui fait quoi',
    mapLead: 'Programmes de recherche, plateformes, offres et démonstrations ne sont pas la même chose. Voici le rôle et le stade réel de chacun.',
    mapHead: ['Nom', 'Nature', 'Stade', 'Usage'],
    map: [
      { n: 'PE4A', k: 'pe4a', w: 'Laboratoire commun de recherche public-privé avec l’Université de Picardie Jules Verne', s: 'Recherche appliquée, lancée le 13 octobre 2025', u: 'Résilience énergétique régionale ; PE4A Santé pour les hôpitaux' },
      { n: 'PE4A® Healthcare', k: 'pe4aHealthcare', w: 'Offre de service : stress test énergétique et thermique des établissements de santé', s: 'Offre présentée au CES 2027, fondée sur les méthodes de PE4A', u: 'Hôpitaux, cliniques, EHPAD' },
      { n: 'FlexinGrid®', k: 'flexingrid', w: 'Programme de R&D et stress test de flexibilité énergétique et de capacité', s: 'Programme de R&D cofinancé par le FEDER ; offre présentée au CES 2027', u: 'Industriels, collectivités, producteurs, gestionnaires de réseaux' },
      { n: 'Banque de l’énergie®', k: 'energyBank', w: 'Plateforme de recherche qui émule un réseau basse tension', s: 'Plateforme de recherche, dans la continuité du démonstrateur VERTPOM', u: 'Tester des stratégies de gestion de l’énergie avant déploiement' },
      { n: 'GridFlow', k: null, w: 'Orchestration de la production, de la demande et du stockage, construite sur la Banque de l’énergie®', s: 'En développement', u: 'Coordonner les moyens flexibles d’un réseau local' },
      { n: 'PowerLost', k: null, w: 'Projet de R&D sur les pertes énergétiques des réseaux électriques', s: 'Projet de R&D', u: 'Détecter et analyser les pertes réseau' },
      { n: 'Heat Check', k: 'ces', w: 'Démonstration interactive d’une canicule de cinq jours sur quatre types de bâtiments', s: 'Démonstration illustrative, pas une simulation d’un bâtiment réel', u: 'Expliquer la démarche, au CES et en rendez-vous' },
    ],
    faqTitle: 'Questions et définitions',
    faq: [
      { q: 'Qu’est-ce que l’intelligence énergétique ?', a: 'L’exploitation des données énergétiques et des bâtiments, de modèles physiques et d’IA prédictive pour comprendre le comportement d’une infrastructure et anticiper les risques, au lieu de seulement constater les consommations passées.' },
      { q: 'Qu’est-ce qu’un jumeau numérique fondé sur la physique ?', a: 'Un modèle du bâtiment et de ses installations dont les paramètres ont un sens physique (déperditions, inertie, apports solaires, puissance frigorifique). Il montre ainsi où se situe la faiblesse, pas seulement combien d’énergie est consommée.' },
      { q: 'Qu’apporte la calibration bayésienne ?', a: 'Elle ajuste le modèle sur les mesures de terrain en conservant l’incertitude. Les résultats, heures de surchauffe ou économies, sont donnés sous forme de plages, et les paramètres que les données ne permettent pas d’établir sont signalés plutôt que masqués.' },
      { q: 'Qu’est-ce qu’un stress test énergétique ou thermique ?', a: 'Soumettre un modèle calibré à des scénarios exigeants, comme une canicule de cinq jours en 2050 ou une coupure du réseau, pour voir ce qui lâche en premier, à quel moment, et quelles mesures réduisent le plus le risque.' },
      { q: 'Qu’est-ce que la flexibilité de la demande ?', a: 'Déplacer ou réduire certaines consommations (recharge de véhicules, eau chaude, pompes à chaleur, stockage, certains procédés) pour suivre la production locale ou rester dans la capacité du réseau, sans enfreindre les contraintes d’exploitation.' },
      { q: 'Quelle différence avec un tableau de bord ou un audit énergétique ?', a: 'Un tableau de bord montre ce qui a été consommé ; un audit classique décrit l’état actuel. Responsive Utility modélise la réponse de l’infrastructure à des conditions futures et compare les options d’investissement avant de les engager.' },
    ],
    partnersTitle: 'Environnement scientifique',
    partnersText:
      'Les projets de Responsive Utility mobilisent notamment l’Université de Picardie Jules Verne et ses laboratoires LTI, MIS, CURAPP-ESS et CRP-CPO, dans le cadre du projet PE4A. PE4A Santé associe le CHU Amiens-Picardie, et le programme FlexinGrid® associe Gazelec. La recherche bénéficie du soutien de la Région Hauts-de-France et d’un cofinancement de l’Union européenne (FEDER).',
  },

  pe4a: {
    hero: {
      eyebrow: 'Recherche & Innovation · PE4A',
      title: 'PE4A, Positive Energy For All.',
      lead:
        'Un projet de recherche appliquée public-privé, créé par l’Université de Picardie Jules Verne et Responsive Utility, dédié à l’autonomie énergétique des territoires.',
    },
    facts: [
      { k: 'Lancement officiel', v: '13 octobre 2025, Logis du Roy, Amiens' },
      { k: 'Partenaires', v: 'Université de Picardie Jules Verne et Responsive Utility' },
      { k: 'Porteur scientifique', v: 'Pr Humberto Henao, Laboratoire des Technologies Innovantes (LTI)' },
      { k: 'Soutiens', v: 'Région Hauts-de-France (appel à projets EMILE) et cofinancement FEDER' },
    ],
    objective: {
      title: 'Faire des Hauts-de-France un territoire démonstrateur de résilience énergétique.',
      text:
        'PE4A développe des solutions concrètes, réplicables et rapidement transférables dans le tissu socio-économique. Le projet s’inscrit dans la stratégie régionale de spécialisation intelligente (S3).',
    },
    units: {
      title: 'Quatre unités de recherche, une approche systémique.',
      lead:
        'L’alliance associe des compétences en intelligence artificielle, cybersécurité, sociologie, droit et modélisation.',
      items: [
        { k: 'LTI', t: 'Laboratoire des Technologies Innovantes', d: 'Porteur scientifique du projet.' },
        { k: 'MIS', t: 'Modélisation, Information et Systèmes', d: 'Modélisation et systèmes d’information.' },
        { k: 'CURAPP-ESS', t: 'Centre Universitaire de Recherches sur l’Action Publique et le Politique', d: 'Action publique et dimensions sociales.' },
        { k: 'CRP-CPO', t: 'Centre de Recherche en Psychologie : Cognition, Psychisme et Organisation', d: 'Comportements, cognition et organisations.' },
      ],
    },
    why: {
      title: 'Pourquoi un partenariat public-privé ?',
      text:
        'Associer une entreprise et une université permet de confronter les travaux de recherche aux contraintes réelles du terrain, et de transformer plus rapidement les résultats en solutions utilisables par les acteurs du territoire.',
    },
    source: 'Source : Université de Picardie Jules Verne, annonce du lancement du projet PE4A.',
    imageAlt: 'Chercheurs dans un laboratoire d’électronique équipé d’oscilloscopes',
  },

  energyBank: {
    hero: {
      eyebrow: 'Recherche & Innovation · Plateforme',
      title: 'Banque de l’énergie®.',
      lead:
        'Une plateforme pour centraliser et exploiter les données énergétiques d’un réseau connecté, au service de territoires plus sobres et plus résilients.',
    },
    what: {
      title: 'Un cockpit opérationnel pour l’énergie d’un territoire.',
      text:
        'La Banque de l’énergie® unifie les données, intègre énergies renouvelables et stockage, valorise la flexibilité et s’appuie sur la modélisation et la prédiction pour anticiper les pics, lisser les charges et maximiser l’autoconsommation.',
      functions: [
        { t: 'Unifier', d: 'Rassembler les données de consommation et de production dans un même référentiel.' },
        { t: 'Intégrer', d: 'Prendre en compte la production renouvelable et les capacités de stockage.' },
        { t: 'Valoriser', d: 'Identifier et mobiliser la flexibilité des usages.' },
        { t: 'Anticiper', d: 'Modéliser et prédire pour préparer les pics et lisser les charges.' },
      ],
    },
    origin: {
      title: 'Dans la continuité de VERTPOM.',
      text:
        'VERTPOM est un démonstrateur smart grid porté par le gestionnaire de réseaux Gazélec de Péronne, lancé en septembre 2018 et référencé par la Commission de régulation de l’énergie. Son objectif : accompagner le territoire dans son ambition de devenir un territoire à énergie positive, grâce à un outil appelé Banque de l’Énergie, fondé sur les données de consommation d’électricité, de gaz et d’eau.',
      points: [
        'Déploiement de compteurs communicants multi-fluides (électricité, gaz, eau)',
        'Architecture de systèmes d’information pour remonter et stocker les données de façon sécurisée',
        'Algorithmes pour mieux piloter le réseau',
        'Services aux usagers, du suivi de consommation au pilotage de bâtiments communaux et de l’éclairage public',
      ],
      source: 'Source : CRE, fiche démonstrateur smart grid VERTPOM.',
    },
    status: {
      title: 'Où en est la plateforme ?',
      text:
        'La Banque de l’énergie® est en cours de développement. Les visuels de cette page sont des schémas conceptuels : ils ne représentent pas l’interface de la plateforme.',
    },
    diagramLabel:
      'Schéma conceptuel : compteurs, production renouvelable, stockage et bâtiments alimentent la plateforme, qui restitue des actions d’anticipation, de lissage et d’autoconsommation.',
    diagram: {
      inputs: ['Compteurs multi-fluides', 'Production solaire', 'Stockage', 'Bâtiments'],
      core: 'Banque de l’énergie®',
      outputs: ['Anticiper les pics', 'Lisser les charges', 'Maximiser l’autoconsommation'],
    },
  },

  /* ------------------------------------------------------------------ À PROPOS */
  about: {
    hero: {
      eyebrow: 'Entreprise',
      title: 'Une entreprise française deeptech au service des infrastructures.',
      lead:
        'Responsive Utility développe des solutions d’intelligence énergétique pour mieux comprendre, anticiper et optimiser les consommations, tout en renforçant la résilience des bâtiments et des réseaux.',
      imageAlt: 'L’Europe, l’Afrique et le Moyen-Orient la nuit vus depuis l’espace, villes éclairées',
    },
    mission: {
      eyebrow: 'Mission',
      title: 'Rendre l’énergie lisible pour mieux la piloter.',
      p1:
        'Responsive Utility accompagne depuis plusieurs années les entreprises et les collectivités dans l’optimisation énergétique, la supervision des consommations et la conformité réglementaire.',
      p2:
        'Son approche, à la fois scientifique et pragmatique, s’appuie sur l’analyse des données, les modèles prédictifs et l’intelligence artificielle, développés en collaboration avec des laboratoires universitaires spécialisés dans les réseaux énergétiques. Elle s’étend aujourd’hui aux jumeaux numériques et à la résilience des infrastructures critiques face au changement climatique.',
    },
    values: [
      { t: 'Rigueur scientifique', d: 'Des modèles fondés sur la physique des bâtiments et la recherche académique.' },
      { t: 'Pragmatisme', d: 'Des outils pensés pour les équipes d’exploitation et leurs contraintes quotidiennes.' },
      { t: 'Honnêteté', d: 'Des résultats présentés pour ce qu’ils sont, sans promesse de performance non démontrée.' },
    ],
    founder: {
      eyebrow: 'Fondatrice',
      name: 'Flavie Lorre',
      role: 'Fondatrice et dirigeante de Responsive Utility',
      p1:
        'Engagée dans la transition énergétique des Hauts-de-France, Flavie Lorre a fondé Responsive Utility, un projet qui rassemble PME, établissements de santé, collectivités publiques et équipes académiques pour accélérer la sobriété, la résilience et l’inclusion énergétique.',
      p2:
        'Depuis Amiens, elle développe la Banque de l’énergie® et engage Responsive Utility aux côtés de l’Université de Picardie Jules Verne dans le projet de recherche appliquée PE4A.',
      p3:
        'Avant de créer l’entreprise, elle a passé une vingtaine d’années chez Sanofi dans des fonctions financières, notamment en contrôle de gestion et en audit interne. Elle est administratrice indépendante de LNA Santé, un groupe de santé français, depuis 2017, et a présidé le conseil d’administration d’Audencia Alumni de 2018 à 2025. Diplômée d’Audencia, elle a également étudié à l’École polytechnique.',
      award: {
        title: 'Mariannes du Climat',
        text: 'Lauréate dans la catégorie Recherche appliquée et ingénierie, distinction décernée par SHE Changes Climate France.',
      },
      linkedin: 'Profil LinkedIn',
    },
    milestones: {
      title: 'Repères',
      items: [
        { d: 'Sept. 2018', t: 'Lancement du démonstrateur smart grid VERTPOM, dont la Banque de l’énergie® prolonge l’ambition.' },
        { d: 'Déc. 2021', t: 'Création de Responsive Utility, société par actions simplifiée, à Paris.' },
        { d: 'Sept. 2022', t: 'Ouverture de l’établissement d’Amiens, au plus près des partenaires académiques des Hauts-de-France.' },
        { d: '6 oct. 2025', t: 'Flavie Lorre lauréate des Mariannes du Climat, catégorie Recherche appliquée et ingénierie.' },
        { d: '13 oct. 2025', t: 'Lancement officiel du projet de recherche commun PE4A avec l’Université de Picardie Jules Verne.' },
        { d: 'Juin 2026', t: 'À VivaTech, à Paris, avec la délégation WEConnect International.' },
        { d: 'Janv. 2027', t: 'Exposant au CES de Las Vegas, Eureka Park, Pavillon France (îlot 60400).' },
      ],
    },
    expertise: {
      eyebrow: 'Équipe et expertises',
      title: 'Des ingénieurs et des chercheurs autour d’une même question : que devient une infrastructure sous contrainte ?',
      lead: 'Les ingénieurs de Responsive Utility travaillent avec des chercheurs de quatre unités de l’Université de Picardie Jules Verne au sein du LabCom PE4A. Ensemble, ils couvrent les disciplines qu’exige un stress test d’infrastructure.',
      items: [
        { t: 'Énergie et réseaux électriques', d: 'Réseaux basse tension, flexibilité, stockage, infrastructures de recharge et plateforme de recherche Banque de l’énergie®.' },
        { t: 'Physique du bâtiment', d: 'Zonage thermique, enveloppe, ventilation et systèmes de froid, modélisés avec des paramètres ayant un sens physique.' },
        { t: 'Science des données et IA prédictive', d: 'Prévision des consommations et de la météo, calibration bayésienne et quantification des incertitudes.' },
        { t: 'Instrumentation de terrain', d: 'Kits de capteurs sans fil temporaires (température, humidité, CO₂) reliés à leur propre routeur 4G, sans accès au réseau informatique du client.' },
        { t: 'Sciences sociales', d: 'Occupation, pratiques et contraintes d’exploitation, avec les unités de recherche CURAPP-ESS et CRP-CPO.' },
      ],
      units: 'Unités de recherche mobilisées dans PE4A : LTI (technologies innovantes), MIS (modélisation, information et systèmes), CURAPP-ESS et CRP-CPO.',
    },
  },

  /* --------------------------------------------------------------- ACTUALITÉS */
  news: {
    hero: {
      eyebrow: 'Actualités',
      title: 'Actualités et tribunes.',
      lead: 'Les étapes marquantes de Responsive Utility et les prises de parole de sa fondatrice.',
    },
    itemsTitle: 'Actualités',
    postsTitle: 'Tribunes de Flavie Lorre',
    postsLead: 'Analyses publiées sur LinkedIn, sur les politiques énergétiques et l’adaptation au changement climatique.',
    items: [
      {
        id: 'ces-2027',
        date: '2027-01-06',
        published: '2026-12-23',
        publishedLabel: 'Annonce publiée le 23 décembre 2026',
        dateLabel: '6–9 janvier 2027',
        tag: 'Événement',
        title: 'Responsive Utility exposera au CES 2027 à Las Vegas',
        text: 'Sur le Pavillon France d’Eureka Park, Responsive Utility présente PE4A® Healthcare, son stress test énergétique et thermique des hôpitaux, FlexinGrid® et la démonstration Heat Check.',
        body: 'L’entreprise figure dans la liste officielle des exposants du CES 2027, sur l’îlot 60400 du Pavillon France organisé par Business France à Eureka Park (Venetian Expo, Hall G). Les visiteurs pourront y découvrir comment l’IA prédictive et des jumeaux numériques fondés sur la physique révèlent les services hospitaliers qui surchaufferaient en premier lors d’une canicule prolongée, et comment un site peut adapter sa demande d’électricité à la production locale.',
        image: 'demo',
        imageAlt: 'Une personne présente la démonstration Heat Check sur grand écran devant un public assis',
        imageCaption: 'Présentation de Heat Check avant le salon, et non au CES. Photo : Responsive Utility.',
        sources: [{ label: 'Annonce de Responsive Utility sur LinkedIn, 23 décembre 2026', href: 'https://www.linkedin.com/posts/responsive-utility_ces2027-energyresilience-deeptech-activity-7541490936263106560-51o_' }, { label: 'Liste officielle des exposants du CES 2027', href: 'https://exhibitors.ces.tech/8_0/exhibitor/exhibitor-list.cfm' }],
        link: 'ces',
        linkLabel: 'Découvrir nos pages CES 2027',
      },
      {
        id: 'vivatech-2026',
        date: '2026-06-17',
        published: '2026-06-17',
        dateLabel: '17–20 juin 2026',
        tag: 'Événement',
        title: 'À VivaTech 2026 avec la délégation WEConnect International',
        text: 'Responsive Utility a rejoint à VivaTech, à Paris, la délégation d’entreprises dirigées par des femmes accompagnée par WEConnect International en Europe.',
        body: 'L’entreprise y a présenté ses travaux d’IA prédictive appliquée à la gestion de l’énergie, à la flexibilité de la demande et à la décarbonation, et rencontré des partenaires industriels et des organisations intéressées par des sites pilotes.',
        image: null,
        imageAlt: '',
        sources: [{ label: 'Responsive Utility sur LinkedIn, 17 juin 2026', href: 'https://www.linkedin.com/posts/responsive-utility_happy-to-join-the-weconnect-international-activity-7473035945274118145-kTx5' }],
        link: 'flexingrid',
        linkLabel: 'Découvrir FlexinGrid®',
      },
      {
        id: 'pe4a-launch',
        date: '2025-10-13',
        published: '2025-10-13',
        dateLabel: '13 octobre 2025',
        tag: 'Recherche',
        title: 'Lancement officiel du projet de recherche PE4A',
        text: 'L’Université de Picardie Jules Verne et Responsive Utility ont lancé PE4A, Positive Energy For All, au Logis du Roy à Amiens.',
        body: 'PE4A est un projet de recherche appliquée public-privé consacré à l’autonomie énergétique des territoires. Il réunit quatre unités de recherche de l’UPJV (LTI, MIS, CURAPP-ESS et CRP-CPO) et Responsive Utility au sein d’un laboratoire commun, sous la direction scientifique du professeur Humberto Henao. Il est soutenu par la Région Hauts-de-France et cofinancé par le Fonds européen de développement régional (FEDER).',
        image: 'teamLab',
        imageAlt: 'Une équipe de recherche en laboratoire, à côté d’armoires d’électronique de puissance',
        imageCaption: 'L’équipe de recherche au laboratoire (illustration, photo non prise lors du lancement). Photo : Responsive Utility.',
        sources: [{ label: 'Université de Picardie Jules Verne', href: 'https://www.u-picardie.fr/agenda/lancement-projet-pe4a-positive-energy-all' }],
        link: 'pe4a',
        linkLabel: 'Découvrir PE4A',
      },
      {
        id: 'mariannes-2025',
        date: '2025-10-06',
        published: '2025-10-06',
        dateLabel: '6 octobre 2025',
        tag: 'Distinction',
        title: 'Flavie Lorre lauréate des Mariannes du Climat',
        text: 'SHE Changes Climate France a distingué Flavie Lorre dans la catégorie Recherche appliquée et ingénierie de la première édition des Mariannes du Climat.',
        body: 'Soutenue par le ministère de la Transition écologique et l’ADEME, la distinction récompense des femmes qui portent des solutions face au changement climatique. Le jury a retenu la Banque de l’énergie®, plateforme développée par Responsive Utility à Amiens pour réunir les données énergétiques d’un réseau connecté.',
        image: null,
        imageAlt: '',
        sources: [{ label: 'Ministère de la Transition écologique', href: 'https://www.ecologie.gouv.fr/actualites/mariannes-du-climat-2025' }, { label: 'SHE Changes Climate France', href: 'https://www.shechangesclimate-france.org/actualite/mariannes-du-climat-les-laureates-de-la-categorie-recherche-appliquee-et-ingenierie' }],
        link: 'about',
        linkLabel: 'Découvrir l’entreprise',
      },
    ],
    posts: [
      {
        date: '2025-05-09',
        dateLabel: 'Mai 2025',
        title: 'Transition énergétique : ce ne sont pas toujours les moyens qui manquent',
        text: 'Vision, données et pilotage : à partir du rapport du Secrétariat général à la planification écologique de mars 2025.',
        href: 'https://www.linkedin.com/posts/flavielorre_%F0%9D%90%93%F0%9D%90%AB%F0%9D%90%9A%F0%9D%90%A7%F0%9D%90%AC%F0%9D%90%A2%F0%9D%90%AD%F0%9D%90%A2%F0%9D%90%A8%F0%9D%90%A7-%F0%9D%90%9E%F0%9D%90%A7%F0%9D%90%9E%F0%9D%90%AB%F0%9D%90%A0%F0%9D%90%9E%F0%9D%90%AD%F0%9D%90%A2%F0%9D%90%AA-activity-7326482310546055168-mlfG',
      },
      {
        date: '2025-03-19',
        dateLabel: 'Mars 2025',
        title: '+4 °C en 2100 : s’adapter',
        text: 'Ce que la trajectoire retenue par le PNACC-3 implique pour les bâtiments et les infrastructures.',
        href: 'https://www.linkedin.com/posts/flavielorre_%F0%9D%9F%92%F0%9D%90%82-%F0%9D%90%9E%F0%9D%90%A7-%F0%9D%9F%90%F0%9D%9F%8F%F0%9D%9F%8E%F0%9D%9F%8E-%F0%9D%90%8E%F0%9D%90%A7-%F0%9D%90%AC%F0%9D%90%9A%F0%9D%90%9D%F0%9D%90%9A%F0%9D%90%A9%F0%9D%90%AD%F0%9D%90%9E-activity-7308019514904854528-fHlz',
      },
      {
        date: '2025-03-17',
        dateLabel: 'Mars 2025',
        title: 'Produire en France sans subir les contraintes ni exploser ses coûts',
        text: 'La flexibilité énergétique permet d’adapter la consommation à la production renouvelable.',
        href: 'https://www.linkedin.com/posts/flavielorre_globalindustrie-industrie-transition-activity-7307443998321766400-8ZJa',
      },
    ],
  },


  /* ------------------------------------------------------------------ CONTACT */
  contact: {
    hero: {
      eyebrow: 'Contact',
      title: 'Parlons de votre projet.',
      lead:
        'Décrivez-nous votre contexte. Nous revenons vers vous pour un premier échange, sans engagement.',
    },
    direct: {
      title: 'Contact direct',
      email: 'Email',
      linkedin: 'LinkedIn',
      linkedinText: 'Suivre Responsive Utility',
    },
    formTitle: 'Formulaire de contact',
    privacyNote:
      'Vos informations servent uniquement à traiter votre demande. Elles ne sont ni vendues ni utilisées à des fins publicitaires.',
  },

  /* ------------------------------------------------------------------- LÉGAL */
  legal: {
    title: 'Mentions légales',
    sections: [
      {
        h: 'Éditeur du site',
        p: [
          'Responsive Utility, société par actions simplifiée.',
          'SIREN : 908 027 345.',
          'Immatriculée le 7 décembre 2021. Activité principale : ingénierie, études techniques (NAF 71.12B).',
          'Siège social à Paris (20e) ; établissements à Amiens et à Saint-Ouen-sur-Seine. Adresses complètes et informations d’immatriculation sur l’Annuaire des entreprises de l’État.',
          'Présidente : Responsive Utility Group, représentée par sa gérante, Flavie Lorre.',
          'Directrice de la publication : Flavie Lorre.',
        ],
        link: { label: 'Fiche Responsive Utility sur l’Annuaire des entreprises', href: 'https://annuaire-entreprises.data.gouv.fr/entreprise/908027345' },
      },
      {
        h: 'Hébergement',
        p: ['Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis.', 'vercel.com'],
      },
      {
        h: 'Propriété intellectuelle',
        p: [
          'Les textes, la charte graphique, les schémas et les illustrations originales de ce site sont la propriété de Responsive Utility. Toute reproduction sans autorisation est interdite.',
          'Banque de l’énergie®, PE4A® et FlexinGrid® sont des dénominations utilisées par Responsive Utility. Les noms et marques de tiers cités appartiennent à leurs propriétaires respectifs. Leur mention ne vaut pas partenariat, sauf indication contraire.',
        ],
      },
      {
        h: 'Données personnelles',
        p: ['Le traitement des données transmises via le formulaire de contact est décrit dans la politique de confidentialité.'],
      },
    ],
    creditsTitle: 'Crédits photographiques',
    creditsText:
      'Photographies issues de la banque d’images Pexels (licence Pexels, usage commercial autorisé) et de la NASA (images du domaine public, utilisées sans approbation de la NASA). Les schémas et visualisations sont des créations originales. Le détail des sources figure dans le fichier ASSETS.md du dépôt du site.',
  },

  privacy: {
    title: 'Politique de confidentialité',
    updated: 'Dernière mise à jour : décembre 2026',
    sections: [
      {
        h: 'Responsable du traitement',
        p: ['Responsive Utility SAS (SIREN 908 027 345). Contact : flavielorre@responsiveutility.com.'],
      },
      {
        h: 'Données collectées',
        p: [
          'Via le formulaire de contact : prénom et nom, organisation, email professionnel, secteur, sujet et contenu du message.',
          'Aucune donnée n’est collectée à votre insu. Ce site n’utilise ni cookie publicitaire, ni outil de mesure d’audience, ni traceur tiers. Les polices de caractères sont hébergées sur le site lui-même.',
        ],
      },
      {
        h: 'Finalité et base légale',
        p: [
          'Répondre à votre demande et assurer le suivi de la relation qui en découle. Le traitement repose sur votre consentement, exprimé lors de l’envoi du formulaire, et sur l’intérêt légitime de Responsive Utility à répondre aux sollicitations qu’elle reçoit.',
        ],
      },
      {
        h: 'Durée de conservation',
        p: ['Les données sont conservées pendant trois ans à compter du dernier échange, puis supprimées.'],
      },
      {
        h: 'Destinataires',
        p: [
          'Les données sont destinées à Responsive Utility. Lorsque le formulaire est relié à un service d’envoi d’emails, ce prestataire agit en qualité de sous-traitant, uniquement pour acheminer le message.',
        ],
      },
      {
        h: 'Vos droits',
        p: [
          'Vous disposez d’un droit d’accès, de rectification, d’effacement, de limitation, d’opposition et de portabilité de vos données. Pour l’exercer, écrivez à flavielorre@responsiveutility.com.',
          'Vous pouvez également introduire une réclamation auprès de la CNIL (cnil.fr).',
        ],
      },
    ],
  },
};

export type Content = typeof fr;
