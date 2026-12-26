/**
 * Copy for the signature 3D scene of the home page (an illustrative energy ecosystem).
 * Qualitative states only: no figures, no measured or predicted values.
 */
export type TwinMode = 'normal' | 'heat' | 'grid';
export interface TwinSpot { id: string; title: string; problem: string; apply: string; state: Record<TwinMode, string> }
export interface TwinCopy {
  label: string;
  modesLabel: string;
  modes: Record<TwinMode, { label: string; desc: string }>;
  hint: string;
  close: string;
  problemLabel: string;
  applyLabel: string;
  disclaimer: string;
  fallback: string;
  spots: TwinSpot[];
}

const fr: TwinCopy = {
  label: 'Maquette 3D illustrative d’un territoire énergétique : hôpital, bâtiments publics, site industriel, logements, production renouvelable, stockage et réseau',
  modesLabel: 'Scénario affiché',
  modes: {
    normal: { label: 'Fonctionnement normal', desc: 'Production locale, réseau et consommations s’équilibrent : les flux montrent d’où vient l’énergie et où elle va.' },
    heat: { label: 'Chaleur extrême', desc: 'Les bâtiments les plus exposés s’échauffent en premier et les besoins de refroidissement augmentent, à commencer par l’hôpital.' },
    grid: { label: 'Réseau sous contrainte', desc: 'Le pic du soir sature certaines lignes : le stockage se décharge et une partie des usages flexibles est décalée.' },
  },
  hint: 'Faites glisser horizontalement pour tourner la maquette. Sélectionnez un point pour en savoir plus.',
  close: 'Fermer',
  problemLabel: 'L’enjeu',
  applyLabel: 'Ce que nous étudions',
  disclaimer: 'Maquette illustrative, sans données réelles : ce n’est pas un moteur de simulation.',
  fallback: 'Vue fixe de la maquette illustrative.',
  spots: [
    {
      id: 'hospital', title: 'Hôpital',
      problem: 'Services sensibles à la chaleur, groupes froids sollicités en continu, alimentation de secours dimensionnée pour l’électricité mais pas toujours pour le froid.',
      apply: 'PE4A® Healthcare : stress test énergétique et thermique, service par service, avec un jumeau numérique calibré du bâtiment et de ses installations.',
      state: { normal: 'Consommation stable, refroidissement dans sa plage habituelle.', heat: 'Les étages exposés au sud s’échauffent en premier, les groupes froids approchent de leurs limites.', grid: 'Priorité aux usages critiques ; le secours électrique doit aussi couvrir le froid.' },
    },
    {
      id: 'public', title: 'Bâtiments publics',
      problem: 'Écoles, mairie et équipements publics forment un patrimoine hétérogène : lequel rénover d’abord face aux canicules et aux coûts de l’énergie ?',
      apply: 'Classement des bâtiments par vulnérabilité, scénarios climatiques futurs et priorisation des investissements de rénovation.',
      state: { normal: 'Occupation et consommations de jour, recharge des véhicules de service.', heat: 'Salles de classe sous les toitures les plus exposées à la surchauffe.', grid: 'La recharge des véhicules est décalée hors du pic : un usage flexible.' },
    },
    {
      id: 'industry', title: 'Site industriel',
      problem: 'Électrification des procédés, refroidissement et ventilation : la puissance de raccordement devient une contrainte avant même l’énergie.',
      apply: 'FlexinGrid® : profil de flexibilité du site, programme de fonctionnement testé dans un jumeau numérique, comparaison avec un renforcement de capacité.',
      state: { normal: 'Production régulière, appel de puissance maîtrisé.', heat: 'Ventilation et refroidissement des ateliers plus sollicités.', grid: 'Ligne d’alimentation proche de sa capacité au moment du pic.' },
    },
    {
      id: 'housing', title: 'Logements',
      problem: 'Pompes à chaleur, ballons d’eau chaude et recharge à domicile concentrent la demande en fin de journée.',
      apply: 'Prévision de la demande heure par heure et identification des usages pouvant être avancés vers les heures de production solaire.',
      state: { normal: 'Toitures solaires en autoconsommation.', heat: 'Logements sous toiture plus exposés, climatisation en hausse.', grid: 'Pic de consommation du soir : chauffe-eau et recharges peuvent être décalés.' },
    },
    {
      id: 'renewables', title: 'Production renouvelable',
      problem: 'Le solaire produit à midi, la demande culmine le soir : produire davantage ne suffit pas si la consommation ne suit pas.',
      apply: 'Prévision de la production locale et pilotage de la demande pour mieux valoriser chaque heure de production.',
      state: { normal: 'Production solaire et éolienne injectée sur le réseau local.', heat: 'Le rendement des panneaux baisse quand ils chauffent.', grid: 'En soirée, la production solaire est faible : la flexibilité prend le relais.' },
    },
    {
      id: 'storage', title: 'Stockage et poste de transformation',
      problem: 'Le poste et les lignes ont une capacité limitée ; le stockage peut lisser les pics s’il est piloté au bon moment.',
      apply: 'Émulation de réseau basse tension sur la Banque de l’énergie® et tests de stratégies de charge et de décharge.',
      state: { normal: 'Batteries en charge pendant la production solaire.', heat: 'Refroidissement des équipements électriques à surveiller.', grid: 'Les batteries se déchargent pour soulager le poste au moment du pic.' },
    },
  ],
};

const en: TwinCopy = {
  label: 'Illustrative 3D model of a local energy system: hospital, public buildings, industrial site, housing, renewable generation, storage and grid',
  modesLabel: 'Scenario shown',
  modes: {
    normal: { label: 'Normal operation', desc: 'Local generation, the grid and consumption are in balance: the flows show where energy comes from and where it goes.' },
    heat: { label: 'Extreme heat', desc: 'The most exposed buildings heat up first and cooling needs rise, starting with the hospital.' },
    grid: { label: 'Grid under stress', desc: 'The evening peak saturates some lines: storage discharges and part of the flexible demand is shifted.' },
  },
  hint: 'Drag sideways to turn the model. Select a point to learn more.',
  close: 'Close',
  problemLabel: 'The issue',
  applyLabel: 'What we study',
  disclaimer: 'Illustrative model with no real data: this is not a simulation engine.',
  fallback: 'Still view of the illustrative model.',
  spots: [
    {
      id: 'hospital', title: 'Hospital',
      problem: 'Heat-sensitive wards, chillers running around the clock, and backup power sized for electricity but not always for cooling.',
      apply: 'PE4A® Healthcare: an energy and thermal stress test, ward by ward, with a calibrated digital twin of the building and its systems.',
      state: { normal: 'Steady consumption, cooling within its usual range.', heat: 'South-facing floors heat up first and chillers approach their limits.', grid: 'Critical loads first; backup power must cover cooling too.' },
    },
    {
      id: 'public', title: 'Public buildings',
      problem: 'Schools, town halls and public facilities form a mixed portfolio: which one should be renovated first as heat waves and energy costs rise?',
      apply: 'Buildings ranked by vulnerability, future climate scenarios and a prioritized renovation investment plan.',
      state: { normal: 'Daytime occupancy, service vehicles charging.', heat: 'Classrooms under the most exposed roofs overheat.', grid: 'Vehicle charging moves out of the peak: a flexible load.' },
    },
    {
      id: 'industry', title: 'Industrial site',
      problem: 'Electrified processes, cooling and ventilation: grid connection capacity becomes a constraint before energy does.',
      apply: 'FlexinGrid®: the site’s flexibility profile, an operating schedule tested in a digital twin, and a comparison with paying for more capacity.',
      state: { normal: 'Steady production, controlled power demand.', heat: 'Workshop ventilation and cooling work harder.', grid: 'Supply line close to its capacity at peak time.' },
    },
    {
      id: 'housing', title: 'Housing',
      problem: 'Heat pumps, water heaters and home charging concentrate demand at the end of the day.',
      apply: 'Hour-by-hour demand forecasts and the loads that could move forward to the hours of solar production.',
      state: { normal: 'Rooftop solar used on site.', heat: 'Top-floor homes more exposed, air conditioning rising.', grid: 'Evening demand peak: water heaters and charging can be shifted.' },
    },
    {
      id: 'renewables', title: 'Renewable generation',
      problem: 'Solar produces at noon and demand peaks in the evening: producing more is not enough if consumption does not follow.',
      apply: 'Local generation forecasts and demand steering to make better use of every hour of production.',
      state: { normal: 'Solar and wind output fed into the local grid.', heat: 'Panel efficiency drops as they heat up.', grid: 'Little solar in the evening: flexibility takes over.' },
    },
    {
      id: 'storage', title: 'Storage and substation',
      problem: 'The substation and lines have limited capacity; storage can smooth peaks if it is dispatched at the right time.',
      apply: 'Low-voltage grid emulation on the Banque de l’énergie® research platform, and tests of charge and discharge strategies.',
      state: { normal: 'Batteries charging during solar production.', heat: 'Cooling of electrical equipment to watch.', grid: 'Batteries discharge to relieve the substation at peak time.' },
    },
  ],
};

export const twinCopy = (lang: 'fr' | 'en'): TwinCopy => (lang === 'fr' ? fr : en);
