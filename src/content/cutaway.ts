/**
 * Copy for the interactive hospital cross-section (PE4A® Healthcare page).
 * Levels are qualitative (0 low, 1 moderate, 2 high) and illustrative: they describe a typical hospital,
 * not a real building, and are not thresholds.
 */
export type CutView = 'arch' | 'thermal' | 'energy' | 'equipment' | 'vuln';
export interface CutSpace {
  id: string; label: string; short?: string;
  issues: string; vulns: string; params: string; links: string; decisions: string;
  thermal: 0 | 1 | 2; energy: 0 | 1 | 2; vuln: 0 | 1 | 2; critical: boolean;
}
export interface CutCopy {
  title: string; intro: string; viewsLabel: string; views: Record<CutView, { label: string; legend: string }>;
  levels: [string, string, string]; exploded: string; spacesLabel: string; selectHint: string;
  fields: { issues: string; vulns: string; params: string; links: string; decisions: string };
  network: { cold: string; power: string; air: string }; note: string; aria: string; sun: string;
  floors: string[]; spaces: CutSpace[];
  scenario: { label: string; play: string; pause: string; exit: string; steps: { title: string; text: string }[] };
}

const fr: CutCopy = {
  title: 'Explorer l’hôpital, espace par espace',
  intro: 'Une coupe illustrative d’un hôpital type. Sélectionnez un service ou une installation, puis changez de vue pour voir ce que le stress test examine.',
  viewsLabel: 'Vue',
  views: {
    arch: { label: 'Architecture', legend: 'Organisation des services et des installations techniques.' },
    thermal: { label: 'Thermique', legend: 'Exposition à la chaleur pendant une canicule : étages hauts et façades exposées en premier.' },
    energy: { label: 'Énergie', legend: 'Intensité des besoins en électricité et en froid, et réseaux qui les alimentent.' },
    equipment: { label: 'Équipements critiques', legend: 'Installations dont dépendent les services : froid, air, électricité, secours, informatique.' },
    vuln: { label: 'Vulnérabilités', legend: 'Sensibilité d’un service si le froid ou l’électricité viennent à manquer.' },
  },
  levels: ['Faible', 'Modérée', 'Élevée'],
  exploded: 'Vue éclatée',
  spacesLabel: 'Espaces',
  selectHint: 'Sélectionnez un espace dans la coupe ou dans la liste.',
  fields: { issues: 'Enjeux énergétiques', vulns: 'Vulnérabilités étudiées', params: 'Paramètres analysés', links: 'Interactions', decisions: 'Décisions éclairées' },
  network: { cold: 'Eau glacée', power: 'Électricité', air: 'Air traité' },
  note: 'Hôpital type, niveaux qualitatifs et illustratifs : ce ne sont ni des mesures ni des seuils.',
  aria: 'Coupe illustrative d’un hôpital sur six niveaux, des locaux techniques en sous-sol aux groupes froids en toiture.',
  scenario: {
    label: 'Scénario illustratif',
    play: 'Lire', pause: 'Pause', exit: 'Quitter le scénario',
    steps: [
      { title: '1 · Canicule prolongée', text: 'Plusieurs jours de chaleur : les étages hauts et les façades exposées se réchauffent en premier, la demande de froid augmente.' },
      { title: '2 · Perte du froid', text: 'Un groupe froid s’arrête ou atteint sa limite : les services et locaux les plus sensibles à une perte de froid, en rouge, sont touchés en premier.' },
      { title: '3 · Coupure du réseau', text: 'L’alimentation électrique du réseau est interrompue : les installations électriques basculent, les groupes électrogènes démarrent.' },
      { title: '4 · Secours électrique', text: 'Le secours reprend les usages prioritaires. Si les équipements de froid ne sont pas secourus, la chaleur continue de monter : c’est précisément ce que le stress test vérifie.' },
    ],
  },
  sun: 'Soleil',
  floors: ['Toiture', 'Niveau 4', 'Niveau 3', 'Niveau 2', 'Niveau 1', 'Sous-sol'],
  spaces: [
    { id: 'chillers', label: 'Groupes froids', issues: 'Produire l’eau glacée de tout l’établissement, y compris pendant les heures les plus chaudes.', vulns: 'Perte de capacité quand l’air extérieur chauffe, panne d’une machine, absence de secours électrique dédié.', params: 'Capacité disponible selon la température extérieure, redondance, alimentation de secours.', links: 'Alimentent la réanimation, les blocs, l’IRM, les laboratoires et les salles informatiques.', decisions: 'Renforcer, doubler ou secourir la production de froid, et dans quel ordre.', thermal: 2, energy: 2, vuln: 2, critical: true },
    { id: 'ahu', label: 'Centrales de traitement d’air', short: 'CTA', issues: 'Renouveler et conditionner l’air, avec des exigences fortes pour les blocs et la réanimation.', vulns: 'Air neuf de plus en plus chaud, batteries froides dépendantes des groupes froids.', params: 'Débits, températures de soufflage, dépendance au réseau d’eau glacée.', links: 'Reliées aux groupes froids et aux zones à atmosphère contrôlée.', decisions: 'Modes de fonctionnement en canicule, priorités de ventilation par zone.', thermal: 2, energy: 1, vuln: 1, critical: true },
    { id: 'rooms', label: 'Chambres', issues: 'Confort des patients fragiles sous la toiture et derrière les façades exposées.', vulns: 'Surchauffe de nuit, protections solaires absentes ou insuffisantes.', params: 'Orientation, inertie, vitrages, occupation, possibilités de rafraîchissement nocturne.', links: 'Dépendent de la ventilation et, selon les étages, du froid.', decisions: 'Protections solaires, isolation de toiture, rafraîchissement ciblé des chambres prioritaires.', thermal: 2, energy: 0, vuln: 1, critical: false },
    { id: 'maternity', label: 'Maternité', issues: 'Nouveau-nés et mères sensibles à la chaleur, néonatalogie équipée.', vulns: 'Montée en température des chambres et des unités de néonatalogie.', params: 'Exposition des façades, besoins de froid, équipements médicaux sous tension.', links: 'Froid, ventilation et alimentation électrique ondulée.', decisions: 'Zones à protéger en priorité, solutions de repli en cas de canicule.', thermal: 2, energy: 1, vuln: 2, critical: false },
    { id: 'dialysis', label: 'Dialyse', issues: 'Traitement de l’eau et générateurs qui fonctionnent sur des créneaux fixes.', vulns: 'Interruption électrique pendant une séance, chaleur dans les salles.', params: 'Profil de charge des séances, autonomie du secours, températures des salles.', links: 'Électricité secourue, traitement d’eau, ventilation.', decisions: 'Couverture du service par le secours électrique, aménagement des horaires en canicule.', thermal: 1, energy: 1, vuln: 2, critical: false },
    { id: 'icu', label: 'Réanimation', issues: 'Patients ventilés et monitorés en continu, besoin d’air et de froid sans interruption.', vulns: 'Perte de froid ou de ventilation, même brève ; dépendance totale au secours électrique.', params: 'Dépendances au froid, à l’air traité et à l’électricité, temps disponible avant dérive.', links: 'Groupes froids, CTA, tableaux secourus, informatique médicale.', decisions: 'Ce qui doit être secouru en premier, et le temps disponible pour réagir.', thermal: 1, energy: 2, vuln: 2, critical: false },
    { id: 'or', label: 'Blocs opératoires', issues: 'Température, humidité et qualité de l’air maîtrisées pendant les interventions.', vulns: 'Dérive des conditions de bloc si le froid ou la ventilation faiblissent.', params: 'Besoins d’air et de froid, planning opératoire, redondance des installations.', links: 'CTA dédiées, groupes froids, électricité secourue.', decisions: 'Programmation des interventions en canicule, redondance des CTA.', thermal: 1, energy: 2, vuln: 2, critical: false },
    { id: 'radiology', label: 'Radiologie', issues: 'Équipements d’imagerie qui dégagent de la chaleur et demandent un local refroidi.', vulns: 'Arrêt de sécurité des appareils si leur local chauffe.', params: 'Charges internes, refroidissement des locaux techniques d’imagerie.', links: 'Froid et électricité.', decisions: 'Priorité de refroidissement des locaux d’imagerie.', thermal: 1, energy: 1, vuln: 1, critical: false },
    { id: 'mri', label: 'IRM', issues: 'Aimant et électronique refroidis en permanence, forte puissance appelée.', vulns: 'Perte de refroidissement de l’aimant, coupure électrique.', params: 'Besoins de froid continus, puissance, conditions du local technique.', links: 'Réseau d’eau glacée et électricité secourue ou non selon les choix du site.', decisions: 'Secours du froid de l’IRM, procédures en cas de coupure.', thermal: 1, energy: 2, vuln: 1, critical: true },
    { id: 'labs', label: 'Laboratoires', issues: 'Automates, réfrigérateurs et chambres froides pour échantillons et réactifs.', vulns: 'Perte de la chaîne du froid, arrêt des automates.', params: 'Équipements froids, autonomie, alarmes, températures des salles.', links: 'Électricité secourue, froid, informatique.', decisions: 'Équipements à placer sous secours, priorités de rétablissement.', thermal: 1, energy: 1, vuln: 2, critical: false },
    { id: 'power', label: 'Installations électriques', short: 'TGBT', issues: 'Distribuer l’énergie du réseau et du secours vers chaque service.', vulns: 'Échauffement des locaux électriques, points uniques de défaillance.', params: 'Architecture de distribution, circuits secourus et non secourus, températures des locaux.', links: 'Réseau public, groupes électrogènes, tous les services.', decisions: 'Circuits à basculer sur le secours, refroidissement des locaux électriques.', thermal: 1, energy: 1, vuln: 2, critical: true },
    { id: 'gensets', label: 'Groupes électrogènes', issues: 'Prendre le relais du réseau en cas de coupure.', vulns: 'Puissance de secours qui couvre l’électricité médicale mais pas toujours le froid, autonomie en carburant.', params: 'Puissance, autonomie, liste des charges secourues, démarrage.', links: 'TGBT, réanimation, blocs, et selon les sites les groupes froids.', decisions: 'Étendre ou non le secours au froid, dimensionnement et autonomie.', thermal: 0, energy: 1, vuln: 2, critical: true },
    { id: 'it', label: 'Locaux techniques et informatique', short: 'Informatique', issues: 'Serveurs et réseaux dont dépendent dossiers patients, imagerie et alarmes.', vulns: 'Surchauffe des salles serveurs, perte du froid ou de l’onduleur.', params: 'Charges thermiques, refroidissement dédié, onduleurs.', links: 'Électricité secourue et froid ; utilisés par tous les services.', decisions: 'Refroidissement de secours des salles informatiques.', thermal: 1, energy: 1, vuln: 2, critical: true },
  ],
};

const en: CutCopy = {
  title: 'Explore the hospital, space by space',
  intro: 'An illustrative cross-section of a typical hospital. Select a ward or an installation, then switch views to see what the stress test examines.',
  viewsLabel: 'View',
  views: {
    arch: { label: 'Architecture', legend: 'How wards and technical installations are organized.' },
    thermal: { label: 'Thermal', legend: 'Heat exposure during a heat wave: upper floors and exposed facades first.' },
    energy: { label: 'Energy', legend: 'How much electricity and cooling each space needs, and the networks that supply them.' },
    equipment: { label: 'Critical equipment', legend: 'The installations wards depend on: cooling, air, power, backup, IT.' },
    vuln: { label: 'Vulnerabilities', legend: 'How sensitive a ward is if cooling or power is lost.' },
  },
  levels: ['Low', 'Moderate', 'High'],
  exploded: 'Exploded view',
  spacesLabel: 'Spaces',
  selectHint: 'Select a space in the cross-section or in the list.',
  fields: { issues: 'Energy issues', vulns: 'Vulnerabilities studied', params: 'Parameters analyzed', links: 'Interactions', decisions: 'Decisions it informs' },
  network: { cold: 'Chilled water', power: 'Electricity', air: 'Conditioned air' },
  note: 'Typical hospital, qualitative and illustrative levels: neither measurements nor thresholds.',
  aria: 'Illustrative cross-section of a six-level hospital, from technical rooms in the basement to chillers on the roof.',
  scenario: {
    label: 'Illustrative scenario',
    play: 'Play', pause: 'Pause', exit: 'Exit scenario',
    steps: [
      { title: '1 · Prolonged heatwave', text: 'Several days of heat: upper floors and exposed façades warm up first, and cooling demand rises.' },
      { title: '2 · Loss of cooling', text: 'A chiller stops or reaches its limit: the services and rooms most sensitive to a loss of cooling, in red, are affected first.' },
      { title: '3 · Grid outage', text: 'Grid power is interrupted: the electrical installations switch over and the backup generators start.' },
      { title: '4 · Backup power', text: 'Backup power takes over priority loads. If the cooling equipment is not on backup, heat keeps building: this is exactly what the stress test checks.' },
    ],
  },
  sun: 'Sun',
  floors: ['Roof', 'Level 4', 'Level 3', 'Level 2', 'Level 1', 'Basement'],
  spaces: [
    { id: 'chillers', label: 'Chillers', issues: 'Produce chilled water for the whole facility, including in the hottest hours.', vulns: 'Capacity loss as outdoor air heats up, a machine failing, no dedicated backup power.', params: 'Available capacity versus outdoor temperature, redundancy, backup supply.', links: 'Supply intensive care, operating rooms, MRI, laboratories and server rooms.', decisions: 'Whether to reinforce, duplicate or back up cooling production, and in which order.', thermal: 2, energy: 2, vuln: 2, critical: true },
    { id: 'ahu', label: 'Air handling units', short: 'AHU', issues: 'Renew and condition air, with strict requirements in operating rooms and intensive care.', vulns: 'Ever hotter outdoor air, cooling coils that depend on the chillers.', params: 'Airflows, supply temperatures, dependence on the chilled-water network.', links: 'Connected to the chillers and to controlled-atmosphere areas.', decisions: 'Heat-wave operating modes and ventilation priorities by zone.', thermal: 2, energy: 1, vuln: 1, critical: true },
    { id: 'rooms', label: 'Patient rooms', issues: 'Comfort of frail patients under the roof and behind exposed facades.', vulns: 'Overheating at night, missing or insufficient solar protection.', params: 'Orientation, thermal mass, glazing, occupancy, night-cooling options.', links: 'Depend on ventilation and, on some floors, on cooling.', decisions: 'Solar shading, roof insulation, targeted cooling of priority rooms.', thermal: 2, energy: 0, vuln: 1, critical: false },
    { id: 'maternity', label: 'Maternity', issues: 'Newborns and mothers are sensitive to heat; neonatal care is equipment-heavy.', vulns: 'Rising temperatures in rooms and neonatal units.', params: 'Facade exposure, cooling needs, powered medical equipment.', links: 'Cooling, ventilation and conditioned power.', decisions: 'Which areas to protect first, and fallback options during a heat wave.', thermal: 2, energy: 1, vuln: 2, critical: false },
    { id: 'dialysis', label: 'Dialysis', issues: 'Water treatment and machines running on fixed session schedules.', vulns: 'A power cut during a session, heat in treatment rooms.', params: 'Session load profile, backup autonomy, room temperatures.', links: 'Backed-up power, water treatment, ventilation.', decisions: 'Backup power coverage of the unit, adjusted schedules in a heat wave.', thermal: 1, energy: 1, vuln: 2, critical: false },
    { id: 'icu', label: 'Intensive care', issues: 'Ventilated, continuously monitored patients who need air and cooling without interruption.', vulns: 'Loss of cooling or ventilation, even brief; full dependence on backup power.', params: 'Dependence on cooling, conditioned air and power; time available before conditions drift.', links: 'Chillers, AHUs, backed-up switchboards, clinical IT.', decisions: 'What must be backed up first, and how much time there is to react.', thermal: 1, energy: 2, vuln: 2, critical: false },
    { id: 'or', label: 'Operating rooms', issues: 'Controlled temperature, humidity and air quality during procedures.', vulns: 'Theatre conditions drifting if cooling or ventilation weaken.', params: 'Air and cooling needs, surgical schedule, redundancy of installations.', links: 'Dedicated AHUs, chillers, backed-up power.', decisions: 'Scheduling procedures in a heat wave, AHU redundancy.', thermal: 1, energy: 2, vuln: 2, critical: false },
    { id: 'radiology', label: 'Radiology', issues: 'Imaging equipment gives off heat and needs a cooled room.', vulns: 'Safety shutdown of equipment when its room heats up.', params: 'Internal gains, cooling of imaging technical rooms.', links: 'Cooling and power.', decisions: 'Cooling priority for imaging rooms.', thermal: 1, energy: 1, vuln: 1, critical: false },
    { id: 'mri', label: 'MRI', issues: 'Magnet and electronics cooled at all times, with high power demand.', vulns: 'Loss of magnet cooling, power cut.', params: 'Continuous cooling needs, power, technical-room conditions.', links: 'Chilled-water network and power, backed up or not depending on the site.', decisions: 'Backup of MRI cooling, procedures during an outage.', thermal: 1, energy: 2, vuln: 1, critical: true },
    { id: 'labs', label: 'Laboratories', issues: 'Analyzers, fridges and cold rooms for samples and reagents.', vulns: 'Broken cold chain, analyzers stopping.', params: 'Cold equipment, autonomy, alarms, room temperatures.', links: 'Backed-up power, cooling, IT.', decisions: 'Which equipment goes on backup, restoration priorities.', thermal: 1, energy: 1, vuln: 2, critical: false },
    { id: 'power', label: 'Electrical installations', short: 'Switchgear', issues: 'Distribute grid and backup power to every ward.', vulns: 'Electrical rooms overheating, single points of failure.', params: 'Distribution architecture, backed-up and non-backed-up circuits, room temperatures.', links: 'Public grid, generators, every ward.', decisions: 'Which circuits switch to backup, cooling of electrical rooms.', thermal: 1, energy: 1, vuln: 2, critical: true },
    { id: 'gensets', label: 'Backup generators', issues: 'Take over from the grid during an outage.', vulns: 'Backup sized for medical power but not always for cooling, fuel autonomy.', params: 'Power, autonomy, list of backed-up loads, start-up.', links: 'Switchgear, intensive care, operating rooms and, at some sites, the chillers.', decisions: 'Whether to extend backup to cooling, sizing and autonomy.', thermal: 0, energy: 1, vuln: 2, critical: true },
    { id: 'it', label: 'Technical and server rooms', short: 'Server rooms', issues: 'Servers and networks behind patient records, imaging and alarms.', vulns: 'Server rooms overheating, loss of cooling or UPS.', params: 'Heat loads, dedicated cooling, UPS.', links: 'Backed-up power and cooling; used by every ward.', decisions: 'Backup cooling for server rooms.', thermal: 1, energy: 1, vuln: 2, critical: true },
  ],
};

export const cutawayCopy = (lang: 'fr' | 'en'): CutCopy => (lang === 'fr' ? fr : en);
