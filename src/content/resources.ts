/**
 * Expert resources (Actualités & Ressources). Original, sourced explainers written by Responsive Utility as an
 * organisation (no personal byline without consent). Every figure is taken from the source listed with it.
 */
import type { Lang, RouteKey } from '../i18n/routes';

export type ResKey = 'resTwin' | 'resHospital' | 'resFlex' | 'resRegulation';
export interface Resource {
  key: ResKey;
  date: string;
  category: Record<Lang, string>;
  title: Record<Lang, string>;
  summary: Record<Lang, string>;
  sections: { h: Record<Lang, string>; p: Record<Lang, string[]> }[];
  sources: { label: string; href: string }[];
  related: { key: RouteKey; label: Record<Lang, string> }[];
}

const PNACC = { label: 'Ministère de la Transition écologique, 3e Plan national d’adaptation au changement climatique (PNACC-3) et TRACC', href: 'https://www.ecologie.gouv.fr/dossiers/france-sadapte/3e-plan-national-dadaptation-changement-climatique' };
const ECOSTRESS = { label: 'NASA/JPL, ECOSTRESS, carte de température de surface de Paris (PIA26190)', href: 'https://photojournal.jpl.nasa.gov/catalog/PIA26190' };
const WAVE = { label: 'European Commission, Renovation Wave', href: 'https://energy.ec.europa.eu/topics/energy-efficiency/energy-performance-buildings/renovation-wave_en' };
const EET = { label: 'Ministère de la Transition écologique, dispositif Éco Énergie Tertiaire', href: 'https://www.ecologie.gouv.fr/politiques-publiques/eco-energie-tertiaire-eet' };
const BACS = { label: 'Ministère, guide d’application du décret BACS (janvier 2026)', href: 'https://rt-re-batiment.developpement-durable.gouv.fr/IMG/pdf/guide_bacs_janvier_2026.pdf' };
const BACS_2030 = { label: 'Banque des Territoires, report du calendrier BACS à 2030', href: 'https://www.banquedesterritoires.fr/batiments-tertiaires-le-calendrier-de-mise-en-oeuvre-des-systemes-dautomatisation-et-de-controle' };
const VERTPOM = { label: 'Commission de régulation de l’énergie, fiche démonstrateur VERTPOM', href: 'https://www.cre.fr/documents/fiches-demonstrateurs-smartgrids/vertpom.html' };

export const RESOURCES: Resource[] = [
  {
    key: 'resTwin',
    date: '2026-12-26',
    category: { fr: 'Comprendre', en: 'Explainer' },
    title: { fr: 'Qu’est-ce qu’un jumeau numérique énergétique ?', en: 'What is an energy digital twin?' },
    summary: {
      fr: 'Un modèle d’un bâtiment ou d’un site, fondé sur la physique et calé sur ses mesures, qui permet de tester des scénarios avant d’agir.',
      en: 'A physics-based model of a building or site, calibrated on its measurements, used to test scenarios before acting.',
    },
    sections: [
      {
        h: { fr: 'Une définition opérationnelle', en: 'A working definition' },
        p: {
          fr: [
            'Un jumeau numérique énergétique est une représentation calculable d’un bâtiment, d’un ensemble de bâtiments ou d’un réseau local : enveloppe, usages, équipements de chauffage, de froid et de ventilation, production et stockage. Il n’est pas une maquette 3D ni un tableau de bord : c’est un modèle qui répond à la question « que se passerait-il si… ».',
            'Sa valeur tient à deux propriétés. Il est fondé sur la physique, ce qui le rend explicable et capable d’extrapoler à des conditions jamais observées, comme une canicule plus longue. Il est calé sur les mesures réelles du site, ce qui le rend représentatif de ce bâtiment-là et non d’un bâtiment moyen.',
          ],
          en: [
            'An energy digital twin is a computable representation of a building, a group of buildings or a local network: envelope, uses, heating, cooling and ventilation equipment, generation and storage. It is neither a 3D model nor a dashboard: it is a model that answers the question “what would happen if…”.',
            'Its value comes from two properties. It is physics-based, which makes it explainable and able to extrapolate to conditions never observed, such as a longer heatwave. It is calibrated on the site’s real measurements, which makes it representative of that building rather than an average one.',
          ],
        },
      },
      {
        h: { fr: 'Observer, prévoir, simuler', en: 'Observe, forecast, simulate' },
        p: {
          fr: [
            'Un outil de suivi montre ce qui a été consommé. Un modèle prédictif estime ce qui sera consommé demain. Un jumeau numérique permet en plus de modifier une hypothèse (une consigne, un équipement à l’arrêt, une protection solaire, une température extérieure) et d’en voir les conséquences avant de décider.',
            'L’intelligence artificielle et la modélisation physique se complètent : l’apprentissage capte les comportements réels difficiles à décrire, la physique garde le modèle cohérent quand les conditions sortent de l’historique. Le calage confronte en permanence le modèle aux mesures et rend les incertitudes explicites.',
          ],
          en: [
            'A monitoring tool shows what was consumed. A predictive model estimates what will be consumed tomorrow. A digital twin also lets you change an assumption (a setpoint, a piece of equipment out of service, solar shading, an outdoor temperature) and see the consequences before deciding.',
            'Artificial intelligence and physics-based modelling complement each other: learning captures real behaviour that is hard to describe, physics keeps the model consistent when conditions leave the historical range. Calibration constantly compares the model with measurements and makes uncertainty explicit.',
          ],
        },
      },
      {
        h: { fr: 'Pourquoi maintenant', en: 'Why now' },
        p: {
          fr: [
            'Selon la Commission européenne, 85 à 95 % des bâtiments qui existent aujourd’hui dans l’Union seront encore debout en 2050. L’essentiel de l’adaptation se fera donc sur le parc existant, avec des budgets limités : il faut choisir quoi faire, où et dans quel ordre. C’est précisément le rôle d’un jumeau numérique : comparer des options sur des faits plutôt que sur des ratios génériques.',
          ],
          en: [
            'According to the European Commission, 85 to 95% of the buildings that exist in the EU today will still be standing in 2050. Most adaptation will therefore happen in the existing stock, with limited budgets: owners must choose what to do, where and in which order. That is exactly what a digital twin is for: comparing options on facts rather than on generic ratios.',
          ],
        },
      },
    ],
    sources: [WAVE],
    related: [
      { key: 'solutions', label: { fr: 'Nos solutions', en: 'Our solutions' } },
      { key: 'research', label: { fr: 'Recherche & Innovation', en: 'Research & Innovation' } },
    ],
  },
  {
    key: 'resHospital',
    date: '2026-12-26',
    category: { fr: 'Santé', en: 'Healthcare' },
    title: { fr: 'Pourquoi anticiper les risques thermiques des hôpitaux', en: 'Why hospitals should anticipate thermal risk' },
    summary: {
      fr: 'Les canicules vont s’allonger et s’intensifier. Pour un hôpital, la question n’est pas seulement le confort : c’est la tenue du froid, de l’électricité et des services qui en dépendent.',
      en: 'Heatwaves will become longer and more intense. For a hospital the issue is not only comfort: it is whether cooling, power and the services that depend on them hold up.',
    },
    sections: [
      {
        h: { fr: 'Un climat de référence qui change', en: 'A changing reference climate' },
        p: {
          fr: [
            'La France a adopté une trajectoire de réchauffement de référence pour l’adaptation (TRACC) : +2 °C en 2030, +2,7 °C en 2050 et +4 °C en 2100 en France hexagonale, par rapport à l’ère préindustrielle. Les bâtiments et les installations techniques en service aujourd’hui devront fonctionner dans ce climat.',
            'En ville, l’îlot de chaleur aggrave l’exposition : les relevés satellitaires de température de surface, comme ceux de l’instrument ECOSTRESS de la NASA sur Paris le 1er juillet 2025, montrent des écarts marqués entre quartiers minéralisés et espaces verts.',
          ],
          en: [
            'France has adopted a reference warming trajectory for adaptation (TRACC): +2 °C in 2030, +2.7 °C in 2050 and +4 °C in 2100 for mainland France, compared with the pre-industrial era. Buildings and technical installations in service today will have to operate in that climate.',
            'In cities, the urban heat island adds to the exposure: satellite land surface temperature data, such as NASA’s ECOSTRESS observations over Paris on 1 July 2025, show marked differences between built-up districts and green spaces.',
          ],
        },
      },
      {
        h: { fr: 'Le froid, maillon critique', en: 'Cooling, the critical link' },
        p: {
          fr: [
            'Pendant une vague de chaleur, la demande de froid augmente au moment où les groupes froids travaillent dans les conditions les plus difficiles. Réanimation, blocs opératoires, imagerie, laboratoires et salles informatiques ont des exigences d’ambiance strictes. Une alimentation électrique de secours ne suffit pas si les équipements de froid dont dépendent ces services ne sont pas secourus.',
            'Les défaillances se propagent : un arrêt du froid peut toucher l’informatique, qui touche à son tour des services de soins. Ces dépendances sont rarement documentées de bout en bout.',
          ],
          en: [
            'During a heatwave, cooling demand rises just as chillers operate in their most difficult conditions. Intensive care, operating rooms, imaging, laboratories and server rooms have strict environmental requirements. Backup power is not enough if the cooling equipment those services depend on is not on backup.',
            'Failures cascade: a loss of cooling can affect IT, which in turn affects care services. These dependencies are rarely documented end to end.',
          ],
        },
      },
      {
        h: { fr: 'Ce qu’un stress test apporte', en: 'What a stress test provides' },
        p: {
          fr: [
            'Un stress test énergétique et thermique soumet un jumeau numérique de l’établissement à des scénarios de chaleur et de coupure, aujourd’hui et à horizon 2030 ou 2050. Il aide à identifier les services exposés en premier, à estimer le temps disponible pour réagir selon les hypothèses retenues et à classer les investissements par risque réduit. Il ne remplace ni les plans de continuité ni l’expertise des équipes : il les éclaire.',
          ],
          en: [
            'An energy and thermal stress test runs a digital twin of the facility through heat and outage scenarios, today and for 2030 or 2050. It helps identify which services are exposed first, estimate the time available to react under the chosen assumptions and rank investments by risk reduced. It does not replace continuity plans or the teams’ expertise: it informs them.',
          ],
        },
      },
    ],
    sources: [PNACC, ECOSTRESS],
    related: [
      { key: 'pe4aHealthcare', label: { fr: 'PE4A® Healthcare', en: 'PE4A® Healthcare' } },
      { key: 'health', label: { fr: 'Santé et infrastructures critiques', en: 'Healthcare and critical infrastructure' } },
    ],
  },
  {
    key: 'resFlex',
    date: '2026-12-26',
    category: { fr: 'Comprendre', en: 'Explainer' },
    title: { fr: 'Comprendre la flexibilité énergétique', en: 'Understanding energy flexibility' },
    summary: {
      fr: 'Adapter le moment de certaines consommations à la production locale et aux capacités du réseau, plutôt que dimensionner toujours plus grand.',
      en: 'Matching the timing of some loads to local generation and grid capacity, instead of always sizing bigger.',
    },
    sections: [
      {
        h: { fr: 'Le décalage entre production et demande', en: 'The gap between generation and demand' },
        p: {
          fr: [
            'La production solaire culmine en milieu de journée ; la demande d’un quartier ou d’un site culmine souvent en fin de journée. Ce décalage oblige à importer de l’énergie au moment où le réseau est le plus sollicité, et peut conduire à des renforcements de raccordement coûteux lorsqu’on électrifie des usages (pompes à chaleur, recharge de véhicules, procédés).',
          ],
          en: [
            'Solar generation peaks around midday; the demand of a district or a site often peaks in the late afternoon. This gap means importing energy when the grid is under the most pressure, and can lead to costly connection upgrades when uses are electrified (heat pumps, vehicle charging, processes).',
          ],
        },
      },
      {
        h: { fr: 'Trois leviers', en: 'Three levers' },
        p: {
          fr: [
            'Prévoir : estimer heure par heure la demande et la production locale. Réduire les pics : identifier les consommations qui peuvent baisser temporairement sans gêner l’activité. Déplacer : décaler vers les heures favorables les usages qui le permettent, comme la recharge, l’eau chaude, certains équipements industriels ou le stockage.',
            'Tous les usages ne sont pas flexibles, et la flexibilité a des contraintes (confort, production, sécurité). C’est pourquoi elle doit être testée dans un modèle avant d’être appliquée sur site.',
          ],
          en: [
            'Forecast: estimate demand and local generation hour by hour. Reduce peaks: identify loads that can be lowered temporarily without disrupting operations. Shift: move to favourable hours the uses that allow it, such as charging, water heating, some industrial equipment or storage.',
            'Not every load is flexible, and flexibility has constraints (comfort, production, safety). That is why it should be tested in a model before being applied on site.',
          ],
        },
      },
      {
        h: { fr: 'Une expérience de terrain', en: 'Field experience' },
        p: {
          fr: [
            'La Banque de l’énergie® de Responsive Utility s’inscrit dans la continuité de VERTPOM, démonstrateur smart grid porté par Gazélec de Péronne, lancé en septembre 2018 et référencé par la Commission de régulation de l’énergie. Plateforme de recherche, elle émule un réseau basse tension pour éprouver des stratégies de flexibilité avant leur transposition dans des jumeaux numériques propres à chaque site.',
          ],
          en: [
            'Responsive Utility’s Banque de l’énergie® continues the work of VERTPOM, a smart grid demonstrator led by the Péronne network operator Gazélec, launched in September 2018 and listed by the French Energy Regulatory Commission (CRE). A research platform, it emulates a low-voltage grid to test flexibility strategies before they are transposed into site-specific digital twins.',
          ],
        },
      },
    ],
    sources: [VERTPOM],
    related: [
      { key: 'flexingrid', label: { fr: 'FlexinGrid®', en: 'FlexinGrid®' } },
      { key: 'energyBank', label: { fr: 'Banque de l’énergie®', en: 'Banque de l’énergie®' } },
    ],
  },
  {
    key: 'resRegulation',
    date: '2026-12-26',
    category: { fr: 'Réglementation', en: 'Regulation' },
    title: { fr: 'Décret tertiaire et décret BACS : les échéances à connaître', en: 'France’s tertiary and BACS decrees: the deadlines that matter' },
    summary: {
      fr: 'Réduire la consommation des bâtiments tertiaires par paliers et les équiper de systèmes d’automatisation : deux obligations qui demandent de bien connaître ses consommations.',
      en: 'Cutting the energy use of commercial buildings in stages and fitting them with automation systems: two French obligations that require a sound knowledge of consumption.',
    },
    sections: [
      {
        h: { fr: 'Le dispositif Éco Énergie Tertiaire', en: 'The Éco Énergie Tertiaire scheme' },
        p: {
          fr: [
            'Issu du décret du 23 juillet 2019, dit « décret tertiaire », le dispositif impose aux bâtiments à usage tertiaire concernés une baisse de la consommation d’énergie finale d’au moins 40 % en 2030, 50 % en 2040 et 60 % en 2050, par rapport à une année de référence, ou l’atteinte d’un niveau de consommation en valeur absolue. Les consommations sont déclarées chaque année sur la plateforme OPERAT.',
          ],
          en: [
            'Created by the decree of 23 July 2019, known as the “tertiary decree”, the scheme requires the commercial and public buildings concerned to cut final energy consumption by at least 40% in 2030, 50% in 2040 and 60% in 2050 against a reference year, or to reach an absolute consumption level. Consumption is reported every year on the OPERAT platform.',
          ],
        },
      },
      {
        h: { fr: 'Le décret BACS', en: 'The BACS decree' },
        p: {
          fr: [
            'Le décret BACS impose des systèmes d’automatisation et de contrôle des bâtiments tertiaires. Les bâtiments existants dont le système de chauffage ou de climatisation dépasse 290 kW devaient en être équipés au 1er janvier 2025. Pour ceux dont la puissance dépasse 70 kW, l’échéance a été reportée au 1er janvier 2030, en cohérence avec la directive européenne sur la performance énergétique des bâtiments.',
          ],
          en: [
            'The BACS decree requires building automation and control systems in commercial buildings. Existing buildings whose heating or air-conditioning system exceeds 290 kW had to be equipped by 1 January 2025. For those above 70 kW, the deadline has been postponed to 1 January 2030, in line with the EU Energy Performance of Buildings Directive.',
          ],
        },
      },
      {
        h: { fr: 'Au-delà de la conformité', en: 'Beyond compliance' },
        p: {
          fr: [
            'Atteindre les paliers suppose de savoir d’où vient la consommation et quelles actions la réduisent réellement, bâtiment par bâtiment. Un jumeau numérique calé sur les données de comptage permet de comparer les options (réglages, automatisation, travaux) et de bâtir une trajectoire crédible, qui tienne compte aussi de l’adaptation aux fortes chaleurs. Ce contenu est informatif : seuls les textes officiels font foi.',
          ],
          en: [
            'Meeting the milestones requires knowing where consumption comes from and which actions actually reduce it, building by building. A digital twin calibrated on metering data makes it possible to compare options (settings, automation, works) and build a credible trajectory that also accounts for adaptation to extreme heat. This content is for information only: only the official texts are authoritative.',
          ],
        },
      },
    ],
    sources: [EET, BACS, BACS_2030],
    related: [
      { key: 'solutions', label: { fr: 'Accompagnement réglementaire', en: 'Regulatory support' } },
      { key: 'sectors', label: { fr: 'Immobilier et gestionnaires de bâtiments', en: 'Real estate and building managers' } },
    ],
  },
];

export const resourceOf = (key: ResKey) => RESOURCES.find((r) => r.key === key)!;
