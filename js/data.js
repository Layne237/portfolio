export const site = {
  name: 'Song Martin Ariel Eudes',
  shortName: 'Song Martin',
  title: 'Full-Stack & Mobile Developer · Cloud & Security',
  positioning: 'Full-stack & mobile developer building secure, cloud-ready products for Africa.',
  description: 'Portfolio of Song Martin Ariel Eudes: Flutter and web products, AI hackathon work, cloud and security labs, and a clear record of roles and results.',
  url: 'https://songmartin.vercel.app',
  location: 'Douala, Cameroon · open to remote',
  email: 'martinsong564@gmail.com',
  formEmail: 'laynemartin564@gmail.com',
  github: 'https://github.com/Layne237',
  linkedin: 'https://www.linkedin.com/in/martin-song-5356193a0/',
  cv: 'assets/cv/Song-Martin-CV.pdf',
  web3formsKey: '',
  roles: [
    'Full-stack developer',
    'Mobile developer',
    'Cloud & security builder',
    'Building products for Africa'
  ],
  about:
    'I am Song Martin Ariel Eudes, a final-year B.Tech computer science student at IUC Douala and a full-stack and mobile developer with a cloud and security edge. I build with Flutter, React, Next.js and Python, from TNET TRACK, an internship app defended in November 2026, to FloodSight at NASA Space Apps and TourisKam AI at MINTOUL JMT2026. I also work on infrastructure through Docker, NGINX, AWS EC2 and Wazuh labs. Alongside BioLoop Africa, I have led small teams and documented deployments without overstating my role. Open to internships, freelance work and hackathon teams, remote or in Douala.',
  stats: [
    { value: 30, suffix: '+', label: 'Projects built' },
    { value: 3, suffix: '', label: 'Contests entered' },
    { value: 2, suffix: '', label: 'Teams led' },
    { value: 20, suffix: '+', label: 'Technologies used' }
  ]
};

export const filters = [
  { id: 'all', label: 'All' },
  { id: 'web', label: 'Web' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'cloud', label: 'Cloud & Security' },
  { id: 'ai', label: 'AI' },
  { id: 'hackathon', label: 'Hackathon' }
];

export const projects = [
  {
    id: 'tnet-track',
    title: 'TNET TRACK',
    pitch: 'Internship app for field operations at THE NET.',
    problem: 'Field information was spread across manual tracking, so the internship needed one clear mobile workflow.',
    role: 'Intern developer, THE NET',
    team: null,
    stack: ['Flutter', 'Dart', 'Riverpod', 'Firebase'],
    features: ['Mobile tracking interface', 'Riverpod state management', 'Firebase-backed records', 'Defended 21 Nov 2026'],
    categories: ['mobile'],
    status: 'In progress · defended 21 Nov 2026',
    statusType: 'progress',
    featured: true,
    repo: null,
    demo: null,
    images: [],
    art: 'art-mobile',
    glyph: 'TT'
  },
  {
    id: 'floodsight',
    title: 'FloodSight',
    pitch: 'NASA Space Apps concept for flood monitoring with NISAR SAR data.',
    problem: 'Satellite risk signals need a straightforward pipeline before response teams can act on them.',
    role: 'Member 2 — data pipeline, Lions Roar Labs',
    team: '5 members',
    stack: ['Python', 'NISAR SAR data', 'Git'],
    features: ['Ingested SAR data inputs', 'Prepared data for analysis', 'Collaborated through Git', 'Submitted to NASA Space Apps 2026'],
    categories: ['hackathon', 'ai'],
    status: 'Submitted · NASA Space Apps 2026',
    statusType: 'submitted',
    featured: true,
    repo: 'https://github.com/ESPRITJOKER/canary_flood',
    demo: null,
    images: [],
    art: 'art-ai',
    glyph: 'FS'
  },
  {
    id: 'touriskam-ai',
    title: 'TourisKam AI',
    pitch: 'WhatsApp travel assistant prototype backed by retrieval and a Supabase knowledge base.',
    problem: 'Visitors ask practical questions across many sources; a conversational helper keeps the answer in one place.',
    role: 'Supabase / database track',
    team: '4 members',
    stack: ['WhatsApp', 'RAG', 'LLM', 'Supabase'],
    features: ['Built the knowledge base track', 'Connected retrieval to answers', 'Worked in a four-member team', 'Submitted to MINTOUL JMT2026'],
    categories: ['ai', 'web'],
    status: 'Submitted · MINTOUL JMT2026',
    statusType: 'submitted',
    featured: true,
    repo: 'https://github.com/ESPRITJOKER/TourisKam-AI-',
    demo: null,
    images: [],
    art: 'art-ai',
    glyph: 'TK'
  },
  {
    id: 'cloud-idps',
    title: 'Cloud IDPS',
    pitch: 'Intrusion detection prototype with encrypted coordination and Django services.',
    problem: 'A lab environment was needed to study detection events and secure service-to-service exchange.',
    role: 'Member 1 — infrastructure, DevOps and integration',
    team: 'Team size not disclosed',
    stack: ['Python', 'Django', 'Diffie-Hellman', 'AWS', 'Codespaces'],
    features: ['Built cloud infrastructure', 'Integrated detection services', 'Applied key exchange', 'Implemented prototype; deployment unconfirmed'],
    categories: ['cloud', 'web'],
    status: 'Implemented · deployment unconfirmed',
    statusType: 'progress',
    featured: true,
    repo: 'https://github.com/Layne237/cloud-idps',
    demo: null,
    images: [],
    art: 'art-cloud',
    glyph: 'CI'
  },
  {
    id: 'campuspulse',
    title: 'CampusPulse',
    pitch: 'Campus events and community web app built with React and Supabase.',
    problem: 'Student teams needed a single place to coordinate events and share updates.',
    role: 'Team lead',
    team: '5 members',
    stack: ['React', 'Supabase'],
    features: ['Led a five-member team', 'Built phase 1 of the app', 'Used Supabase for data', 'Presented to a positive jury'],
    categories: ['web'],
    status: 'Phase 1 presented · positive jury feedback',
    statusType: 'completed',
    featured: true,
    repo: null,
    demo: null,
    images: [],
    art: 'art-web',
    glyph: 'CP'
  },
  {
    id: 'osec',
    title: 'OSEC',
    pitch: 'Mobile product prototype built with Flutter and Supabase.',
    problem: 'The team needed a testable mobile shell with managed application data.',
    role: 'Mobile developer',
    team: '4 members',
    stack: ['Flutter', 'Supabase'],
    features: ['Mobile UI in Flutter', 'Supabase data integration', 'Worked in a four-member team', 'Active development'],
    categories: ['mobile'],
    status: 'In progress',
    statusType: 'progress',
    featured: true,
    repo: 'https://github.com/Layne237/osec',
    demo: null,
    images: [],
    art: 'art-mobile',
    glyph: 'OS'
  },
  {
    id: 'fin-bank-pro',
    title: 'FIN-BANK-PRO',
    pitch: 'Android banking prototype using MVVM and Retrofit.',
    problem: 'A structured mobile client was needed to explore remote data flows in a banking context.',
    role: 'Not disclosed',
    team: null,
    stack: ['Java', 'Android', 'MVVM', 'Retrofit', 'Supabase/PostgreSQL'],
    features: ['Android client', 'MVVM architecture', 'Retrofit API layer', 'Database-backed records'],
    categories: ['mobile'],
    status: 'Private',
    statusType: 'private',
    featured: true,
    repo: null,
    demo: null,
    images: [],
    art: 'art-mobile',
    glyph: 'FB'
  },
  {
    id: 'pij-case-study',
    title: 'PIJ — platform case study',
    pitch: 'Production support case study on a Next.js platform with Supabase Edge Functions.',
    problem: 'A live platform needed careful debugging and clear documentation without exposing private code.',
    role: 'Debugging and documentation, DevLift',
    team: null,
    stack: ['Next.js', 'Supabase Edge Functions', 'Vercel'],
    features: ['Traced production issues', 'Documented fixes and flows', 'Worked with edge functions', 'Live in production'],
    categories: ['web', 'case-study'],
    status: 'Live in production · private code',
    statusType: 'private',
    featured: true,
    repo: null,
    demo: null,
    images: [],
    art: 'art-web',
    glyph: 'PI'
  },
  {
    id: 'home-service-platform',
    title: 'Home Service Platform',
    pitch: 'Service booking platform built with a PHP MVC structure and MySQL.',
    problem: 'Customers and providers needed a simple way to publish and book home services.',
    role: 'Not disclosed',
    team: null,
    stack: ['PHP', 'MVC', 'MySQL'],
    features: ['Service listings', 'Booking flow', 'MySQL records'],
    categories: ['web'],
    status: 'Completed',
    statusType: 'completed',
    featured: false,
    repo: null,
    demo: null,
    images: [],
    art: 'art-web',
    glyph: 'HS'
  },
  {
    id: 'school-event-dispenser',
    title: 'School Event Information Dispenser',
    pitch: 'React Native app for distributing school event information.',
    problem: 'Event updates were hard to find, so the app gives students one place to check them.',
    role: 'Not disclosed',
    team: null,
    stack: ['React Native', 'Supabase'],
    features: ['Event feed', 'Mobile interface', 'Supabase data'],
    categories: ['mobile'],
    status: 'Completed',
    statusType: 'completed',
    featured: false,
    repo: null,
    demo: null,
    images: [],
    art: 'art-mobile',
    glyph: 'SE'
  },
  {
    id: 'studentmanager',
    title: 'StudentManager',
    pitch: 'Student records API backed by MySQL on AWS RDS.',
    problem: 'Student data needed a structured API with a managed database.',
    role: 'Not disclosed',
    team: null,
    stack: ['Node.js', 'MySQL', 'AWS RDS'],
    features: ['REST API', 'Student records', 'Managed RDS database'],
    categories: ['web', 'cloud'],
    status: 'Completed',
    statusType: 'completed',
    featured: false,
    repo: null,
    demo: null,
    images: [],
    art: 'art-cloud',
    glyph: 'SM'
  },
  {
    id: 'agt-todo',
    title: 'AGT-TODO',
    pitch: 'Lightweight task manager built with vanilla JavaScript.',
    problem: 'A small, dependency-free tool for keeping track of daily tasks.',
    role: 'Not disclosed',
    team: null,
    stack: ['JavaScript', 'HTML5', 'CSS3'],
    features: ['Task list', 'Local state', 'No build step'],
    categories: ['web'],
    status: 'Completed',
    statusType: 'completed',
    featured: false,
    repo: null,
    demo: null,
    images: [],
    art: 'art-web',
    glyph: 'AG'
  },
  {
    id: 'snake-beat-game',
    title: 'Snake Beat Game',
    pitch: 'Browser game experiment using Node.js and the Gemini API.',
    problem: 'Explore how generated content can change a familiar arcade loop.',
    role: 'Not disclosed',
    team: null,
    stack: ['Node.js', 'Gemini API'],
    features: ['Snake-style gameplay', 'API-driven content', 'Browser delivery'],
    categories: ['web', 'ai'],
    status: 'Completed',
    statusType: 'completed',
    featured: false,
    repo: null,
    demo: null,
    images: [],
    art: 'art-ai',
    glyph: 'SB'
  },
  {
    id: 'devops-9-marketplace',
    title: 'DevOps 9 — Farmer–Buyer Marketplace',
    pitch: 'Concept for a direct marketplace connecting farmers and buyers.',
    problem: 'Producers and buyers need a clearer route to agree on supply and price.',
    role: 'Team lead',
    team: 'Small team',
    stack: ['Product design', 'Market research'],
    features: ['Concept definition', 'Team coordination', 'Jury presentation'],
    categories: ['web', 'case-study'],
    status: 'Concept',
    statusType: 'concept',
    featured: false,
    repo: null,
    demo: null,
    images: [],
    art: 'art-web',
    glyph: 'D9'
  },
  {
    id: 'lefax',
    title: 'Lefax',
    pitch: 'AI exam-preparation product delivered as a stakeholder project.',
    problem: 'Students need focused practice material before exams.',
    role: 'Delivery stakeholder',
    team: null,
    stack: ['AI', 'Product delivery'],
    features: ['Exam preparation scope', 'Stakeholder delivery', 'Product review'],
    categories: ['ai', 'case-study'],
    status: 'Delivered',
    statusType: 'completed',
    featured: false,
    repo: null,
    demo: null,
    images: [],
    art: 'art-ai',
    glyph: 'LX'
  },
  {
    id: 'verix',
    title: 'Verix',
    pitch: 'AI impact verification concept at the design stage.',
    problem: 'Claims about AI impact need a clearer verification process.',
    role: 'Not disclosed',
    team: null,
    stack: ['AI', 'Product design'],
    features: ['Verification workflow', 'Design stage', 'Impact criteria'],
    categories: ['ai', 'case-study'],
    status: 'Design stage',
    statusType: 'concept',
    featured: false,
    repo: null,
    demo: null,
    images: [],
    art: 'art-ai',
    glyph: 'VX'
  },
  {
    id: 'm2b-trading-system',
    title: 'M2B trading system',
    pitch: 'MQL5 trading system organised around an eight-module scoring engine.',
    problem: 'Trading signals needed a repeatable scoring structure before execution.',
    role: 'Private case study',
    team: null,
    stack: ['MQL5', 'Scoring engine'],
    features: ['Eight scoring modules', 'Rule-based signals', 'Private code'],
    categories: ['case-study'],
    status: 'Private',
    statusType: 'private',
    featured: false,
    repo: null,
    demo: null,
    images: [],
    art: 'art-cloud',
    glyph: 'M2'
  },
  {
    id: 'mt5-execution-agent',
    title: 'MT5 execution agent',
    pitch: 'FastAPI execution service with EC2 hosting and a Cloudflare Tunnel.',
    problem: 'A private execution agent needed a secure route between the trading terminal and the service.',
    role: 'Private case study',
    team: null,
    stack: ['FastAPI', 'AWS EC2', 'Cloudflare Tunnel'],
    features: ['FastAPI service', 'EC2 deployment', 'Tunnel-based access', 'Private code'],
    categories: ['cloud', 'case-study'],
    status: 'Private',
    statusType: 'private',
    featured: false,
    repo: null,
    demo: null,
    images: [],
    art: 'art-cloud',
    glyph: 'MT'
  }
];

export const skills = [
  {
    group: 'Mobile',
    items: [
      { name: 'Flutter', evidence: 'Practical', usedIn: 'TNET TRACK, OSEC' },
      { name: 'Dart', evidence: 'Practical', usedIn: 'TNET TRACK, OSEC' },
      { name: 'Riverpod', evidence: 'Practical', usedIn: 'TNET TRACK' },
      { name: 'Firebase', evidence: 'Practical', usedIn: 'TNET TRACK' },
      { name: 'React Native', evidence: 'Practical', usedIn: 'School Event Information Dispenser' },
      { name: 'Java & Android', evidence: 'Practical', usedIn: 'FIN-BANK-PRO' },
      { name: 'MVVM & Retrofit', evidence: 'Practical', usedIn: 'FIN-BANK-PRO' }
    ]
  },
  {
    group: 'Web',
    items: [
      { name: 'HTML5 & CSS3', evidence: 'Practical', usedIn: 'AGT-TODO, this portfolio' },
      { name: 'JavaScript', evidence: 'Practical', usedIn: 'AGT-TODO, this portfolio' },
      { name: 'React', evidence: 'Practical', usedIn: 'CampusPulse' },
      { name: 'Next.js', evidence: 'Practical', usedIn: 'PIJ case study' },
      { name: 'Node.js', evidence: 'Practical', usedIn: 'StudentManager, Snake Beat Game' },
      { name: 'PHP MVC & MySQL', evidence: 'Practical', usedIn: 'Home Service Platform, StudentManager' },
      { name: 'Supabase', evidence: 'Practical', usedIn: 'CampusPulse, OSEC, TourisKam AI' },
      { name: 'REST API', evidence: 'Practical', usedIn: 'StudentManager, MT5 execution agent' },
      { name: 'Tailwind CSS', evidence: 'Academic', usedIn: 'Coursework' },
      { name: 'Bootstrap', evidence: 'Academic', usedIn: 'Coursework' }
    ]
  },
  {
    group: 'Cloud & Security',
    items: [
      { name: 'AWS EC2 & RDS', evidence: 'Practical', usedIn: 'Cloud IDPS, StudentManager, MT5 agent' },
      { name: 'Docker & NGINX', evidence: 'Practical', usedIn: 'Docker/NGINX lab' },
      { name: 'Wazuh & Sophos Central', evidence: 'Practical', usedIn: 'Security documentation and EDR lab' },
      { name: 'DMZ design', evidence: 'Practical', usedIn: 'Network lab and proposal' },
      { name: 'Python & Django', evidence: 'Practical', usedIn: 'Cloud IDPS, FloodSight' },
      { name: 'Diffie-Hellman', evidence: 'Practical', usedIn: 'Cloud IDPS' },
      { name: 'Microsoft Intune', evidence: 'Practical', usedIn: 'Enterprise rollout documentation' }
    ]
  },
  {
    group: 'AI & Data',
    items: [
      { name: 'Python data pipelines', evidence: 'Practical', usedIn: 'FloodSight' },
      { name: 'NISAR SAR data', evidence: 'Practical', usedIn: 'FloodSight' },
      { name: 'RAG & LLM', evidence: 'Practical', usedIn: 'TourisKam AI' },
      { name: 'Gemini API', evidence: 'Practical', usedIn: 'Snake Beat Game' },
      { name: 'MQL5 scoring engine', evidence: 'Practical', usedIn: 'M2B case study' }
    ]
  },
  {
    group: 'Tools & Fundamentals',
    items: [
      { name: 'Git & GitHub', evidence: 'Practical', usedIn: 'All public projects' },
      { name: 'Vercel', evidence: 'Practical', usedIn: 'PIJ case study, this portfolio' },
      { name: 'GNS3, PRTG & Cacti', evidence: 'Practical', usedIn: 'Monitoring lab' },
      { name: 'Hyper-V', evidence: 'Practical', usedIn: 'LabNet/LabNAT lab' },
      { name: 'C programming', evidence: 'Academic', usedIn: 'Coursework' }
    ]
  }
];

export const labs = [
  {
    id: 'docker-nginx',
    title: 'Docker / NGINX',
    summary: 'Containerised a web service and published the image through Docker Hub.',
    stack: ['Docker', 'NGINX', 'Docker Hub'],
    outcome: 'Repeatable local deployment',
    glyph: 'DG'
  },
  {
    id: 'hyperv-network',
    title: 'Hyper-V LabNet / LabNAT',
    summary: 'Built an isolated virtual network with separate internal and NAT segments.',
    stack: ['Hyper-V', 'LabNet', 'LabNAT'],
    outcome: 'Practical routing and segmentation',
    glyph: 'HV'
  },
  {
    id: 'aws-ec2',
    title: 'AWS EC2 + SSH',
    summary: 'Provisioned a cloud instance and secured administrative access over SSH.',
    stack: ['AWS EC2', 'SSH', 'Linux'],
    outcome: 'Hands-on cloud operations',
    glyph: 'EC'
  },
  {
    id: 'dmz-design',
    title: 'DMZ design',
    summary: 'Designed a demilitarised zone so public services stay separated from internal systems.',
    stack: ['Network design', 'Firewall rules'],
    outcome: 'Security architecture exercise',
    glyph: 'DM'
  },
  {
    id: 'wazuh-edr',
    title: 'Wazuh EDR',
    summary: 'Deployed endpoint detection and monitoring on a VMware Fusion lab machine.',
    stack: ['Wazuh', 'VMware Fusion', 'EDR'],
    outcome: 'Alerting and log review',
    glyph: 'WZ'
  },
  {
    id: 'gns3-monitoring',
    title: 'GNS3 monitoring',
    summary: 'Simulated a routed network and observed device health with PRTG and Cacti.',
    stack: ['GNS3', 'PRTG', 'Cacti'],
    outcome: 'Topology and monitoring practice',
    glyph: 'G3'
  },
  {
    id: 'multisite-network',
    title: 'Multi-site restaurant network',
    summary: 'Proposed a network layout connecting several restaurant sites without naming the client.',
    stack: ['Network proposal', 'Site topology'],
    outcome: 'Anonymised client design',
    glyph: 'MS'
  }
];

export const timeline = [
  {
    id: 'the-net-internship',
    date: 'Nov 2026',
    title: 'TNET TRACK defence',
    org: 'THE NET internship',
    description: 'Defended the Flutter and Firebase internship app after building it as an intern developer.',
    tag: 'Internship'
  },
  {
    id: 'nasa-space-apps',
    date: '2026',
    title: 'FloodSight submitted',
    org: 'NASA Space Apps',
    description: 'Worked on the NISAR SAR data pipeline with Lions Roar Labs as member 2 of a five-person team.',
    tag: 'Hackathon'
  },
  {
    id: 'mintoul-jmt',
    date: '2026',
    title: 'TourisKam AI submitted',
    org: 'MINTOUL JMT2026',
    description: 'Owned the Supabase and database track for a WhatsApp, RAG and LLM prototype with four members.',
    tag: 'Contest'
  },
  {
    id: 'devops-9',
    date: '2026',
    title: 'Farmer–Buyer Marketplace concept',
    org: 'DevOps 9',
    description: 'Led a small team through the concept and jury presentation for a direct marketplace.',
    tag: 'Leadership'
  },
  {
    id: 'aws-community-day',
    date: '2025',
    title: 'AWS Student Community Day',
    org: 'Community event',
    description: 'Joined cloud-focused sessions and hands-on discussions with other students.',
    tag: 'Community'
  },
  {
    id: 'technical-talk',
    date: '2025',
    title: 'Technical talk',
    org: 'Student community',
    description: 'Presented practical security and infrastructure work to a student audience.',
    tag: 'Speaking'
  }
];

export const contentFr = {
  site: {
    title: 'Développeur full-stack & mobile · Cloud & Sécurité',
    positioning: 'Développeur full-stack et mobile qui construit des produits sécurisés, prêts pour le cloud, pour l’Afrique.',
    description: 'Portfolio de Song Martin Ariel Eudes : produits Flutter et web, projets IA, labs cloud et sécurité, et un historique clair des rôles et résultats.',
    about: 'Je suis Song Martin Ariel Eudes, étudiant en dernière année de B.Tech en génie informatique à l’IUC Douala et développeur full-stack et mobile avec une approche cloud et sécurité. Je construis avec Flutter, React, Next.js et Python, de TNET TRACK, une application de stage défendue en novembre 2026, à FloodSight pour NASA Space Apps et TourisKam AI pour MINTOUL JMT2026. Je travaille aussi sur l’infrastructure avec Docker, NGINX, AWS EC2 et Wazuh. Aux côtés de BioLoop Africa, j’ai dirigé de petites équipes et documenté des déploiements sans surestimer mon rôle. Ouvert aux stages, aux missions freelance et aux équipes de hackathon, à distance ou à Douala.',
    roles: [
      'Développeur full-stack',
      'Développeur mobile',
      'Développeur cloud & sécurité',
      'Des produits pour l’Afrique'
    ],
    stats: ['Projets réalisés', 'Concours participés', 'Équipes dirigées', 'Technologies utilisées']
  },
  filters: {
    all: 'Tous',
    web: 'Web',
    mobile: 'Mobile',
    cloud: 'Cloud & Sécurité',
    ai: 'IA',
    hackathon: 'Hackathon',
    'case-study': 'Étude de cas'
  },
  evidence: {
    Practical: 'Pratique',
    Academic: 'Académique',
    Learning: 'En apprentissage'
  },
  projects: {
    'tnet-track': {
      pitch: 'Application de stage pour les opérations de terrain de THE NET.',
      problem: 'Les informations de terrain étaient dispersées dans un suivi manuel ; le stage nécessitait un parcours mobile unique.',
      role: 'Développeur stagiaire, THE NET',
      team: null,
      features: ['Interface mobile de suivi', 'Gestion d’état avec Riverpod', 'Données Firebase', 'Défendue le 21 nov. 2026'],
      status: 'En cours · défendue le 21 nov. 2026'
    },
    floodsight: {
      pitch: 'Concept NASA Space Apps pour la surveillance des inondations avec les données NISAR SAR.',
      problem: 'Les signaux satellites doivent passer par un pipeline clair avant d’être utiles aux équipes d’intervention.',
      role: 'Membre 2 — pipeline de données, Lions Roar Labs',
      team: '5 membres',
      features: ['Ingestion des données SAR', 'Préparation des données pour l’analyse', 'Travail en équipe via Git', 'Soumis à NASA Space Apps 2026'],
      status: 'Soumis · NASA Space Apps 2026'
    },
    'touriskam-ai': {
      pitch: 'Prototype d’assistant voyage WhatsApp basé sur la recherche et une base Supabase.',
      problem: 'Les visiteurs posent des questions pratiques à partir de nombreuses sources ; une conversation unique centralise les réponses.',
      role: 'Piste Supabase / base de données',
      team: '4 membres',
      features: ['Construction de la base de connaissances', 'Connexion de la recherche aux réponses', 'Travail en équipe de quatre', 'Soumis à MINTOUL JMT2026'],
      status: 'Soumis · MINTOUL JMT2026'
    },
    'cloud-idps': {
      pitch: 'Prototype de détection d’intrusion avec coordination chiffrée et services Django.',
      problem: 'Un environnement de laboratoire était nécessaire pour étudier les événements de détection et les échanges sécurisés entre services.',
      role: 'Membre 1 — infrastructure, DevOps et intégration',
      team: 'Effectif non communiqué',
      features: ['Infrastructure cloud', 'Intégration des services de détection', 'Échange de clés Diffie-Hellman', 'Prototype implémenté ; déploiement non confirmé'],
      status: 'Implémenté · déploiement non confirmé'
    },
    campuspulse: {
      pitch: 'Application web d’événements campus construite avec React et Supabase.',
      problem: 'Les équipes étudiantes avaient besoin d’un lieu unique pour coordonner événements et annonces.',
      role: 'Chef d’équipe',
      team: '5 membres',
      features: ['Direction d’une équipe de cinq', 'Construction de la phase 1', 'Données Supabase', 'Présentation avec un retour positif du jury'],
      status: 'Phase 1 présentée · avis positif du jury'
    },
    osec: {
      pitch: 'Prototype mobile construit avec Flutter et Supabase.',
      problem: 'L’équipe avait besoin d’une base mobile testable avec des données applicatives gérées.',
      role: 'Développeur mobile',
      team: '4 membres',
      features: ['Interface Flutter', 'Intégration des données Supabase', 'Travail en équipe de quatre', 'Développement actif'],
      status: 'En cours'
    },
    'fin-bank-pro': {
      pitch: 'Prototype bancaire Android utilisant MVVM et Retrofit.',
      problem: 'Un client mobile structuré était nécessaire pour explorer les flux de données distants dans un contexte bancaire.',
      role: 'Non communiqué',
      team: null,
      features: ['Client Android', 'Architecture MVVM', 'Couche API Retrofit', 'Données en base'],
      status: 'Privé'
    },
    'pij-case-study': {
      pitch: 'Étude de cas de support production sur une plateforme Next.js avec Supabase Edge Functions.',
      problem: 'Une plateforme en production nécessitait un débogage soigné et une documentation claire sans exposer le code privé.',
      role: 'Débogage et documentation, DevLift',
      team: null,
      features: ['Analyse des incidents production', 'Documentation des correctifs et flux', 'Travail avec les edge functions', 'En production'],
      status: 'En production · code privé'
    },
    'home-service-platform': {
      pitch: 'Plateforme de réservation de services construite avec une architecture PHP MVC et MySQL.',
      problem: 'Clients et prestataires avaient besoin d’un moyen simple de publier et réserver des services à domicile.',
      role: 'Non communiqué',
      team: null,
      features: ['Liste de services', 'Parcours de réservation', 'Données MySQL'],
      status: 'Terminé'
    },
    'school-event-dispenser': {
      pitch: 'Application React Native de diffusion d’informations sur les événements scolaires.',
      problem: 'Les mises à jour étaient difficiles à trouver ; l’application offre un point d’accès unique aux étudiants.',
      role: 'Non communiqué',
      team: null,
      features: ['Fil d’événements', 'Interface mobile', 'Données Supabase'],
      status: 'Terminé'
    },
    studentmanager: {
      pitch: 'API de gestion étudiante adossée à MySQL sur AWS RDS.',
      problem: 'Les données étudiantes nécessitaient une API structurée avec une base gérée.',
      role: 'Non communiqué',
      team: null,
      features: ['API REST', 'Dossiers étudiants', 'Base RDS gérée'],
      status: 'Terminé'
    },
    'agt-todo': {
      pitch: 'Gestionnaire de tâches léger en JavaScript natif.',
      problem: 'Un petit outil sans dépendance pour suivre les tâches quotidiennes.',
      role: 'Non communiqué',
      team: null,
      features: ['Liste de tâches', 'État local', 'Aucune étape de build'],
      status: 'Terminé'
    },
    'snake-beat-game': {
      pitch: 'Expérience de jeu navigateur avec Node.js et l’API Gemini.',
      problem: 'Explorer comment un contenu généré peut transformer une boucle d’arcade classique.',
      role: 'Non communiqué',
      team: null,
      features: ['Gameplay façon Snake', 'Contenu piloté par API', 'Diffusion navigateur'],
      status: 'Terminé'
    },
    'devops-9-marketplace': {
      pitch: 'Concept de marché direct entre agriculteurs et acheteurs.',
      problem: 'Producteurs et acheteurs ont besoin d’un chemin plus clair pour s’accorder sur l’offre et le prix.',
      role: 'Chef d’équipe',
      team: 'Petite équipe',
      features: ['Définition du concept', 'Coordination de l’équipe', 'Présentation au jury'],
      status: 'Concept'
    },
    lefax: {
      pitch: 'Produit IA de préparation aux examens livré dans un cadre stakeholder.',
      problem: 'Les étudiants ont besoin d’exercices ciblés avant les examens.',
      role: 'Partie prenante de la livraison',
      team: null,
      features: ['Périmètre de préparation', 'Livraison stakeholder', 'Revue produit'],
      status: 'Livré'
    },
    verix: {
      pitch: 'Concept de vérification d’impact IA au stade de la conception.',
      problem: 'Les affirmations sur l’impact de l’IA nécessitent un processus de vérification plus clair.',
      role: 'Non communiqué',
      team: null,
      features: ['Processus de vérification', 'Phase de conception', 'Critères d’impact'],
      status: 'En conception'
    },
    'm2b-trading-system': {
      pitch: 'Système de trading MQL5 organisé autour d’un moteur de notation à huit modules.',
      problem: 'Les signaux de trading avaient besoin d’une notation répétable avant l’exécution.',
      role: 'Étude de cas privée',
      team: null,
      features: ['Huit modules de notation', 'Signaux basés sur des règles', 'Code privé'],
      status: 'Privé'
    },
    'mt5-execution-agent': {
      pitch: 'Service d’exécution FastAPI hébergé sur EC2 derrière un Cloudflare Tunnel.',
      problem: 'Un agent d’exécution privé avait besoin d’un chemin sécurisé entre le terminal de trading et le service.',
      role: 'Étude de cas privée',
      team: null,
      features: ['Service FastAPI', 'Déploiement EC2', 'Accès via tunnel', 'Code privé'],
      status: 'Privé'
    }
  },
  skills: {
    Mobile: {
      name: 'Mobile',
      items: {
        'React Native': { name: 'React Native', usedIn: 'School Event Information Dispenser' },
        'Java & Android': { name: 'Java et Android', usedIn: 'FIN-BANK-PRO' },
        'MVVM & Retrofit': { name: 'MVVM et Retrofit', usedIn: 'FIN-BANK-PRO' }
      }
    },
    Web: {
      name: 'Web',
      items: {
        'HTML5 & CSS3': { name: 'HTML5 et CSS3', usedIn: 'AGT-TODO, ce portfolio' },
        JavaScript: { name: 'JavaScript', usedIn: 'AGT-TODO, ce portfolio' },
        'PHP MVC & MySQL': { name: 'PHP MVC et MySQL', usedIn: 'Home Service Platform, StudentManager' },
        'REST API': { name: 'API REST', usedIn: 'StudentManager, agent MT5' }
      }
    },
    'Cloud & Security': {
      name: 'Cloud & Sécurité',
      items: {
        'AWS EC2 & RDS': { name: 'AWS EC2 et RDS', usedIn: 'Cloud IDPS, StudentManager, agent MT5' },
        'Docker & NGINX': { name: 'Docker et NGINX', usedIn: 'Lab Docker/NGINX' },
        'Wazuh & Sophos Central': { name: 'Wazuh et Sophos Central', usedIn: 'Documentation sécurité et lab EDR' },
        'DMZ design': { name: 'Conception DMZ', usedIn: 'Lab réseau et proposition' },
        'Python & Django': { name: 'Python et Django', usedIn: 'Cloud IDPS, FloodSight' }
      }
    },
    'AI & Data': {
      name: 'IA & Données',
      items: {
        'Python data pipelines': { name: 'Pipelines de données Python', usedIn: 'FloodSight' },
        'NISAR SAR data': { name: 'Données NISAR SAR', usedIn: 'FloodSight' },
        'RAG & LLM': { name: 'RAG et LLM', usedIn: 'TourisKam AI' },
        'Gemini API': { name: 'API Gemini', usedIn: 'Snake Beat Game' },
        'MQL5 scoring engine': { name: 'Moteur de scoring MQL5', usedIn: 'Étude de cas M2B' }
      }
    },
    'Tools & Fundamentals': {
      name: 'Outils et bases',
      items: {
        'Git & GitHub': { name: 'Git et GitHub', usedIn: 'Tous les projets publics' },
        'GNS3, PRTG & Cacti': { name: 'GNS3, PRTG et Cacti', usedIn: 'Lab de supervision' },
        'C programming': { name: 'Programmation C', usedIn: 'Cours' }
      }
    }
  },
  labs: {
    'docker-nginx': {
      title: 'Docker / NGINX',
      summary: 'Conteneurisation d’un service web et publication de l’image sur Docker Hub.',
      outcome: 'Déploiement local reproductible'
    },
    'hyperv-network': {
      title: 'Hyper-V LabNet / LabNAT',
      summary: 'Construction d’un réseau virtuel isolé avec des segments interne et NAT distincts.',
      outcome: 'Routage et segmentation pratiques'
    },
    'aws-ec2': {
      title: 'AWS EC2 + SSH',
      summary: 'Provisionnement d’une instance cloud et sécurisation de l’accès administratif en SSH.',
      outcome: 'Opérations cloud concrètes'
    },
    'dmz-design': {
      title: 'Conception DMZ',
      summary: 'Conception d’une zone démilitarisée pour séparer les services publics des systèmes internes.',
      outcome: 'Exercice d’architecture sécurité'
    },
    'wazuh-edr': {
      title: 'Wazuh EDR',
      summary: 'Déploiement de la détection et de la supervision sur une machine VMware Fusion.',
      outcome: 'Alertes et analyse des journaux'
    },
    'gns3-monitoring': {
      title: 'Supervision GNS3',
      summary: 'Simulation d’un réseau routé et observation de la santé des équipements avec PRTG et Cacti.',
      outcome: 'Topologie et supervision'
    },
    'multisite-network': {
      title: 'Réseau multi-sites pour restaurant',
      summary: 'Proposition d’architecture réseau pour plusieurs sites sans nommer le client.',
      outcome: 'Conception client anonymisée'
    }
  },
  timeline: {
    'the-net-internship': {
      title: 'Défense de TNET TRACK',
      org: 'Stage THE NET',
      description: 'Défense de l’application Flutter et Firebase développée pendant le stage.',
      tag: 'Stage'
    },
    'nasa-space-apps': {
      title: 'FloodSight soumis',
      org: 'NASA Space Apps',
      description: 'Travail sur le pipeline de données NISAR SAR avec Lions Roar Labs, en tant que membre 2 sur cinq.',
      tag: 'Hackathon'
    },
    'mintoul-jmt': {
      title: 'TourisKam AI soumis',
      org: 'MINTOUL JMT2026',
      description: 'Responsable de la piste Supabase et base de données pour un prototype WhatsApp, RAG et LLM à quatre membres.',
      tag: 'Concours'
    },
    'devops-9': {
      title: 'Concept de marché agriculteur–acheteur',
      org: 'DevOps 9',
      description: 'Direction d’une petite équipe pour le concept et la présentation au jury d’un marché direct.',
      tag: 'Leadership'
    },
    'aws-community-day': {
      title: 'AWS Student Community Day',
      org: 'Événement communautaire',
      description: 'Participation à des sessions cloud et à des discussions pratiques avec d’autres étudiants.',
      tag: 'Communauté'
    },
    'technical-talk': {
      title: 'Présentation technique',
      org: 'Communauté étudiante',
      description: 'Présentation de travaux pratiques de sécurité et d’infrastructure à un public étudiant.',
      tag: 'Prise de parole'
    }
  }
};
