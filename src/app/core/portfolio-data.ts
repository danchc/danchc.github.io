export interface SkillGroup {
  category: string;
  items: string[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  period: string;
  periodShort?: string;
  location: string;
  activities: string[];
  tech: string[];
}

export interface ProjectEntry {
  name: string;
  image: string;
  description: string;
  stack: string[];
  github: string;
  demo?: string;
}

export interface EducationEntry {
  institution: string;
  title: string;
  period: string;
  notes: string[];
}

export interface CertificationEntry {
  name: string;
  issuer: string;
  date: string;
  credentialUrl?: string;
}

export interface ContactInfo {
  email: string;
  linkedin: string;
  github: string;
  website: string;
  location: string;
}

export const PROFILE = {
  name: 'Daniel Checchia',
  role: 'Full Stack Developer',
  headline: 'FULL STACK DEVELOPER | ANGULAR | SPRING BOOT | DEVOPS',
  bio: 'Sono un Ingegnere Informatico e Full Stack Developer con una specializzazione nello sviluppo Frontend e competenze in ambito Backend, DevOps e un forte interesse per le tecnologie AI e l\u2019integrazione di modelli e agenti intelligenti nei processi di sviluppo software. Mi occupo dello sviluppo, della manutenzione e dell\u2019evoluzione di applicazioni enterprise, contribuendo alla progettazione di soluzioni performanti e manutenibili nel tempo.',
  approach: 'Seguo l\u2019intero ciclo di vita del software, dalla progettazione allo sviluppo fino al deployment e al monitoraggio degli ambienti, con particolare attenzione all\u2019automazione dei processi e all\u2019ottimizzazione delle attività operative. Affronto le sfide con entusiasmo e determinazione, adattandomi rapidamente a nuovi contesti e tecnologie con un approccio orientato al miglioramento continuo.'
} as const;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: 'Front-End',
    items: ['Angular', 'NgRx', 'React', 'Flutter', 'HTML5', 'CSS', 'JSON Schema']
  },
  {
    category: 'Back-End',
    items: ['Java', 'Spring Boot', 'Microservizi', 'REST API', 'Architettura Esagonale', 'DDD', 'Database Relazionali', 'WebSocket']
  },
  {
    category: 'DevOps & Cloud',
    items: ['Docker', 'Kubernetes', 'GitLab CI/CD', 'ArgoCD', 'GitOps', 'MinIO', 'Logging & Monitoring']
  },
  {
    category: 'AI',
    items: ['Pi Agent', 'LLM locale', 'vLLM + Kubernetes', 'Agentic Development']
  },
  {
    category: 'Sicurezza',
    items: ['Keycloak', 'JWT', 'OAuth2', 'OpenID Connect (OIDC)', 'API Management', 'Microsoft Entra ID']
  },
  {
    category: 'Architettura',
    items: ['Enterprise Architect', 'HLD', 'LLD', 'Microservizi']
  },
  {
    category: 'Strumenti',
    items: ['Git', 'Postman', 'Figma', 'Jira', 'Metodologie Agile']
  }
];

export const EXPERIENCE: ExperienceEntry[] = [
  {
    role: 'Full Stack Developer & DevOps',
    company: 'Think Positive Srl',
    period: 'Febbraio 2023 - In corso',
    periodShort: '02/23',
    location: 'Ibrida',
    activities: [
      'Sviluppo e manutenzione di applicazioni enterprise con React, Angular, NgRx, Java e Spring Boot, in ambito Betting e Cybersecurity.',
      'Evoluzione infrastrutturale in ottica DevOps e GitOps, con containerizzazione Docker, orchestrazione Kubernetes e pipeline CI/CD tramite GitLab e ArgoCD.',
      'Gestione di logging, monitoring e ambienti di produzione.',
      'Sviluppo e rilascio di applicazioni mobile con Flutter, integrate con sistemi aziendali.',
      'Implementazione di sistemi di autenticazione e autorizzazione tramite Keycloak, Microsoft Entra ID, OAuth2 e OIDC.',
      'Consulenza tecnica in ambito Difesa, sviluppo .NET/ASP.NET e redazione di documentazione architetturale HLD/LLD con Enterprise Architect.',
      'Tutoraggio tecnico Java e formazione avanzata su React.'
    ],
    tech: ['React', 'Angular', 'NgRx', 'Java', 'Spring Boot', 'Docker', 'Kubernetes', 'GitLab CI/CD', 'ArgoCD', 'Flutter', 'Keycloak', 'OAuth2', 'OIDC']
  },
  {
    role: 'Stagista Sviluppo Web',
    company: 'Think Positive Srl',
    period: 'Agosto 2023 - Febbraio 2023',
    periodShort: '08/23',
    location: 'Ibrida',
    activities: [
      'Contributo alla realizzazione di una piattaforma gestionale per il monitoraggio delle attivita aziendali, seguendo l\u2019intero ciclo di sviluppo dal design al rilascio.',
      'Progettazione e sviluppo del frontend reattivo in Angular con gestione dello stato tramite NgRx e RxJS.',
      'Implementazione della sicurezza applicativa tramite Keycloak come Identity Provider, con gestione di autenticazione e autorizzazione degli utenti.',
      'Introduzione a WebSocket con Spring Boot per la gestione di notifiche e comunicazioni in tempo reale; studio e utilizzo di Docker per la containerizzazione degli ambienti di sviluppo e test.',
      'Contributo alla redazione di documenti di architettura LLD in contesti di progetto strutturati.'
    ],
    tech: ['Angular', 'NgRx', 'RxJS', 'Keycloak', 'WebSocket', 'Spring Boot', 'Docker']
  },
  {
    role: 'Stagista curriculare',
    company: 'Think Positive Srl',
    period: 'Maggio 2023 - Agosto 2023',
    periodShort: '05/23',
    location: 'In sede',
    activities: [
      'Sviluppo di un\u2019applicazione a microservizi in Java / Spring Boot, progettata secondo i principi del Domain-Driven Design (DDD) e dell\u2019architettura esagonale.',
      'Implementazione di REST API per l\u2019esposizione dei servizi e integrazione di un sistema di messaggistica asincrona per la comunicazione tra microservizi.',
      'Studio e sviluppo del frontend in Angular con gestione dinamica dei moduli e dei dati tramite JSON Schema.'
    ],
    tech: ['Java', 'Spring Boot', 'DDD', 'Architettura Esagonale', 'REST API', 'Angular', 'JSON Schema']
  }
];

export const PROJECTS: ProjectEntry[] = [
  {
    name: 'R3 Catering',
    image: 'assets/projects-logos/r3-logo-dark.png',
    description: 'Applicazione web per gestire un\u2019agenzia di catering basata su Spring Boot.',
    stack: ['Java', 'Spring Boot', 'HTML', 'CSS'],
    github: 'https://github.com/danchc/r3catering'
  },
  {
    name: 'R3 Tour',
    image: 'assets/projects-logos/logo.png',
    description: 'Applicazione web per gestire un\u2019agenzia di viaggi basata su Spring Boot e Bootstrap.',
    stack: ['Java', 'Spring Boot', 'HTML', 'Bootstrap'],
    github: 'https://github.com/danchc/R3-Tour'
  },
  {
    name: 'WORKACT',
    image: 'assets/projects-logos/workact.png',
    description: 'Applicazione per Android e iOS, scritta in Flutter, per semplificare il tracciamento degli allenamenti e dell\u2019alimentazione.',
    stack: ['Flutter', 'Dart'],
    github: 'https://github.com/danchc/workact_repo'
  }
];

export const EDUCATION: EducationEntry[] = [
  {
    institution: 'Universita degli Studi Roma Tre',
    title: 'Laurea Triennale in Ingegneria Informatica',
    period: 'Ott 2018 - Ott 2023',
    notes: [
      'Linguaggi: C, Java con Spring, HTML/CSS, OCaml, Flutter.',
      'Database relazionali: progettazione, normalizzazione, ottimizzazione delle query.',
      'Reti: modello ISO/OSI, TCP/IP, subnetting.'
    ]
  },
  {
    institution: 'Istituto Tecnico Carlo e Nello Rosselli',
    title: 'Istituto Tecnico Informatico',
    period: 'Set 2014 - Lug 2018',
    notes: [
      'Basi di programmazione procedurale e orientata agli oggetti con C++ e Java.',
      'Frontend di un\u2019app web per il monitoraggio di parametri ambientali.'
    ]
  }
];

export const CERTIFICATIONS: CertificationEntry[] = [
  { name: 'Introduction to DevOps and Site Reliability Engineering (LFS162)', issuer: 'The Linux Foundation', date: '09/2026', credentialUrl: 'https://www.credly.com/badges/244baf08-208f-48a6-bf0b-7690da140209/linked_in_profile' },
  { name: 'React Avanzato', issuer: 'ITConsulting', date: '05/2025', credentialUrl: 'https://www.itconsulting.it/' },
  { name: 'JavaScript Essentials 1', issuer: 'Cisco Networking Academy', date: '09/2022', credentialUrl: 'https://www.credly.com/badges/f356aa9f-7480-4b58-9648-33c1eabbbe28' }
];

export const CONTACTS: ContactInfo = {
  email: '',
  linkedin: 'https://www.linkedin.com/in/daniel-checchia-992b37220/',
  github: 'https://github.com/danchc',
  website: 'https://danchc.github.io',
  location: ''
};