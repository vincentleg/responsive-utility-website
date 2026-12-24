import type { Content } from './fr';

/**
 * Editorial content, English version.
 * Written for an international audience, not translated word for word.
 * Every factual statement is documented in SOURCES.md.
 */
export const en: Content = {
  meta: {
    home: {
      title: 'Responsive Utility · Energy intelligence and infrastructure resilience',
      description:
        'Responsive Utility builds energy intelligence solutions: predictive AI, energy digital twins and monitoring to anticipate demand and strengthen the resilience of critical infrastructure.',
    },
    solutions: {
      title: 'Energy intelligence solutions, predictive AI and energy digital twins',
      description:
        'Energy monitoring, predictive AI for energy, digital twins, energy flexibility, smart building management, EV charging and regulatory support.',
    },
    sectors: {
      title: 'Sectors: healthcare, industry, local authorities and real estate',
      description:
        'Responsive Utility works with healthcare facilities, manufacturers, local authorities and building managers on energy management and infrastructure resilience.',
    },
    health: {
      title: 'Hospital thermal resilience and critical infrastructure energy resilience',
      description:
        'Heatwaves, cooling demand, equipment stress: how predictive AI and energy digital twins help healthcare facilities assess their vulnerabilities before a crisis.',
    },
    research: {
      title: 'Research & Innovation: PE4A, FlexinGrid®, PowerLost, Banque de l’énergie®',
      description:
        'Applied research on energy flexibility, grid loss detection and energy data intelligence, carried out with academic and industrial partners.',
    },
    pe4a: {
      title: 'PE4A, Positive Energy For All: applied research with the University of Picardie',
      description:
        'PE4A is a public-private applied research project between Responsive Utility and Université de Picardie Jules Verne, focused on regional energy autonomy and resilience.',
    },
    energyBank: {
      title: 'Banque de l’énergie® (Energy Bank): an energy data platform',
      description:
        'The Banque de l’énergie® brings together the energy data of a connected network, integrates renewables and storage, and uses modelling to anticipate demand peaks.',
    },
    about: {
      title: 'About Responsive Utility and its founder Flavie Lorre',
      description:
        'Responsive Utility is a French deeptech company founded by Flavie Lorre, laureate of the Mariannes du Climat, specializing in energy intelligence and infrastructure resilience.',
    },
    news: {
      title: 'News and articles',
      description:
        'CES 2027, Mariannes du Climat, PE4A launch: news from Responsive Utility and articles by its founder.',
    },
    ces: {
      title: 'Meet Responsive Utility at CES 2027, Las Vegas',
      description:
        'Responsive Utility exhibits at CES 2027, January 6–9, Venetian Expo, Eureka Park, French Pavilion. Hospital resilience, FlexinGrid® and energy intelligence.',
    },
    contact: {
      title: 'Contact',
      description:
        'Talk to Responsive Utility about energy management, critical infrastructure resilience or applied research partnerships.',
    },
    legal: {
      title: 'Legal notice',
      description: 'Legal notice for the Responsive Utility website: publisher, hosting, intellectual property and credits.',
    },
    privacy: {
      title: 'Privacy policy',
      description: 'How Responsive Utility processes personal data submitted through this website.',
    },
  },

  /* --------------------------------------------------------------------- HOME */
  home: {
    hero: {
      eyebrow: 'Predict. Optimize. Protect.',
      title: 'Turning energy data into actionable decisions.',
      lead:
        'Responsive Utility builds energy intelligence solutions for healthcare facilities, manufacturers, local authorities and building managers: understand consumption, anticipate stress and strengthen the resilience of critical infrastructure.',
      primary: 'Explore our solutions',
      secondary: 'Contact us',
      imageAlt: 'Glass facade of an office building lit up at night, floors visible through the windows',
      overlay: [
        { label: 'Facade', value: 'solar gains' },
        { label: 'Cooling plant', value: 'load' },
        { label: 'Grid', value: 'availability' },
      ],
    },
    ces: {
      eyebrow: 'CES 2027 · Las Vegas',
      title: 'Meet us at CES 2027.',
      text:
        'From January 6 to 9, 2027, Responsive Utility will be in Las Vegas to present its approach to hospital thermal and energy resilience, together with the FlexinGrid® research project.',
      facts: [
        { k: 'Dates', v: 'January 6–9, 2027' },
        { k: 'Venue', v: 'Venetian Expo, Eureka Park' },
        { k: 'Booth', v: 'French Pavilion, island 60400' },
      ],
      cta: 'Explore our CES 2027 pages',
      pastTitle: 'Looking back at CES 2027.',
      pastText:
        'From January 6 to 9, 2027, Responsive Utility presented its approach to hospital resilience and the FlexinGrid® project in Las Vegas.',
    },
    vision: {
      eyebrow: 'Vision',
      title: 'Energy has become a resilience issue.',
      p1:
        'More frequent heatwaves, grids under pressure, ageing equipment, tighter regulation: infrastructure operators now need to decide ahead of time. Cutting consumption is still essential. Anticipation has become just as important.',
      p2:
        'Responsive Utility combines data, scientific modelling and artificial intelligence to make the energy behaviour of a building, a site or a region readable, reveal its weak points and inform decisions, from day-to-day operations to long-term investment.',
      figure: '+4 °C',
      figureText:
        'This is the 2100 warming level France has adopted as its reference trajectory for adaptation in mainland France, in its third National Climate Change Adaptation Plan (PNACC-3, March 2025).',
      figureSource: 'French Ministry for the Ecological Transition',
      imageAlt: 'Paris rooftops in the mist, with the Eiffel Tower in the distance',
      compare: {
        title: 'Observing consumption is not the same as anticipating a risk',
        head: ['Energy monitoring dashboard', 'Responsive Utility'],
        rows: [
          ['Shows what a building consumed yesterday.', 'Simulates how it could behave next summer, in 2030 or in 2050.'],
          ['Flags an overrun once it has happened.', 'Identifies the zones and equipment likely to reach their limits first, and how soon.'],
          ['Compares sites with averages and benchmarks.', 'Models each building from its physics, calibrated on field measurements, with explicit uncertainty ranges.'],
          ['Leaves the investment decision open.', 'Tests each option in a digital twin before any money is committed.'],
        ] as [string, string][],
      },
    },
    approach: {
      eyebrow: 'Our approach',
      title: 'From data to decisions.',
      lead: 'One continuous thread links measurement, modelling and action. Each step makes the next one more reliable.',
      steps: [
        {
          k: 'Measure',
          title: 'Collect and unify',
          text: 'Multi-utility meters, sensors, building management systems, weather and grid data are brought together in one consistent data model.',
        },
        {
          k: 'Model',
          title: 'Understand and simulate',
          text: 'Physics-based models and digital twins reproduce the thermal and energy behaviour of buildings and their equipment.',
        },
        {
          k: 'Predict',
          title: 'Anticipate',
          text: 'Predictive AI estimates upcoming demand, flags drifts early and prepares stress scenarios.',
        },
        {
          k: 'Decide',
          title: 'Act with confidence',
          text: 'Operations, flexibility, maintenance, adaptation and investment priorities rest on explainable information.',
        },
      ],
      diagram: {
        sources: ['Meters', 'Sensors', 'BMS', 'Weather', 'Grid'],
        core: ['Digital twin', 'Predictive AI'],
        outputs: ['Operations', 'Flexibility', 'Maintenance', 'Investment'],
        label: 'Diagram: data sources feed a digital twin and predictive models, which inform four families of decisions.',
      },
    },
    health: {
      eyebrow: 'Healthcare and critical infrastructure',
      title: 'When heat puts hospitals under strain.',
      lead:
        'A hospital never stops. During extreme heat, cooling demand rises, technical equipment works harder and any weakness in the energy system weighs on the whole organization.',
      questions: [
        'How can a facility anticipate the impact of a heatwave on its energy needs?',
        'Which equipment will be under the most stress, and when?',
        'Where are the vulnerabilities, before a critical situation occurs?',
        'Which investments should come first to adapt the site for the long term?',
      ],
      mapAlt:
        'Land surface temperature map of Paris on the morning of July 1, 2025: dense districts appear in red, the Bois de Boulogne in blue',
      mapCaption:
        'Paris, July 1, 2025, 6:57 a.m., during the European heatwave: several city blocks already exceeded 27 °C at the surface before 7 a.m. Data: NASA/JPL-Caltech, ECOSTRESS instrument.',
      legendMin: '15 °C',
      legendMax: '28 °C',
      legendLabel: 'Surface temperature',
      cta: 'See our approach for healthcare facilities',
    },
    solutions: {
      eyebrow: 'Solutions',
      title: 'One technology core, seven fields of expertise.',
      lead:
        'Responsive Utility’s established activities, from energy monitoring to EV charging, are organized around a single core: energy data intelligence.',
    },
    sectors: {
      eyebrow: 'Sectors',
      title: 'Built for the people who run infrastructure.',
    },
    research: {
      eyebrow: 'Research & Innovation',
      title: 'A company grounded in research.',
      lead:
        'Responsive Utility develops its technology with university laboratories and industrial partners. This scientific standard translates into applied research projects designed to deliver transferable results.',
      imageAlt: 'Electronics laboratory with oscilloscopes and power supplies, researchers working in the background',
    },
    founder: {
      eyebrow: 'The company',
      title: 'Founded by Flavie Lorre.',
      text:
        'Flavie Lorre founded Responsive Utility on a simple conviction: the energy transition depends as much on data and operational control as on equipment. Committed to the Hauts-de-France region, she brings together SMEs, healthcare facilities, local authorities and academic teams around her projects.',
      quote:
        'In the energy transition, it is not always the resources that are missing. More often, it is vision, data… and control.',
      quoteSource: 'Flavie Lorre, article published on LinkedIn, May 2025 (translated from French)',
      award: 'Laureate of the Mariannes du Climat, Applied Research and Engineering category, awarded by SHE Changes Climate France.',
      cta: 'About the company',
    },
    news: {
      eyebrow: 'News',
      title: 'What’s next.',
      cta: 'All news',
    },
    contact: {
      eyebrow: 'Contact',
      title: 'Let’s talk about your infrastructure.',
      text:
        'A site to make more resilient, a property portfolio to manage, a research project to build: tell us about your context and we will get back to you for a first conversation.',
      primary: 'Write to the team',
    },
  },

  /* ---------------------------------------------------------------- SOLUTIONS */
  solutions: {
    hero: {
      eyebrow: 'Solutions',
      title: 'Energy intelligence, from measurement to anticipation.',
      lead:
        'Seven fields of expertise, one goal: give operators a clear view of their energy system and the means to act before constraints take over.',
    },
    items: [
      {
        id: 'supervision',
        title: 'Energy intelligence and monitoring',
        short: 'Multi-utility tracking, drift detection, dashboards to manage performance.',
        lead: 'The first step of any energy strategy: knowing exactly what is consumed, where, when and why.',
        points: [
          'Real-time monitoring of electricity, gas and water consumption',
          'Detection of waste and anomalies through advanced data analysis',
          'Centralized data across multiple buildings or sites',
          'Monthly reports and tailored dashboards for proactive energy management',
        ],
        image: 'switchboard',
        imageAlt: 'Technician working on an electrical panel fitted with modular circuit breakers',
      },
      {
        id: 'ia-predictive',
        title: 'Predictive artificial intelligence',
        short: 'Anticipate consumption, peak demand and cooling needs.',
        lead:
          'Predictive models turn consumption history, weather and usage patterns into forecasts that operations teams can act on.',
        points: [
          'Forecasting of energy consumption and peak power demand',
          'Anticipation of cooling demand during heatwaves',
          'Early detection of drifts and abnormal behaviour',
          'Scenario planning for operations and investment decisions',
        ],
        note: 'This work draws on academic collaborations, including the PE4A project, which brings together expertise in artificial intelligence and modelling.',
        image: 'nightLights',
        imageAlt: 'City lights around the Mediterranean photographed at night from the International Space Station',
      },
      {
        id: 'jumeaux-numeriques',
        title: 'Energy digital twins',
        short: 'Represent and simulate the thermal and energy behaviour of a site.',
        lead:
          'An energy digital twin reproduces a building, its zones and its equipment so that situations can be tested before they happen.',
        points: [
          'Model of the building, its zones and its technical systems',
          'Scenario simulation: extreme heat, grid disturbance, changing use',
          'Assessment of vulnerabilities and operating margins',
          'Comparison of investment options before any commitment',
        ],
        image: 'facadeWindows',
        imageAlt: 'Office building facade at night with windows glowing blue-green',
      },
      {
        id: 'flexibilite',
        title: 'Energy flexibility and renewables',
        short: 'Self-consumption, storage and flow control to integrate renewables.',
        lead:
          'Matching consumption to renewable output, smoothing loads and anticipating peaks: flexibility becomes a resource in its own right.',
        points: [
          'Solar self-consumption solutions for commercial and industrial buildings',
          'Energy demand modelling and strategic recommendations',
          'Storage and energy flow management to make the most of renewables',
          'Load control to smooth demand and reduce peaks',
        ],
        image: 'solar',
        imageAlt: 'Rows of photovoltaic panels under a clear sky',
      },
      {
        id: 'batiments-intelligents',
        title: 'Smart buildings and automation',
        short: 'BMS and BACS compliance, automation scenarios, equipment optimization.',
        lead: 'Building management systems connect analysis to action on the equipment itself.',
        points: [
          'Integration of building management systems (BMS)',
          'Equipment optimization and automated energy scenarios',
          'Compliance with French BACS regulations and the RE2020 standard',
        ],
        image: 'rooftopCooling',
        imageAlt: 'Air conditioning units installed on the roof of a contemporary building',
      },
      {
        id: 'mobilite-electrique',
        title: 'Electric mobility',
        short: 'Charging infrastructure sized and managed to limit grid impact.',
        lead:
          'EV charging changes a site’s demand profile. It needs to be designed together with the rest of the energy system.',
        points: [
          'Deployment of EV charging infrastructure for businesses and local authorities',
          'Optimized charging strategies to limit grid impact',
          'Support with funding and public grant applications',
        ],
        image: 'ev',
        imageAlt: 'Electric vehicle charging stations in a tree-lined car park',
      },
      {
        id: 'reglementaire',
        title: 'Regulatory support',
        short: 'Tertiary decree, BACS, public funding: secure compliance.',
        lead:
          'Obligations keep growing and changing. They can also become a lever to finance transformation.',
        points: [
          'Compliance with legal and regulatory obligations',
          'Showcasing your approach to partners and public institutions',
          'Easier access to public grants, subsidies and funding',
        ],
        image: 'rooftops',
        imageAlt: 'Elevated view of Parisian apartment buildings and their rooftops',
      },
    ],
    closing: {
      title: 'A need that doesn’t fit any box?',
      text: 'Most projects combine several of these building blocks. Let’s talk about your situation.',
    },
  },

  /* ------------------------------------------------------------------ SECTORS */
  sectors: {
    hero: {
      eyebrow: 'Sectors',
      title: 'Different infrastructure, the same need for reliability.',
      lead:
        'Responsive Utility works with organizations that run buildings and networks: wherever energy determines business continuity, cost control and climate adaptation.',
    },
    items: [
      {
        id: 'sante',
        title: 'Healthcare and critical infrastructure',
        short: 'Anticipate heat, understand equipment stress, prioritize adaptation.',
        challenge:
          'Hospitals, clinics and care homes run around the clock. In a prolonged heat wave, cooling demand rises just as chillers lose capacity, and operating rooms, imaging, pharmacies and server rooms each have strict temperature limits.',
        help: [
          'Ward-by-ward map of heat exposure and of the hours spent above agreed thresholds',
          'Check of chiller capacity and of what backup power actually keeps running',
          'Timeline of possible cascading failures between cooling, power, IT and care services',
        ],
        how: 'A physics-based digital twin of each building and its technical systems, calibrated on meter data and targeted measurements, is run through heat-wave and power-cut scenarios for today, 2030 and 2050.',
        benefits: ['Know which wards to protect first', 'Size cooling and backup power on evidence', 'Rank investments by risk reduced and by cost'],
        image: 'generator',
        imageAlt: 'Responsive Utility team members visiting a standby generator in a hospital technical room',
        offer: 'pe4aHealthcare',
        link: true,
      },
      {
        id: 'collectivites',
        title: 'Local authorities and regions',
        short: 'Prioritize public buildings and plan local energy.',
        challenge:
          'Schools, libraries, town halls and gyms were built for a cooler climate. Local authorities must decide which buildings to renovate first, keep children and staff safe in hot spells and plan local generation within tight budgets.',
        help: [
          'Ranking of public buildings by heat and energy vulnerability',
          'Comparison of quick operational fixes with renovation options',
          'Study of local solar, storage and demand flexibility at district scale',
        ],
        how: 'Existing data (bills, load curves, building records) is screened first; the priority buildings are then measured and modelled to compare options with their uncertainty ranges.',
        benefits: ['A defensible renovation order', 'Fewer closures and less discomfort in heat waves', 'Investment plans ready for public funding applications'],
        image: 'nightLights',
        imageAlt: 'Regions lit up at night, seen from space',
        offer: 'flexingrid',
        ces: 'cesCity',
      },
      {
        id: 'industrie',
        title: 'Industry and businesses',
        short: 'Secure capacity, control peaks, protect production.',
        challenge:
          'Electrifying processes, adding heat pumps or charging points can exceed a site’s grid connection. Production heat, building losses, ventilation and cooling are often mixed together in a single meter.',
        help: [
          'Separation of process energy from building losses and ventilation',
          'Grid capacity check before electrification projects',
          'Identification of loads that can be shifted or reduced during peaks',
        ],
        how: 'Load curves and sub-metering feed predictive models of demand and local generation; a digital twin tests operating schedules before they are applied on site.',
        benefits: ['Avoid or defer a costly connection upgrade', 'Lower peak demand without disrupting production', 'Prioritize insulation, ventilation and cooling works'],
        image: 'industry',
        imageAlt: 'Pipework and steel structures of an industrial plant',
        offer: 'flexingrid',
        ces: 'cesIndustry',
      },
      {
        id: 'energie',
        title: 'Energy and grids',
        short: 'Integrate renewables, use flexibility, optimize capacity.',
        challenge:
          'Local generation peaks at midday while demand peaks in the evening. Grid operators, energy producers and energy communities need to match the two without oversizing networks.',
        help: [
          'Hour-by-hour forecasts of demand and local renewable generation',
          'Flexibility potential of charging, heating, storage and industrial loads',
          'Comparison of flexibility with the cost of reinforcing capacity',
        ],
        how: 'Strategies are first tested on the Banque de l’énergie®, a research platform that emulates a low-voltage grid, then in site-specific digital twins.',
        benefits: ['Better use of locally produced energy', 'Capacity constraints addressed before reinforcement', 'Scenarios grounded in measured data'],
        image: 'pylon',
        imageAlt: 'High-voltage pylon against a dusk sky',
        offer: 'flexingrid',
      },
      {
        id: 'immobilier',
        title: 'Real estate and building managers',
        short: 'Increase asset value, meet obligations, reduce consumption.',
        challenge:
          'Owners and managers must balance energy performance, occupant comfort, regulatory obligations (tertiary decree, BACS decree) and the future value of their assets in a warmer climate.',
        help: [
          'Building management systems and BACS compliance',
          'Tertiary decree trajectory and indicator tracking',
          'Digital twins to compare renovation options and summer comfort',
        ],
        how: 'Monitoring data and calibrated building models are combined to test renovation and operating scenarios against current and future climate.',
        benefits: ['Compliance tracked over time', 'Renovation choices compared before works', 'Assets prepared for hotter summers'],
        image: 'rooftops',
        imageAlt: 'Residential buildings seen from above',
        offer: null,
      },
    ],
    healthLink: 'Read the hospital use case',
  },

  /* ------------------------------------------------------------- HEALTH PAGE */
  health: {
    hero: {
      eyebrow: 'Healthcare and critical infrastructure',
      title: 'Thermal and energy resilience for healthcare facilities.',
      lead:
        'Understand needs, measure equipment stress and assess vulnerabilities before a critical situation occurs: predictive AI and digital twins supporting hospital decision-making.',
      imageAlt: 'Contemporary healthcare building photographed from below at dusk',
    },
    context: {
      eyebrow: 'The challenge',
      title: 'Infrastructure that never stops, in a changing climate.',
      p1:
        'A hospital combines spaces with very different needs: wards, operating theatres, imaging, laboratories, plant rooms. All of them depend on heating, cooling, air handling and power systems that must run day and night.',
      p2:
        'Extreme heat combines several constraints at once: higher cooling demand, equipment pushed to its limits, a grid under greater strain. Anticipating them means understanding the building as a system.',
    },
    stakes: {
      eyebrow: 'What is at stake',
      title: 'Seven points of attention.',
      items: [
        { t: 'Heatwaves', d: 'More frequent and more intense episodes, to be factored into both operations and design.' },
        { t: 'Cooling demand', d: 'Needs that rise with outdoor temperature and occupancy.' },
        { t: 'Equipment stress', d: 'Chillers, air handling units and distribution networks pushed close to their limits.' },
        { t: 'Energy availability', d: 'A tighter grid during peaks, and backup systems that must be sized correctly.' },
        { t: 'Business continuity', d: 'Services that cannot be interrupted and need to be prioritized.' },
        { t: 'Infrastructure adaptation', d: 'Insulation, solar shading, cooling production: long-term structural choices.' },
        { t: 'Investment priorities', d: 'Constrained budgets that require targeting the most useful actions first.' },
      ],
    },
    twin: {
      eyebrow: 'Digital twin',
      title: 'Visualize a facility under stress.',
      lead:
        'This educational model shows how a digital twin connects a building, its technical systems and the grid. Pick a scenario to see how needs and points of attention change, qualitatively.',
      disclaimer:
        'Conceptual illustration for educational purposes. It uses no real data and is not a simulation tool.',
      scenariosLabel: 'Choose a scenario',
      scenarios: {
        normal: {
          label: 'Normal conditions',
          summary: 'The system runs within its nominal range. Data is used to fine-tune settings and plan maintenance.',
        },
        heat: {
          label: 'Extreme heat',
          summary: 'Solar gains and outdoor temperature drive cooling demand up. Chillers and air handling are under heavy load: the twin helps anticipate the critical hours.',
        },
        grid: {
          label: 'Grid disturbance',
          summary: 'Grid supply becomes uncertain. The twin helps identify priority loads and the role of backup generation and storage.',
        },
      },
      indicatorsLabel: 'Qualitative indicators',
      indicators: {
        cooling: 'Cooling demand',
        equipment: 'Equipment stress',
        grid: 'Grid dependency',
        margin: 'Anticipation margin',
      },
      levels: ['Low', 'Moderate', 'High', 'Critical'],
      hotspotsLabel: 'Modelled elements',
      hotspots: {
        envelope: { t: 'Building envelope', d: 'Facades, glazing and roof determine solar gains and how quickly the building heats up.' },
        chillers: { t: 'Cooling plant', d: 'Rooftop chillers supply chilled water. Their efficiency drops as outdoor temperature rises.' },
        ahu: { t: 'Air handling', d: 'Air handling units provide fresh air, filtration and cooling for sensitive areas.' },
        care: { t: 'Care areas', d: 'Operating theatres, intensive care and wards have different temperature requirements that must be prioritized.' },
        pv: { t: 'Solar generation', d: 'Photovoltaic panels reduce grid draw during sunny hours, which are often the hottest.' },
        storage: { t: 'Storage and backup', d: 'Batteries and generators take over priority loads if the grid fails.' },
        grid: { t: 'Grid connection', d: 'The substation connects the facility to the public grid, whose availability varies during peaks.' },
      },
    },
    approach: {
      eyebrow: 'Method',
      title: 'Understand, model, anticipate, decide.',
      steps: [
        { k: 'Understand', d: 'Inventory of uses, equipment and available data. Analysis of consumption and its sensitivity to weather.' },
        { k: 'Model', d: 'A thermal and energy digital twin of the site, calibrated on its real data.' },
        { k: 'Anticipate', d: 'Simulation of heat and grid stress scenarios. Identification of the most exposed equipment and zones.' },
        { k: 'Decide', d: 'Prioritized operational actions and adaptation investments, with arguments that can be shared with management.' },
      ],
    },
    commitment: {
      title: 'What our tools do, and what they do not claim to do.',
      text:
        'Our analyses inform the decisions of technical and executive teams. On their own they do not guarantee continuity of care, and they do not replace existing continuity plans or the regulatory obligations of healthcare facilities.',
    },
    cta: {
      title: 'Assess the resilience of your facility.',
      text: 'Technical directors, hospital executives, hospital groups: let’s discuss your context.',
      button: 'Get in touch',
    },
  },

  /* ----------------------------------------------------------------- RESEARCH */
  research: {
    hero: {
      eyebrow: 'Research & Innovation',
      title: 'Applied research as a driving force.',
      lead:
        'Responsive Utility builds its technology with university laboratories and industrial partners. Every project aims for concrete results that infrastructure operators can put to use.',
    },
    principles: [
      { t: 'Multidisciplinary', d: 'Energy, artificial intelligence, cybersecurity, social sciences and law: energy challenges are treated as systems.' },
      { t: 'Regional roots', d: 'Hauts-de-France as a demonstration region, with the ambition of solutions that can be replicated elsewhere.' },
      { t: 'Transparency', d: 'Projects are presented at their actual stage of maturity: research, development or deployment.' },
    ],
    projects: {
      pe4a: {
        name: 'PE4A',
        full: 'Positive Energy For All',
        status: 'Public-private applied research',
        text:
          'A project between Responsive Utility and Université de Picardie Jules Verne, officially launched on October 13, 2025. It brings together four research units around regional energy autonomy and resilience. Within PE4A Santé, the laboratory works with CHU Amiens-Picardie on the thermal and energy resilience of hospitals.',
        cta: 'Discover PE4A',
      },
      flexingrid: {
        name: 'FlexinGrid®',
        full: 'Energy flexibility and grid capacity',
        status: 'EU-funded R&D program',
        text:
          'Led by Responsive Utility with Gazelec and Université de Picardie Jules Verne, with ERDF support, FlexinGrid® studies how sites and local grids can match demand to renewable production and to the capacity available: forecasting, peak reduction and load shifting, tested in digital twins before deployment. The program underpins the FlexinGrid® energy flexibility and capacity stress test.',
        cta: 'Discover FlexinGrid®',
        ces: 'Presented at CES 2027.',
        imageAlt: 'High-voltage transmission towers against a dusk sky',
      },
      powerlost: {
        name: 'PowerLost',
        full: 'Detecting and analysing energy losses',
        status: 'R&D project',
        text:
          'PowerLost aims to identify energy losses on electricity networks. The project combines advanced modelling, smart sensors and artificial intelligence to detect anomalies and guide corrective action. It is carried out with industrial and academic partners.',
        imageAlt: 'High-voltage substation equipment: insulators, disconnectors and steel structures',
      },
      bank: {
        name: 'Banque de l’énergie®',
        full: 'Energy data and grid emulation platform',
        status: 'Research platform',
        text:
          'A cockpit that unifies the energy data of a connected network, integrates renewables and storage, unlocks flexibility and anticipates peaks through modelling. As a research platform, it emulates a low-voltage electrical grid so that energy management strategies can be tested before they reach a site. It builds on the VERTPOM smart grid demonstrator, and GridFlow, which coordinates generation, demand and storage, is built on it.',
        cta: 'Discover the Banque de l’énergie®',
      },
    },
    partnersTitle: 'Scientific environment',
    partnersText:
      'Responsive Utility’s projects involve Université de Picardie Jules Verne and its LTI, MIS, CURAPP-ESS and CRP-CPO research units, as part of the PE4A project. PE4A Santé involves CHU Amiens-Picardie, and the FlexinGrid® program involves Gazelec. The research is supported by the Hauts-de-France Region and co-funded by the European Union (ERDF).',
  },

  pe4a: {
    hero: {
      eyebrow: 'Research & Innovation · PE4A',
      title: 'PE4A, Positive Energy For All.',
      lead:
        'A public-private applied research project created by Université de Picardie Jules Verne and Responsive Utility, dedicated to regional energy autonomy.',
    },
    facts: [
      { k: 'Official launch', v: 'October 13, 2025, Logis du Roy, Amiens (France)' },
      { k: 'Partners', v: 'Université de Picardie Jules Verne and Responsive Utility' },
      { k: 'Scientific lead', v: 'Prof. Humberto Henao, Laboratory of Innovative Technologies (LTI)' },
      { k: 'Support', v: 'Hauts-de-France Region (EMILE call for projects) and ERDF co-funding' },
    ],
    objective: {
      title: 'Making Hauts-de-France a demonstration region for energy resilience.',
      text:
        'PE4A develops concrete, replicable solutions that can be transferred quickly to the local economy. The project is part of the regional smart specialization strategy (S3).',
    },
    units: {
      title: 'Four research units, one systemic approach.',
      lead: 'The alliance combines expertise in artificial intelligence, cybersecurity, sociology, law and modelling.',
      items: [
        { k: 'LTI', t: 'Laboratory of Innovative Technologies', d: 'Scientific lead of the project.' },
        { k: 'MIS', t: 'Modelling, Information and Systems', d: 'Modelling and information systems.' },
        { k: 'CURAPP-ESS', t: 'University Research Centre on Public Action and Politics', d: 'Public action and social dimensions.' },
        { k: 'CRP-CPO', t: 'Psychology Research Centre: Cognition, Psyche and Organization', d: 'Behaviour, cognition and organizations.' },
      ],
    },
    why: {
      title: 'Why a public-private partnership?',
      text:
        'Pairing a company with a university puts research to the test of real-world constraints, and turns results more quickly into solutions that local stakeholders can use.',
    },
    source: 'Source: Université de Picardie Jules Verne, announcement of the PE4A project launch (in French).',
    imageAlt: 'Researchers in an electronics laboratory equipped with oscilloscopes',
  },

  energyBank: {
    hero: {
      eyebrow: 'Research & Innovation · Platform',
      title: 'Banque de l’énergie®.',
      lead:
        'The “Energy Bank”: a platform to centralize and use the energy data of a connected network, helping regions become more sober and more resilient.',
    },
    what: {
      title: 'An operational cockpit for a region’s energy.',
      text:
        'The Banque de l’énergie® unifies data, integrates renewables and storage, unlocks flexibility and relies on modelling and prediction to anticipate peaks, smooth loads and maximize self-consumption.',
      functions: [
        { t: 'Unify', d: 'Bring consumption and generation data together in a single data model.' },
        { t: 'Integrate', d: 'Take renewable generation and storage capacity into account.' },
        { t: 'Unlock', d: 'Identify and mobilize demand-side flexibility.' },
        { t: 'Anticipate', d: 'Model and predict to prepare for peaks and smooth loads.' },
      ],
    },
    origin: {
      title: 'Building on VERTPOM.',
      text:
        'VERTPOM is a smart grid demonstrator led by the network operator Gazélec de Péronne, launched in September 2018 and listed by the French Energy Regulatory Commission (CRE). Its goal: help the region become energy-positive, using a tool called the Banque de l’Énergie, based on electricity, gas and water consumption data.',
      points: [
        'Deployment of smart multi-utility meters (electricity, gas, water)',
        'Information system architecture to collect and store data securely',
        'Algorithms to improve network management',
        'Services for users, from consumption tracking to the management of municipal buildings and street lighting',
      ],
      source: 'Source: CRE, VERTPOM smart grid demonstrator fact sheet (in French).',
    },
    status: {
      title: 'Where does the platform stand?',
      text:
        'The Banque de l’énergie® is under development. The visuals on this page are conceptual diagrams: they do not depict the platform’s interface.',
    },
    diagramLabel:
      'Conceptual diagram: meters, renewable generation, storage and buildings feed the platform, which returns actions to anticipate peaks, smooth loads and increase self-consumption.',
    diagram: {
      inputs: ['Multi-utility meters', 'Solar generation', 'Storage', 'Buildings'],
      core: 'Banque de l’énergie®',
      outputs: ['Anticipate peaks', 'Smooth loads', 'Maximize self-consumption'],
    },
  },

  /* -------------------------------------------------------------------- ABOUT */
  about: {
    hero: {
      eyebrow: 'About',
      title: 'A French deeptech company serving infrastructure.',
      lead:
        'Responsive Utility builds energy intelligence solutions to better understand, anticipate and optimize consumption while strengthening the resilience of buildings and networks.',
      imageAlt: 'Europe, Africa and the Middle East at night seen from space, with illuminated cities',
    },
    mission: {
      eyebrow: 'Mission',
      title: 'Make energy readable, so it can be managed.',
      p1:
        'For several years, Responsive Utility has supported businesses and local authorities with energy optimization, consumption monitoring and regulatory compliance.',
      p2:
        'Its approach, both scientific and pragmatic, relies on data analysis, predictive models and artificial intelligence, developed with university laboratories specialized in energy networks. It now extends to digital twins and to the resilience of critical infrastructure in a changing climate.',
    },
    values: [
      { t: 'Scientific rigour', d: 'Models grounded in building physics and academic research.' },
      { t: 'Pragmatism', d: 'Tools designed for operations teams and their day-to-day constraints.' },
      { t: 'Honesty', d: 'Results presented for what they are, with no promise of unproven performance.' },
    ],
    founder: {
      eyebrow: 'Founder',
      name: 'Flavie Lorre',
      role: 'Founder and CEO of Responsive Utility',
      p1:
        'Committed to the energy transition in the Hauts-de-France region, Flavie Lorre founded Responsive Utility, a venture that brings together SMEs, healthcare facilities, public authorities and academic teams to accelerate energy sobriety, resilience and inclusion.',
      p2:
        'From Amiens, she is developing the Banque de l’énergie® and has committed Responsive Utility, alongside Université de Picardie Jules Verne, to the PE4A applied research project.',
      p3:
        'Before founding the company, she spent about twenty years at Sanofi in finance roles, including controlling and internal audit. She has been an independent director of LNA Santé, a French healthcare group, since 2017, and chaired the Audencia Alumni board from 2018 to 2025. She is a graduate of Audencia and has also studied at École Polytechnique.',
      award: {
        title: 'Mariannes du Climat',
        text: 'Laureate in the Applied Research and Engineering category, an award presented by SHE Changes Climate France.',
      },
      linkedin: 'LinkedIn profile',
    },
    milestones: {
      title: 'Milestones',
      items: [
        { d: 'Sept. 2018', t: 'Launch of the VERTPOM demonstrator, whose ambition the Banque de l’énergie® carries forward.' },
        { d: 'Oct. 2025', t: 'Official launch of the PE4A research project with Université de Picardie Jules Verne.' },
        { d: '2025', t: 'Flavie Lorre named a laureate of the Mariannes du Climat, Applied Research and Engineering category.' },
        { d: 'Jan. 2027', t: 'Exhibiting at CES in Las Vegas, Eureka Park, French Pavilion.' },
      ],
    },
  },

  /* --------------------------------------------------------------------- NEWS */
  news: {
    hero: {
      eyebrow: 'News',
      title: 'News and articles.',
      lead: 'Key milestones for Responsive Utility and articles by its founder.',
    },
    itemsTitle: 'News',
    postsTitle: 'Articles by Flavie Lorre',
    postsLead: 'Analyses published on LinkedIn (in French) on energy policy and climate adaptation.',
    items: [
      {
        id: 'ces-2027',
        date: '2027-01-06',
        published: '2026-12-23',
        dateLabel: 'January 6–9, 2027',
        tag: 'Event',
        title: 'Responsive Utility exhibits at CES 2027 in Las Vegas',
        text: 'On the French Pavilion in Eureka Park, Responsive Utility presents PE4A® Healthcare, its energy and thermal stress test for hospitals, FlexinGrid®, and the Heat Check demo.',
        body: 'The company appears in the official CES 2027 exhibitor list under island 60400, the French Pavilion organized by Business France in Eureka Park (Venetian Expo, Hall G). Visitors can see how predictive AI and physics-based digital twins show which hospital wards would overheat first in a prolonged heat wave, and how a site can adapt its electricity demand to local generation.',
        image: 'demo',
        imageAlt: 'A Responsive Utility engineer presents Heat Check on a large screen to an audience',
        source: { label: 'CES 2027 exhibitor list', href: 'https://exhibitors.ces.tech/8_0/exhibitor/exhibitor-list.cfm' },
        link: 'ces',
        linkLabel: 'Visit our CES 2027 pages',
      },
      {
        id: 'vivatech-2026',
        date: '2026-06-17',
        published: '2026-06-17',
        dateLabel: 'June 17–20, 2026',
        tag: 'Event',
        title: 'At VivaTech 2026 with the WEConnect International delegation',
        text: 'Responsive Utility joined the delegation of women-led companies supported by WEConnect International in Europe at VivaTech in Paris.',
        body: 'The company used the event to present its work on predictive AI for energy management, demand flexibility and decarbonization, and to meet industrial partners and organizations interested in pilot sites.',
        image: null,
        imageAlt: '',
        source: { label: 'Responsive Utility on LinkedIn', href: 'https://www.linkedin.com/company/responsive-utility/posts/' },
        link: 'flexingrid',
        linkLabel: 'Discover FlexinGrid®',
      },
      {
        id: 'pe4a-launch',
        date: '2025-10-13',
        published: '2025-10-13',
        dateLabel: 'October 13, 2025',
        tag: 'Research',
        title: 'Official launch of the PE4A joint research project',
        text: 'Université de Picardie Jules Verne and Responsive Utility launched PE4A, Positive Energy For All, at the Logis du Roy in Amiens.',
        body: 'PE4A is a public-private applied research project on regional energy autonomy. It brings together four UPJV research units (LTI, MIS, CURAPP-ESS and CRP-CPO) and Responsive Utility in a joint laboratory, under the scientific leadership of Professor Humberto Henao. It is supported by the Hauts-de-France Region and co-funded by the European Regional Development Fund.',
        image: 'teamLab',
        imageAlt: 'The Responsive Utility and UPJV research team in a laboratory, next to power-electronics cabinets',
        source: { label: 'Université de Picardie Jules Verne', href: 'https://www.u-picardie.fr/agenda/lancement-projet-pe4a-positive-energy-all' },
        link: 'pe4a',
        linkLabel: 'About PE4A',
      },
      {
        id: 'mariannes-2025',
        date: '2025-10-06',
        published: '2025-10-06',
        dateLabel: 'October 6, 2025',
        tag: 'Award',
        title: 'Flavie Lorre among the first laureates of the Mariannes du Climat',
        text: 'SHE Changes Climate France named Flavie Lorre a laureate in the Applied Research and Engineering category of the first Mariannes du Climat.',
        body: 'The award, supported by the French Ministry for Ecological Transition and ADEME, recognizes women working on climate solutions. The jury highlighted the Banque de l’énergie®, the platform Responsive Utility develops in Amiens to bring together the energy data of a connected network.',
        image: null,
        imageAlt: '',
        source: { label: 'French Ministry for Ecological Transition', href: 'https://www.ecologie.gouv.fr/actualites/mariannes-du-climat-2025' },
        link: 'about',
        linkLabel: 'About the company',
      },
    ],
    posts: [
      {
        date: '2025-05-09',
        dateLabel: 'May 2025',
        title: 'The energy transition is not always short of resources',
        text: 'Vision, data and operational control, based on the March 2025 report of France’s General Secretariat for Ecological Planning.',
        href: 'https://www.linkedin.com/posts/flavielorre_%F0%9D%90%93%F0%9D%90%AB%F0%9D%90%9A%F0%9D%90%A7%F0%9D%90%AC%F0%9D%90%A2%F0%9D%90%AD%F0%9D%90%A2%F0%9D%90%A8%F0%9D%90%A7-%F0%9D%90%9E%F0%9D%90%A7%F0%9D%90%9E%F0%9D%90%AB%F0%9D%90%A0%F0%9D%90%9E%F0%9D%90%AD%F0%9D%90%A2%F0%9D%90%AA-activity-7326482310546055168-mlfG',
      },
      {
        date: '2025-03-19',
        dateLabel: 'March 2025',
        title: '+4 °C by 2100: time to adapt',
        text: 'What the trajectory adopted by France’s PNACC-3 means for buildings and infrastructure.',
        href: 'https://www.linkedin.com/posts/flavielorre_%F0%9D%9F%92%F0%9D%90%82-%F0%9D%90%9E%F0%9D%90%A7-%F0%9D%9F%90%F0%9D%9F%8F%F0%9D%9F%8E%F0%9D%9F%8E-%F0%9D%90%8E%F0%9D%90%A7-%F0%9D%90%AC%F0%9D%90%9A%F0%9D%90%9D%F0%9D%90%9A%F0%9D%90%A9%F0%9D%90%AD%F0%9D%90%9E-activity-7308019514904854528-fHlz',
      },
      {
        date: '2025-03-17',
        dateLabel: 'March 2025',
        title: 'Manufacturing in France without suffering constraints or soaring costs',
        text: 'Energy flexibility makes it possible to match consumption to renewable generation.',
        href: 'https://www.linkedin.com/posts/flavielorre_globalindustrie-industrie-transition-activity-7307443998321766400-8ZJa',
      },
    ],
  },


  /* ------------------------------------------------------------------ CONTACT */
  contact: {
    hero: {
      eyebrow: 'Contact',
      title: 'Let’s talk about your project.',
      lead: 'Tell us about your context. We will get back to you for a first, no-commitment conversation.',
    },
    direct: {
      title: 'Direct contact',
      email: 'Email',
      linkedin: 'LinkedIn',
      linkedinText: 'Follow Responsive Utility',
    },
    formTitle: 'Contact form',
    privacyNote:
      'Your information is used only to handle your request. It is never sold or used for advertising.',
  },

  /* -------------------------------------------------------------------- LEGAL */
  legal: {
    title: 'Legal notice',
    sections: [
      {
        h: 'Publisher',
        p: [
          'Responsive Utility, a French simplified joint-stock company (SAS).',
          'SIREN: 908 027 345.',
          'Registered office and registration details: available in the French government business directory.',
          'Publication director: Flavie Lorre.',
        ],
        link: { label: 'Responsive Utility in the French business directory', href: 'https://annuaire-entreprises.data.gouv.fr/entreprise/908027345' },
      },
      {
        h: 'Hosting',
        p: ['Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, United States.', 'vercel.com'],
      },
      {
        h: 'Intellectual property',
        p: [
          'The text, visual identity, diagrams and original illustrations on this website are the property of Responsive Utility. Reproduction without permission is prohibited.',
          'Banque de l’énergie® is a registered trademark. Third-party names and trademarks belong to their respective owners. Their mention does not imply a partnership unless stated otherwise.',
        ],
      },
      {
        h: 'Personal data',
        p: ['The processing of data submitted through the contact form is described in the privacy policy.'],
      },
    ],
    creditsTitle: 'Photo credits',
    creditsText:
      'Photographs from the Pexels image library (Pexels license, commercial use permitted) and from NASA (public domain images, used without NASA endorsement). Diagrams and visualizations are original creations. Full source details are listed in the ASSETS.md file of the website repository.',
  },

  privacy: {
    title: 'Privacy policy',
    updated: 'Last updated: December 2026',
    sections: [
      {
        h: 'Data controller',
        p: ['Responsive Utility SAS (SIREN 908 027 345). Contact: flavielorre@responsiveutility.com.'],
      },
      {
        h: 'Data collected',
        p: [
          'Through the contact form: full name, organization, work email, sector, subject and message content.',
          'No data is collected without your knowledge. This website uses no advertising cookies, no audience measurement tools and no third-party trackers. Fonts are hosted on the website itself.',
        ],
      },
      {
        h: 'Purpose and legal basis',
        p: [
          'To answer your request and follow up on the resulting relationship. Processing is based on the consent you give when submitting the form, and on Responsive Utility’s legitimate interest in responding to the enquiries it receives.',
        ],
      },
      {
        h: 'Retention period',
        p: ['Data is kept for three years from the last exchange, then deleted.'],
      },
      {
        h: 'Recipients',
        p: [
          'Data is intended for Responsive Utility. When the form is connected to an email delivery service, that provider acts as a processor, solely to deliver the message.',
        ],
      },
      {
        h: 'Your rights',
        p: [
          'You have the right to access, rectify, erase, restrict, object to and port your data. To exercise these rights, write to flavielorre@responsiveutility.com.',
          'You may also lodge a complaint with the French data protection authority, the CNIL (cnil.fr).',
        ],
      },
    ],
  },
};
