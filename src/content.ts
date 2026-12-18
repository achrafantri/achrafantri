export type Lang = 'fr' | 'en'

export interface Project {
  slug: string
  category: string
  title: string
  text: string
  tags: string[]
  image: string
  href?: string
}

export interface Content {
  nav: { id: string; label: string }[]
  contactCta: string
  status: string
  hero: {
    role: string
    title: string
    intro: string
    primary: string
    secondary: string
    facts: { k: string; v: string; to: string }[]
    caption: string
    labels: { sat: string; station: string; stress: string }
  }
  about: {
    title: string
    p1: string
    p2: string
    photoAlt: string
    domains: { k: string; v: string }[]
  }
  research: {
    title: string
    intro: string
    thesisLabel: string
    thesisTitle: string
    thesisMeta: string
    stackTitle: string
    stackHint: string
    layers: { t: string; d: string }[]
    toolsLabel: string
    tools: string[]
  }
  projects: { title: string; intro: string; open: string; items: Project[] }
  skills: {
    title: string
    intro: string
    all: string
    hint: string
    groups: { name: string; items: string[] }[]
  }
  journey: {
    title: string
    intro: string
    experiences: { date: string; role: string; org: string; text: string }[]
    eduTitle: string
    degrees: { date: string; title: string; org: string }[]
  }
  pubs: {
    title: string
    intro: string
    read: string
    items: { title: string; venue: string; text: string; href?: string }[]
  }
  teaching: { title: string; intro: string; topics: string[] }
  contact: {
    title: string
    intro: string
    form: {
      name: string
      email: string
      subject: string
      subjects: string[]
      message: string
      messagePlaceholder: string
      send: string
      sending: string
      copy: string
      copied: string
      successMail: string
      successSent: string
      error: string
    }
    direct: string
    location: string
  }
  footer: { tagline: string; top: string }
}

const projectsFr: Project[] = [
  {
    slug: 'logipx',
    category: 'Vision par ordinateur',
    title: 'LOGIPX, Logistics Pixel Intelligence',
    text: 'Benchmark multi-tâches pour la perception de colis : détection, segmentation d’instances, classification fragile ou standard, tracking et métrologie monoculaire 3D. 8 788 images et 11 427 colis annotés.',
    tags: ['Détection', 'Segmentation', 'Métrologie 3D'],
    image: 'logipx-vision',
    href: 'https://github.com/achrafantri/LOGIPX',
  },
  {
    slug: 'club-africain',
    category: 'Concept personnel · Sport analytics',
    title: 'Club Africain, Performance Lab',
    text: 'Concept de plateforme d’analyse sportive : collecte multi-source, vision par ordinateur, suivi des joueurs, prédiction et tableaux de bord de performance.',
    tags: ['Vision', 'Prédiction', 'Dashboards'],
    image: 'club-africain-stadium',
  },
  {
    slug: 'codeharbor',
    category: 'Plateforme collaborative · IA',
    title: 'CodeHarbor — Open-source Project Matching',
    text: 'Plateforme web qui rapproche les développeurs et les projets grâce aux profils de compétences, au recrutement collaboratif et à un moteur de recommandation.',
    tags: ['Angular', 'Spring Boot', 'Python', 'XGBoost'],
    image: 'data-cloud-3d',
  },
  {
    slug: 'business-intelligence',
    category: 'Business Intelligence',
    title: 'De la donnée au pilotage',
    text: 'Pipelines ETL, modèles dimensionnels et dashboards Power BI qui transforment des données opérationnelles en indicateurs exploitables.',
    tags: ['ETL', 'Modèle dimensionnel', 'Power BI'],
    image: 'bi-data-warehouse',
  },
  {
    slug: 'time-series',
    category: 'Séries temporelles',
    title: 'Prévision des séries temporelles',
    text: 'Étude et comparaison de modèles ARIMA, SARIMA et LSTM pour analyser les tendances et produire des prévisions.',
    tags: ['ARIMA', 'SARIMA', 'LSTM'],
    image: 'time-series-forecast',
  },
  {
    slug: 'telecom-cdr',
    category: 'Data engineering, télécom',
    title: 'Analyse des données CDR',
    text: 'Pipeline d’ingestion et de transformation de fichiers CDR : nettoyage, normalisation, modèle en étoile et tableaux de bord de suivi des flux.',
    tags: ['ETL', 'Modèle en étoile', 'Dashboards'],
    image: 'telecom-cdr-network',
  },
  {
    slug: 'bd-cloud-academy',
    category: 'EdTech, plateforme en ligne',
    title: 'BD & Cloud Academy',
    text: 'Plateforme pédagogique interactive : cours structurés, exercices avec correction conditionnelle, playground de code et ressources de révision.',
    tags: ['Cours', 'Exercices', 'Playground'],
    image: 'academic-platform',
    href: 'https://cloud.achrafantri.tech',
  },
  {
    slug: 'java-exam',
    category: 'EdTech, évaluation Java',
    title: 'Java Exam Platform',
    text: 'Environnement d’évaluation Java avec accès sécurisé, espace de travail intégré et suivi des épreuves.',
    tags: ['Java', 'Évaluation sécurisée'],
    image: 'academic-3d',
    href: 'https://exam.achrafantri.tech',
  },
  {
    slug: 'smart-agriculture',
    category: 'Recherche doctorale · Smart Agriculture',
    title: 'Agricultural Water Decision Support',
    text: 'Recherche doctorale sur l’intégration de données satellitaires, climatiques et géospatiales pour analyser la productivité de l’eau agricole en zones à stress hydrique.',
    tags: ['Sentinel-2', 'WaPOR', 'GIS', 'AI'],
    image: 'smart-agriculture-3d',
  },
]

const projectsEn: Project[] = [
  {
    slug: 'logipx',
    category: 'Computer vision',
    title: 'LOGIPX, Logistics Pixel Intelligence',
    text: 'Multi-task parcel perception benchmark: detection, instance segmentation, fragile versus standard classification, tracking and monocular 3D metrology. 8,788 images and 11,427 annotated packages.',
    tags: ['Detection', 'Segmentation', '3D metrology'],
    image: 'logipx-vision',
    href: 'https://github.com/achrafantri/LOGIPX',
  },
  {
    slug: 'club-africain',
    category: 'Independent concept · Sports analytics',
    title: 'Club Africain, Performance Lab',
    text: 'Sports analytics platform concept: multi-source data collection, computer vision, player tracking, prediction and performance dashboards.',
    tags: ['Vision', 'Prediction', 'Dashboards'],
    image: 'club-africain-stadium',
  },
  {
    slug: 'codeharbor',
    category: 'Collaboration platform · AI',
    title: 'CodeHarbor — Open-source Project Matching',
    text: 'A web platform matching developers with projects through skills-based profiles, collaborative recruitment and an intelligent recommendation engine.',
    tags: ['Angular', 'Spring Boot', 'Python', 'XGBoost'],
    image: 'data-cloud-3d',
  },
  {
    slug: 'business-intelligence',
    category: 'Business Intelligence',
    title: 'From data to decisions',
    text: 'ETL pipelines, dimensional models and Power BI dashboards that turn operational data into actionable indicators.',
    tags: ['ETL', 'Dimensional model', 'Power BI'],
    image: 'bi-data-warehouse',
  },
  {
    slug: 'time-series',
    category: 'Time series',
    title: 'Time-series forecasting',
    text: 'Study and comparison of ARIMA, SARIMA and LSTM models to analyse trends and forecast temporal data.',
    tags: ['ARIMA', 'SARIMA', 'LSTM'],
    image: 'time-series-forecast',
  },
  {
    slug: 'telecom-cdr',
    category: 'Data engineering, telecom',
    title: 'Telecom CDR analytics',
    text: 'CDR ingestion and transformation pipeline: cleaning, normalisation, star schema and traffic-monitoring dashboards.',
    tags: ['ETL', 'Star schema', 'Dashboards'],
    image: 'telecom-cdr-network',
  },
  {
    slug: 'bd-cloud-academy',
    category: 'EdTech, live platform',
    title: 'BD & Cloud Academy',
    text: 'Interactive learning platform with structured courses, gated corrections, a coding playground and revision resources.',
    tags: ['Courses', 'Exercises', 'Playground'],
    image: 'academic-platform',
    href: 'https://cloud.achrafantri.tech',
  },
  {
    slug: 'java-exam',
    category: 'EdTech, Java assessment',
    title: 'Java Exam Platform',
    text: 'Secure Java assessment environment with an integrated workspace and exam-session monitoring.',
    tags: ['Java', 'Secure assessment'],
    image: 'academic-3d',
    href: 'https://exam.achrafantri.tech',
  },
  {
    slug: 'smart-agriculture',
    category: 'PhD research · Smart Agriculture',
    title: 'Agricultural Water Decision Support',
    text: 'Doctoral research integrating satellite, climate and geospatial data to analyse agricultural water productivity in water-stressed areas.',
    tags: ['Sentinel-2', 'WaPOR', 'GIS', 'AI'],
    image: 'smart-agriculture-3d',
  },
]

export const content: Record<Lang, Content> = {
  fr: {
    nav: [
      { id: 'about', label: 'À propos' },
      { id: 'research', label: 'Recherche' },
      { id: 'projects', label: 'Projets' },
      { id: 'skills', label: 'Compétences' },
      { id: 'journey', label: 'Parcours' },
    ],
    contactCta: 'Contact',
    status: 'Ouvert aux collaborations',
    hero: {
      role: 'Doctorant en informatique, chercheur en IA, Data Scientist et enseignant',
      title: 'Je transforme les données en décisions.',
      intro:
        'Je travaille à la croisée de l’intelligence artificielle, de la Data Science et des systèmes décisionnels, avec un fil rouge : aider à mieux gérer l’eau agricole.',
      primary: 'Voir les projets',
      secondary: 'Me contacter',
      facts: [
        { k: 'Recherche', v: 'Doctorant à l’ENSI, laboratoire CRISTAL', to: 'research' },
        { k: 'Enseignement', v: 'FSEG Nabeul et Bouebdelli University', to: 'journey' },
        { k: 'Publication', v: 'Co-auteur, Journal of Digital Imaging', to: 'publications' },
      ],
      caption: 'Scène illustrative : relief, stress hydrique et passage satellite',
      labels: { sat: 'Satellite en passage', station: 'Station, stress faible', stress: 'Zone à stress élevé' },
    },
    about: {
      title: 'Curieux par nature, scientifique par méthode.',
      p1: 'Je suis Achraf Antri, doctorant en informatique à l’ENSI et chercheur au laboratoire CRISTAL. Mon travail se situe à l’intersection de l’intelligence artificielle, de l’analyse de données et de l’aide à la décision. En parallèle de la recherche, j’enseigne et j’accompagne les étudiants dans la compréhension des technologies data.',
      p2: 'J’aime construire des systèmes de bout en bout : de la collecte et la préparation des données jusqu’aux modèles analytiques et aux interfaces qui rendent les résultats compréhensibles et utiles.',
      photoAlt: 'Achraf Antri devant son ordinateur portable',
      domains: [
        { k: 'Recherche et IA', v: 'Systèmes d’aide à la décision pour l’eau agricole.' },
        { k: 'Enseignement supérieur', v: 'Big Data, Cloud, BI et séries temporelles.' },
        { k: 'Data et décisionnel', v: 'ETL, entrepôts de données et tableaux de bord.' },
      ],
    },
    research: {
      title: 'Comprendre le territoire, anticiper le stress hydrique.',
      intro:
        'Ma thèse porte sur la conception d’un système intelligent d’aide à la décision pour optimiser la productivité de l’eau agricole dans les zones soumises au stress hydrique.',
      thesisLabel: 'Sujet de thèse',
      thesisTitle:
        'Système intelligent d’aide à la décision pour l’optimisation de la productivité de l’eau agricole en zones à stress hydrique',
      thesisMeta: 'ENSI, laboratoire CRISTAL, groupe GRIFT',
      stackTitle: 'De l’image satellite à la décision',
      stackHint: 'Survolez une couche pour la soulever.',
      layers: [
        { t: 'Télédétection et imagerie satellite', d: 'Images Sentinel-2 pour observer l’état des cultures et des sols.' },
        { t: 'Données climatiques et pédologiques', d: 'Pluie, température et propriétés du sol pour situer chaque zone.' },
        { t: 'Machine Learning et Deep Learning', d: 'Des modèles qui relient ces signaux au comportement de l’eau et des cultures.' },
        { t: 'Indicateurs de stress hydrique', d: 'Des indices qui rendent les résultats du modèle lisibles.' },
        { t: 'Tableaux de bord décisionnels', d: 'Des vues claires pour décider où et quand agir.' },
      ],
      toolsLabel: 'Outils de la recherche',
      tools: ['Sentinel-2', 'WaPOR', 'QGIS', 'Python', 'Machine Learning', 'Power BI'],
    },
    projects: {
      title: 'Des idées aux systèmes.',
      intro: 'Quelques terrains d’expérimentation où la donnée devient un outil d’analyse, de compréhension et d’action.',
      open: 'Ouvrir le projet',
      items: projectsFr,
    },
    skills: {
      title: 'Les bons outils pour les bonnes questions.',
      intro:
        'Une boîte à outils construite autour de la donnée, de l’intelligence artificielle et de la décision. Choisissez un domaine pour le mettre en évidence dans la sphère.',
      all: 'Tout afficher',
      hint: 'Faites glisser la sphère pour la faire tourner.',
      groups: [
        { name: 'IA et Machine Learning', items: ['Machine Learning', 'Deep Learning', 'LSTM', 'ARIMA / SARIMA', 'Statistiques'] },
        { name: 'Vision par ordinateur', items: ['YOLOv8', 'OpenCV', 'Détection', 'Segmentation', 'Estimation 3D'] },
        { name: 'Data et BI', items: ['Python', 'Pandas / NumPy', 'Power BI', 'DAX', 'Power Query', 'SSIS / SSAS'] },
        { name: 'Data engineering', items: ['SQL', 'Data Warehouse', 'ETL', 'OLAP', 'Modélisation dimensionnelle'] },
        { name: 'Bases de données', items: ['SQL Server', 'Oracle', 'MySQL'] },
        { name: 'Développement', items: ['Python', 'SQL', 'Java', 'Angular'] },
      ],
    },
    journey: {
      title: 'Apprendre, construire, transmettre.',
      intro: 'Un parcours entre recherche académique, enseignement et réalisation de solutions data.',
      experiences: [
        { date: '2025 à aujourd’hui', role: 'Doctorant en informatique, chercheur', org: 'ENSI, laboratoire CRISTAL / GRIFT', text: 'Recherche en IA et systèmes intelligents d’aide à la décision pour la gestion durable de l’eau agricole.' },
        { date: 'Sept. 2026 à aujourd’hui', role: 'Enseignant', org: 'FSEG Nabeul, Université de Carthage', text: 'Introduction au Big Data et au Cloud Computing pour les étudiants de Licence BI ; conception de TD et de ressources pédagogiques.' },
        { date: 'Sept. 2026 à aujourd’hui', role: 'Enseignant vacataire', org: 'Bouebdelli University', text: 'Analyse des séries temporelles et Business Intelligence pour les étudiants en ingénierie génie logiciel.' },
        { date: '2023 à aujourd’hui', role: 'Data Analyst et BI Developer, freelance', org: 'Missions indépendantes', text: 'Conception de tableaux de bord, pipelines ETL et modèles décisionnels appliqués à des données académiques et télécoms.' },
        { date: 'Mars à mai 2024', role: 'Stage de recherche, Data Science', org: 'ISIM Sfax', text: 'Prévision de séries temporelles avec ARIMA, SARIMA et LSTM.' },
        { date: 'Févr. à mai 2023', role: 'PFE, Business Intelligence', org: 'Entreprise technologique — projet confidentiel', text: 'ETL RH avec SSIS, Data Warehouse, cubes OLAP / SSAS et tableaux de bord Power BI.' },
      ],
      eduTitle: 'Formation',
      degrees: [
        { date: '2025, en cours', title: 'Doctorat en Informatique, Data Science et BI', org: 'ENSI, laboratoire CRISTAL' },
        { date: '2023 à 2025', title: 'Master de Recherche en Data Science', org: 'ENSI, Tunis' },
        { date: '2020 à 2023', title: 'Licence en Informatique, Big Data et Analyse de Données', org: 'ISIM Sfax' },
      ],
    },
    pubs: {
      title: 'Publications et communications',
      intro: 'La recherche se partage.',
      read: 'Lire',
      items: [
        { title: 'YOLOv8-Seg for Multi-Tissue Segmentation of Fetal Brain MRI', venue: 'Journal of Digital Imaging, Springer Nature, 2026', text: 'Co-auteur. Benchmark FeTA et étude comparative avec des variantes de U-Net.', href: 'https://doi.org/10.1007/s10278-026-01921-3' },
        { title: 'TAIMA 2026', venue: 'Conférence internationale, 2026', text: 'Communication scientifique publiée dans les actes de la conférence.', href: 'https://doi.org/10.5281/zenodo.19692483' },
        { title: 'RFMI 2026', venue: 'Workshop international, 2026', text: 'Présentation de travaux de recherche sous forme de poster scientifique.' },
      ],
    },
    teaching: {
      title: 'La connaissance prend tout son sens quand elle circule.',
      intro: 'Enseigner, c’est rendre les concepts accessibles, relier la théorie à la pratique et donner aux étudiants les moyens d’expérimenter par eux-mêmes.',
      topics: ['Big Data et Cloud', 'Business Intelligence', 'Analyse des séries temporelles', 'Programmation orientée objet'],
    },
    contact: {
      title: 'Une idée à explorer ? Construisons ensemble.',
      intro: 'Recherche, projets data, collaborations académiques ou opportunités professionnelles : décrivez-moi votre besoin et je vous répondrai.',
      form: {
        name: 'Nom complet',
        email: 'Adresse e-mail',
        subject: 'Sujet',
        subjects: ['Collaboration de recherche', 'Projet data ou BI', 'Enseignement', 'Autre'],
        message: 'Message',
        messagePlaceholder: 'Contexte, objectif, délais…',
        send: 'Envoyer le message',
        sending: 'Envoi en cours',
        copy: 'Copier l’adresse',
        copied: 'Adresse copiée',
        successMail: 'Votre application de messagerie s’est ouverte avec le message prêt à partir. Si rien ne s’affiche, copiez l’adresse e-mail et écrivez-moi directement.',
        successSent: 'Message envoyé. Je vous répondrai à l’adresse indiquée.',
        error: 'L’envoi a échoué. Écrivez-moi directement par e-mail.',
      },
      direct: 'Écrire directement',
      location: 'Korba, Tunisie',
    },
    footer: { tagline: 'Recherche, data et enseignement.', top: 'Retour en haut' },
  },

  en: {
    nav: [
      { id: 'about', label: 'About' },
      { id: 'research', label: 'Research' },
      { id: 'projects', label: 'Projects' },
      { id: 'skills', label: 'Skills' },
      { id: 'journey', label: 'Journey' },
    ],
    contactCta: 'Contact',
    status: 'Open to collaborations',
    hero: {
      role: 'PhD candidate in computer science, AI researcher, data scientist and lecturer',
      title: 'I turn data into decisions.',
      intro:
        'I work at the intersection of artificial intelligence, data science and decision systems, with one thread running through it: helping manage agricultural water better.',
      primary: 'See the projects',
      secondary: 'Get in touch',
      facts: [
        { k: 'Research', v: 'PhD candidate at ENSI, CRISTAL laboratory', to: 'research' },
        { k: 'Teaching', v: 'FSEG Nabeul and Bouebdelli University', to: 'journey' },
        { k: 'Publication', v: 'Co-author, Journal of Digital Imaging', to: 'publications' },
      ],
      caption: 'Illustrative scene: terrain, water stress and a satellite pass',
      labels: { sat: 'Satellite passing', station: 'Station, low stress', stress: 'High-stress zone' },
    },
    about: {
      title: 'Curious by nature, scientific by method.',
      p1: 'I’m Achraf Antri, a PhD candidate in computer science at ENSI and a researcher at the CRISTAL laboratory. My work sits at the intersection of artificial intelligence, data analytics and decision support. Alongside research, I teach and help students understand data technologies.',
      p2: 'I enjoy building end-to-end systems: from data collection and preparation to analytical models and interfaces that make results understandable and actionable.',
      photoAlt: 'Achraf Antri at his laptop',
      domains: [
        { k: 'Research and AI', v: 'Decision-support systems for agricultural water.' },
        { k: 'Higher education', v: 'Big Data, Cloud, BI and time series.' },
        { k: 'Data and analytics', v: 'ETL, data warehouses and dashboards.' },
      ],
    },
    research: {
      title: 'Understand the land, anticipate water stress.',
      intro:
        'My PhD focuses on designing an intelligent decision-support system to optimise agricultural water productivity in water-stressed areas.',
      thesisLabel: 'PhD research',
      thesisTitle:
        'Intelligent decision-support system for optimising agricultural water productivity in water-stressed areas',
      thesisMeta: 'ENSI, CRISTAL laboratory, GRIFT group',
      stackTitle: 'From satellite image to decision',
      stackHint: 'Hover a layer to lift it.',
      layers: [
        { t: 'Remote sensing and satellite imagery', d: 'Sentinel-2 images to observe crop and soil conditions.' },
        { t: 'Climate and soil data', d: 'Rainfall, temperature and soil properties to locate each zone.' },
        { t: 'Machine Learning and Deep Learning', d: 'Models that link these signals to how water and crops behave.' },
        { t: 'Water-stress indicators', d: 'Indices that make the model’s output readable.' },
        { t: 'Decision-support dashboards', d: 'Clear views to decide where and when to act.' },
      ],
      toolsLabel: 'Research tools',
      tools: ['Sentinel-2', 'WaPOR', 'QGIS', 'Python', 'Machine Learning', 'Power BI'],
    },
    projects: {
      title: 'From ideas to systems.',
      intro: 'A few experimental fields where data becomes a tool for analysis, understanding and action.',
      open: 'Open project',
      items: projectsEn,
    },
    skills: {
      title: 'The right tools for the right questions.',
      intro:
        'A toolkit built around data, artificial intelligence and decision-making. Pick a domain to highlight it in the sphere.',
      all: 'Show all',
      hint: 'Drag the sphere to rotate it.',
      groups: [
        { name: 'AI and Machine Learning', items: ['Machine Learning', 'Deep Learning', 'LSTM', 'ARIMA / SARIMA', 'Statistics'] },
        { name: 'Computer vision', items: ['YOLOv8', 'OpenCV', 'Detection', 'Segmentation', '3D estimation'] },
        { name: 'Data and BI', items: ['Python', 'Pandas / NumPy', 'Power BI', 'DAX', 'Power Query', 'SSIS / SSAS'] },
        { name: 'Data engineering', items: ['SQL', 'Data Warehouse', 'ETL', 'OLAP', 'Dimensional modelling'] },
        { name: 'Databases', items: ['SQL Server', 'Oracle', 'MySQL'] },
        { name: 'Development', items: ['Python', 'SQL', 'Java', 'Angular'] },
      ],
    },
    journey: {
      title: 'Learn, build, share.',
      intro: 'A journey across academic research, teaching and data-driven solutions.',
      experiences: [
        { date: '2025 to now', role: 'PhD candidate in computer science, researcher', org: 'ENSI, CRISTAL laboratory / GRIFT', text: 'AI research and intelligent decision-support systems for sustainable agricultural water management.' },
        { date: 'Sept. 2026 to now', role: 'Lecturer', org: 'FSEG Nabeul, University of Carthage', text: 'Introduction to Big Data and Cloud Computing for Business Intelligence undergraduates; design of tutorials and learning resources.' },
        { date: 'Sept. 2026 to now', role: 'Adjunct lecturer', org: 'Bouebdelli University', text: 'Time Series Analysis and Business Intelligence for software engineering students.' },
        { date: '2023 to now', role: 'Data Analyst and BI Developer, freelance', org: 'Independent projects', text: 'Dashboards, ETL pipelines and decision models for academic and telecom datasets.' },
        { date: 'Mar. to May 2024', role: 'Research internship, Data Science', org: 'ISIM Sfax', text: 'Time-series forecasting with ARIMA, SARIMA and LSTM.' },
        { date: 'Feb. to May 2023', role: 'Final-year project, Business Intelligence', org: 'Technology company — confidential project', text: 'HR ETL with SSIS, Data Warehouse, OLAP / SSAS cubes and Power BI dashboards.' },
      ],
      eduTitle: 'Education',
      degrees: [
        { date: '2025, ongoing', title: 'PhD in Computer Science, Data Science and BI', org: 'ENSI, CRISTAL laboratory' },
        { date: '2023 to 2025', title: 'Research Master’s in Data Science', org: 'ENSI, Tunis' },
        { date: '2020 to 2023', title: 'Bachelor’s in Computer Science, Big Data and Analytics', org: 'ISIM Sfax' },
      ],
    },
    pubs: {
      title: 'Publications and talks',
      intro: 'Research is meant to be shared.',
      read: 'Read',
      items: [
        { title: 'YOLOv8-Seg for Multi-Tissue Segmentation of Fetal Brain MRI', venue: 'Journal of Digital Imaging, Springer Nature, 2026', text: 'Co-author. FeTA benchmark and comparative study with U-Net variants.', href: 'https://doi.org/10.1007/s10278-026-01921-3' },
        { title: 'TAIMA 2026', venue: 'International conference, 2026', text: 'Scientific contribution published in the conference proceedings.', href: 'https://doi.org/10.5281/zenodo.19692483' },
        { title: 'RFMI 2026', venue: 'International workshop, 2026', text: 'Research work presented as a scientific poster.' },
      ],
    },
    teaching: {
      title: 'Knowledge matters most when it is shared.',
      intro: 'Teaching means making concepts accessible, connecting theory with practice and giving students the tools to experiment on their own.',
      topics: ['Big Data and Cloud', 'Business Intelligence', 'Time Series Analysis', 'Object-Oriented Programming'],
    },
    contact: {
      title: 'Something worth exploring? Let’s build it together.',
      intro: 'Research, data projects, academic collaborations or professional opportunities: tell me what you have in mind and I’ll get back to you.',
      form: {
        name: 'Full name',
        email: 'Email address',
        subject: 'Subject',
        subjects: ['Research collaboration', 'Data or BI project', 'Teaching', 'Other'],
        message: 'Message',
        messagePlaceholder: 'Context, goal, timeline…',
        send: 'Send message',
        sending: 'Sending',
        copy: 'Copy address',
        copied: 'Address copied',
        successMail: 'Your email app has opened with the message ready to send. If nothing appears, copy the email address and write to me directly.',
        successSent: 'Message sent. I’ll reply to the address you gave.',
        error: 'Sending failed. Please email me directly.',
      },
      direct: 'Write directly',
      location: 'Korba, Tunisia',
    },
    footer: { tagline: 'Research, data and teaching.', top: 'Back to top' },
  },
}
