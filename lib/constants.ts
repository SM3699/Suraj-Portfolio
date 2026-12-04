export const PORTFOLIO_DATA = {
  name: 'Suraj Sukhadev Mane',
  shortName: 'Suraj Mane',
  title: 'Full Stack Developer',
  headline: 'Aspiring Full Stack Developer | B.Tech Computer Science & Engineering',
  location: 'Vashi, Sangli, Maharashtra - 415401',
  shortLocation: 'Sangli, Maharashtra, India',
  email: 'surajmane3699@gmail.com',
  phone: '+91 9404246619',
  github: 'https://github.com/SM3699',
  linkedin: 'https://linkedin.com/in/surajmanesm',
  resume: '/resume/Suraj_Mane_Resume.pdf',
  summary:
    'Motivated IT graduate (2026) with hands-on experience in full stack web development (React, Angular, Node.js, ASP.NET Web API), seeking an entry-level Software Developer role to apply my technical skills and contribute to building scalable, real-world solutions for the organization.',
  shortBio:
    'Full Stack Developer building scalable web applications and enterprise systems with React, Angular, Node.js, and ASP.NET Core Web API.',
}

export interface ExperienceItem {
  company: string
  position: string
  duration: string
  location: string
  project: string
  projectSubtitle: string
  description: string
  responsibilities: string[]
  technologies: string[]
}

export const EXPERIENCE: ExperienceItem[] = [
  {
    company: 'Codeest Software Technology Pvt. Ltd.',
    position: 'Full Stack Developer Intern',
    duration: 'July 2025 – Present',
    location: 'Hybrid',
    project: 'ARS-AUTOWORKS – Automotive Workshop Management System',
    projectSubtitle: 'Live Multi-Tenant Enterprise Application',
    description:
      'Contributing to the end-to-end engineering of ARS-AUTOWORKS across Angular/Ionic frontend modules, ASP.NET Core Web API services using CQRS & MediatR, and SQL Server / Cosmos DB data layers.',
    responsibilities: [
      'Developed and enhanced automotive workshop management modules using Angular, Ionic, ASP.NET Core Web API, and SQL Server.',
      'Implemented Counter Sale workflows covering customer selection, material management, invoice generation, payments, and customer history.',
      'Developed invoice cancellation workflows with ledger adjustments and inventory stock reversals.',
      'Implemented taxable/non-taxable invoice calculations, GST, discounts, and centralized discount logic.',
      'Enhanced invoice and payment reports with payment-mode-wise breakdowns and accurate invoice-wise payment mapping.',
      'Customized RDLC reports and invoice PDF templates with dynamic fields, remarks, and terms and conditions.',
      'Enhanced Job Card workflows, Regular/Minor Work classification, service reminders, and invoice functionality.',
      'Implemented configurable features for Job Cards and Counter Sales.',
      'Enhanced vehicle creation workflows with Add New Make and Add New Model navigation.',
      'Integrated REST APIs and implemented backend logic using Entity Framework Core, CQRS, and MediatR.',
      'Worked on multi-tenant functionality, database operations, API debugging, and frontend/backend issue resolution.',
    ],
    technologies: [
      'Angular 19',
      'Ionic',
      'TypeScript',
      'C#',
      'ASP.NET Core Web API',
      'Entity Framework Core',
      'SQL Server',
      'Cosmos DB',
      'CQRS',
      'MediatR',
      'QuestPdf Reports',
    ],
  },
]

export interface SkillCategory {
  category: string
  description: string
  items: string[]
}

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    category: 'Programming Languages',
    description: 'Core languages for backend, frontend, and problem solving',
    items: ['Java', 'JavaScript', 'TypeScript', 'C#', 'C++', 'Python'],
  },
  {
    category: 'Frontend',
    description: 'Modern web and cross-platform mobile interfaces',
    items: ['Angular', 'Ionic Framework', 'React', 'HTML', 'CSS', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    category: 'Backend',
    description: 'Scalable APIs, enterprise services, and server runtimes',
    items: ['ASP.NET Core Web API', 'Node.js', 'Express.js', 'Entity Framework Core', 'MediatR'],
  },
  {
    category: 'Databases',
    description: 'Relational and NoSQL data modeling and querying',
    items: ['SQL Server', 'MongoDB', 'MySQL', 'Cosmos DB'],
  },
  {
    category: 'Design Patterns & Concepts',
    description: 'Architecture, security, and engineering fundamentals',
    items: [
      'CQRS',
      'REST APIs',
      'JWT Authentication',
      'OOP',
      'CRUD Operations',
      'Responsive Web Design',
      'MVC',
      'Multi-Tenant Architecture',
    ],
  },
  {
    category: 'Agentic AI & LLM',
    description: 'Modern AI agent orchestration, RAG, and evaluation',
    items: [
      'Agentic AI Fundamentals',
      'LangChain',
      'LangGraph',
      'Retrieval-Augmented Generation (RAG)',
      'Vectorless RAG',
      'AI Agents',
      'Multi-Agent Workflows',
      'Deep Agents',
      'LLM Guardrails',
      'LLM Evaluation',
      'LLM Gateways',
    ],
  },
  {
    category: 'Tools & Practices',
    description: 'Version control, API testing, reporting, and Agile delivery',
    items: ['Git', 'GitHub', 'Jira', 'Postman', 'RDLC Reports', 'QuestPdf Reports', 'Agile/Scrum', 'Sprint Planning'],
  },
]

export interface ProjectItem {
  title: string
  category: string
  description: string
  features: string[]
  technologies: string[]
  github: string
  link: string
  image: string
}

export const PROJECTS: ProjectItem[] = [
  {
    title: 'WanderLust - Vacation Rental Platform',
    category: 'Full-Stack Web App',
    description:
      'Built a full-stack vacation rental platform enabling users to explore, book, and manage short-term stays, replicating core Airbnb functionality with a custom UI and backend. Implemented JWT-based authentication and RESTful APIs for secure listing, booking, and user management.',
    features: [
      'JWT-Based Authentication',
      'Explore & Search Stays',
      'Listing Creation & Management',
      'Booking Workflows & Reviews',
      'RESTful API Architecture',
      'Responsive UI',
    ],
    technologies: ['HTML', 'CSS', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
    github: 'https://github.com/SM3699/WanderLust-Vacation-Rental-Platform',
    link: 'https://suraj-wanderlust.onrender.com',
    image: '/projects/wanderlust.png',
  },
  {
    title: 'SuRushi - Paper Trading Platform',
    category: 'FinTech & Trading UI',
    description:
      'Built a full-stack paper trading platform with a responsive landing page, secure JWT authentication, and a trading dashboard for watchlist, holdings, positions, and virtual order management. Designed RESTful APIs and integrated MongoDB for user and position management, using mock market data to simulate real trading workflows.',
    features: [
      'Responsive Landing Page',
      'Secure JWT Authentication',
      'Trading Dashboard',
      'Watchlist & Holdings',
      'Virtual Order Management',
      'Simulated Market Workflows',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'REST APIs'],
    github: 'https://github.com/SM3699/SuRushi',
    link: 'https://surushi-web.onrender.com',
    image: '/projects/surushi.png',
  },
]

export interface ServiceItem {
  title: string
  description: string
  deliverables: string[]
  icon: 'Layers' | 'Building2' | 'Database' | 'Bot'
}

export const FREELANCE_SERVICES: ServiceItem[] = [
  {
    title: 'Full-Stack Web Applications',
    description:
      'End-to-end design and development of fast, responsive, production-ready web applications tailored to your business goals.',
    deliverables: ['React / Next.js / Angular', 'Responsive UI & Dark/Light Mode', 'JWT Auth & Role-Based Access'],
    icon: 'Layers',
  },
  {
    title: 'Enterprise SaaS & ERP Modules',
    description:
      'Custom business workflows including invoicing, GST/tax calculations, inventory stock tracking, and printable RDLC/PDF reports.',
    deliverables: ['Multi-Tenant Workflows', 'Billing & Ledger Adjustments', 'Custom PDF & RDLC Reporting'],
    icon: 'Building2',
  },
  {
    title: 'REST APIs & Database Architecture',
    description:
      'Clean, maintainable backend services built with CQRS, Entity Framework Core, Node.js, SQL Server, MongoDB, and Cosmos DB.',
    deliverables: ['ASP.NET Core & Node.js APIs', 'CQRS & MediatR Patterns', 'Query & Schema Optimization'],
    icon: 'Database',
  },
  {
    title: 'Agentic AI & LLM Integrations',
    description:
      'Intelligent AI workflows and RAG pipelines built with LangChain, LangGraph, guardrails, and structured evaluation.',
    deliverables: ['RAG & Vectorless RAG', 'Multi-Agent Workflows', 'LLM Guardrails & Gateways'],
    icon: 'Bot',
  },
]

export const CERTIFICATIONS = [
  {
    title: 'Artificial Intelligence',
    provider: 'SmartBridge SWAYAM',
    year: 2025,
    icon: 'Brain',
  },
  {
    title: 'Applied Data Science',
    provider: 'SmartBridge SWAYAM',
    year: 2025,
    icon: 'BarChart3',
  },
  {
    title: 'Cloud Practitioner',
    provider: 'SmartBridge SWAYAM',
    year: 2026,
    icon: 'Cloud',
  },
  {
    title: 'Cyber Security Analyst',
    provider: 'SmartBridge SWAYAM',
    year: 2026,
    icon: 'Shield',
  },
  {
    title: 'Internet of Things (IoT)',
    provider: 'SmartBridge SWAYAM',
    year: 2026,
    icon: 'Wifi',
  },
  {
    title: 'Full Stack Web Development',
    provider: 'Apna College - Sigma Course',
    year: 2026,
    icon: 'Code',
  },
]

export interface EducationItem {
  degree: string
  institution: string
  duration: string
  scoreLabel: string
  scoreValue: string
  details: string
}

export const EDUCATION: EducationItem[] = [
  {
    degree: 'B.Tech, Computer Science & Engineering',
    institution: 'D Y Patil Agriculture & Technical University, Talsande, Kolhapur',
    duration: '2022 – 2026',
    scoreLabel: 'CGPA',
    scoreValue: '9.06',
    details: 'Undergraduate engineering program focused on software engineering, databases, web technologies, and AI.',
  },
  {
    degree: 'HSC (Class XII)',
    institution: 'Islampur Highschool & Jr. College, Islampur',
    duration: '2019 – 2021',
    scoreLabel: 'Score',
    scoreValue: '91.16%',
    details: 'Higher Secondary Certificate — Science Stream',
  },
  {
    degree: 'SSC (Class X)',
    institution: 'LRBP Vidyalay, Vashi',
    duration: '2018 – 2019',
    scoreLabel: 'Score',
    scoreValue: '89.80%',
    details: 'Secondary School Certificate',
  },
]

export const ACHIEVEMENTS = [
  {
    title: 'Sou. Shantadevi D. Patil Merit Scholarship',
    description: 'Awarded for highest HSC percentage at admission (100% fee waiver, 2022–23).',
    year: '2022 – 2023',
    badge: '100% Fee Waiver',
  },
  {
    title: 'TCS iON National Qualifier Test (NQT) Cognitive',
    description: 'Scored 66.43% in the TCS iON NQT Cognitive assessment.',
    year: 'Aug 2026',
    badge: '66.43% Score',
  },
]

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Services', href: '#services' },
  { label: 'Resume', href: '#resume' },
  { label: 'Contact', href: '#contact' },
]
