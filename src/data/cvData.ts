import type { CVData } from '../types';

export const cvDataES: CVData = {
  name: "Irvin Benitez",
  title: "Full Stack Software Engineer",
  location: "Panamá Oeste, Panamá",
  email: "Irvin.benitezs.26@gmail.com",
  phone: "+507 6361-5832",
  linkedin: "https://www.linkedin.com/in/irvin-benitez-11313231b/",
  github: "https://github.com/IrvinngB",
  instagram: "https://www.instagram.com/_irvin.gg/",
  portfolio: "https://irvincodes.dev/",
  professionalProfile: "Desarrollo software de extremo a extremo: desde las decisiones de arquitectura y la implementación Full Stack hasta el despliegue y mantenimiento. Combino criterio técnico y coordinación con otros desarrolladores para construir soluciones mantenibles.",
  workExperience: [
    {
      position: "Desarrollador Full-Stack",
      company: "Universidad Tecnológica de Panamá",
      duration: "Abril 2025 – Presente",
      description: "Implemento funcionalidades de un sistema de información científica con Django y PostgreSQL. Integro ORCID y automatizo informes internacionales para apoyar la gestión de información de investigación."
    },
    {
      position: "Desarrollador Full-Stack (Pasantía)",
      company: "Universidad Tecnológica de Panamá",
      duration: "Febrero – Marzo 2025",
      description: "Implementé funcionalidades de una plataforma de gestión de mantenimiento con Flask, Vue.js y MariaDB: solicitudes, mantenimiento preventivo y control de inventario en una misma aplicación."
    },
    {
      position: "Desarrollador Freelance",
      company: "Independiente",
      duration: "2024 – Presente",
      description: "Desarrollo soluciones web para clientes con Vue.js, React, Laravel y PHP, desde el diseño hasta la implementación y mantenimiento. Integro APIs, corrijo errores y amplío sistemas existentes con módulos adaptados a sus necesidades."
    }
  ],
  projects: [
    {
      title: "RiskTrail — Evaluación Dinámica de Riesgo en Senderismo",
      description: "Sistema web de evaluación dinámica de riesgo para senderismo en Panamá. Integra archivos GPX, datos meteorológicos en tiempo real (Open-Meteo) y modelos biomecánicos (Minetti, Tobler-Irmischer, Pandolf) sobre PostgreSQL/PostGIS + pgRouting. Clasifica segmentos en 5 niveles de riesgo según metodología MIDE.",
      technologies: ["FastAPI", "PostGIS", "pgRouting", "Vue.js", "Open-Meteo", "Python"],
      url: "https://risktrail.irvincodes.dev/",
      problem: "Evaluar un sendero requiere relacionar su terreno con el clima del día, información que suele consultarse por separado.",
      responsibility: "Desarrollo RiskTrail e integro rutas GPX, datos meteorológicos y análisis espacial en la aplicación.",
      decisions: [
        "PostgreSQL con PostGIS y pgRouting para representar y analizar los recorridos.",
        "Integración de Open-Meteo por segmento y modelos biomecánicos para el cálculo de riesgo."
      ],
      category: "geo",
      featured: true,
      highlights: [
        "Ingesta de rutas GPX y análisis espacial con PostGIS + pgRouting",
        "Clima en tiempo real desde Open-Meteo por segmento",
        "Modelos biomecánicos Minetti, Tobler-Irmischer y Pandolf",
        "Clasificación en 5 niveles de riesgo según MIDE"
      ],
      status: "active"
    },
    {
      title: "Chatbot de WhatsApp con IA (VentiBot)",
      description: "Bot de WhatsApp que integra Gemini AI para procesar mensajes y generar respuestas contextuales. Automatiza parte de las conversaciones de atención al cliente.",
      technologies: ["Python", "Gemini AI", "WhatsApp API", "NLP"],
      image: "/proyectos/Chatbot.png",
      github: "https://github.com/IrvinngB/JIC-VentiBot",
      problem: "Responder por WhatsApp a toda hora le quita a un negocio pequeño tiempo que no tiene.",
      responsibility: "Desarrollé el bot y la integración con Gemini AI para responder mensajes de WhatsApp.",
      decisions: ["Uso de las APIs de WhatsApp y Gemini AI para conectar mensajería y generación de respuestas."],
      category: "ai",
      status: "completed"
    },
    {
      title: "Sistema IoT de Alerta para Canaletas",
      description: "Canaleta inteligente IoT con ESP32, sensores de temperatura y ultrasonido para detectar desbordes en edificios residenciales. Envía notificaciones automáticas por WhatsApp cuando detecta niveles críticos de agua.",
      technologies: ["ESP32", "IoT", "MicroPython", "WhatsApp API", "Sensores"],
      github: "https://github.com/IrvinngB/alerta-microcotrolador",
      problem: "Detectar niveles críticos de agua en canaletas sin vigilancia manual permite emitir alertas antes de un posible desborde.",
      category: "iot",
      status: "completed"
    },
    {
      title: "Web para Empresa de Diseño Gráfico",
      description: "Sitio web con inicio de sesión, registro de usuarios, gestión de servicios y portafolio, y un panel de administración para actualizar contenido, usuarios y servicios.",
      technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/IrvinngB/Pagina-Aterrizaje",
      problem: "Una empresa de diseño gráfico necesitaba mostrar su trabajo y captar clientes con un sitio propio que pudiera administrar.",
      responsibility: "Desarrollé el sitio y su panel de administración con PHP y MySQL.",
      decisions: ["Contenido dinámico con PHP y MySQL, con autenticación y administración de usuarios, servicios y portafolio."],
      category: "web",
      status: "completed"
    },
    {
      title: "Keel — Desarrollo guiado por especificaciones",
      description: "Plugin y CLI de código abierto para Claude Code que lleva un cambio por fases: propuesta, especificación, diseño, tareas, implementación y verificación. Incluye detección de divergencias, documentos de contexto del proyecto y una guarda de commits.",
      technologies: ["Node.js", "CLI", "Claude Code"],
      url: "https://www.npmjs.com/package/keel-sdd",
      github: "https://github.com/IrvinngB/keel",
      problem: "Los agentes de código avanzan rápido, pero sin especificaciones ni verificación los cambios pierden trazabilidad.",
      responsibility: "Diseño, desarrollo y publicación de Keel.",
      decisions: [
        "Se desarrolla con su propio flujo de trabajo: los artefactos de cada cambio se versionan en el repositorio.",
        "Documentación en español e inglés, con una prueba que detecta cuando las traducciones se desincronizan."
      ],
      outcome: "Publicado en npm como keel-sdd, con versiones etiquetadas en GitHub.",
      category: "tooling",
      origin: "personal",
      status: "active"
    }
  ],
  freelanceClients: [
    {
      name: "Jornada de Iniciación Científica (JIC)",
      kind: "Plataforma de evento · UTP",
      summary: "Iniciativa de la Universidad Tecnológica de Panamá que desde 2002 fomenta la investigación entre estudiantes de grado. Hoy es el principal evento de investigación juvenil del país.",
      contributions: ["Mantenimiento de la plataforma", "Nuevos módulos", "Ajustes de seguridad", "Mejoras de trazabilidad"]
    },
    {
      name: "FlexWMS",
      kind: "Sistema WMS",
      summary: "Sistema de gestión de bodegas (WMS) para controlar inventario y operaciones de almacén.",
      contributions: ["Corrección de bugs", "Nuevos módulos generales"]
    },
    {
      name: "LCDM",
      kind: "WMS personalizado",
      summary: "Versión personalizada de FlexWMS adaptada a la operación del cliente LCDM.",
      contributions: ["Módulos exclusivos para el cliente"]
    },
    {
      name: "PGT Logistics",
      kind: "App de pedidos y delivery",
      summary: "Aplicación de pedidos y entregas a domicilio.",
      contributions: ["Mejoras a la app", "Integración de APIs", "Colaboración en el módulo de delivery"]
    }
  ],
  education: [
    {
      degree: "Licenciatura en Desarrollo y Gestión de Software",
      institution: "Universidad Tecnológica de Panamá",
      duration: "Marzo 2023 – Diciembre 2026"
    }
  ],
  technicalSkills: {
    frontend: ["React", "Next.js", "Vue.js", "React Native", "TypeScript"],
    backend: ["Django", "Flask", "Python", "PHP", "Laravel"],
    databases: ["PostgreSQL", "MySQL", "MariaDB", "SQLite", "SQL Server"],
    tools: ["Git/GitHub", "Docker", "CI/CD", "Jupyter Notebook"],
    dataAnalysis: ["Pandas"],
    design: ["Figma", "UI/UX", "Principios MVC", "UML"],
    methodologies: ["Scrum", "DevSecOps", "Spec-Driven Development (SDD)", "Desarrollo asistido por IA", "Gestión de proyectos (Jira)"],
    languages: ["Español (Nativo)", "Inglés (Intermedio)"]
  },
  skillGroups: [
    {
      id: "frontend",
      technologies: ["Vue.js", "React", "TypeScript", "HTML", "CSS", "JavaScript"],
      competencies: ["Interfaces conectadas con la lógica de negocio y las APIs"]
    },
    {
      id: "backend",
      technologies: ["Django", "Flask", "FastAPI", "Python", "PHP", "Laravel"],
      competencies: ["Implementación de lógica de negocio y módulos de aplicaciones"]
    },
    {
      id: "databases",
      technologies: ["PostgreSQL", "MySQL", "MariaDB", "PostGIS", "pgRouting"],
      competencies: ["Integración de datos de aplicaciones", "Análisis espacial de rutas"]
    },
    {
      id: "architecture",
      technologies: [],
      competencies: ["Diseño de estructuras y componentes", "Selección de tecnologías y patrones de desarrollo", "MVC y modelado con UML"]
    },
    {
      id: "integrations",
      technologies: ["ORCID", "Open-Meteo", "WhatsApp API", "Gemini AI"],
      competencies: ["Integración de servicios externos", "Procesamiento de datos de distintas fuentes"]
    },
    {
      id: "deployment",
      technologies: ["Git/GitHub", "Docker"],
      competencies: ["Despliegue y mantenimiento de aplicaciones", "Corrección de errores y evolución de sistemas", "Flujos de integración y despliegue continuo (CI/CD)"]
    },
    {
      id: "leadership",
      technologies: [],
      competencies: ["Definición de estándares técnicos", "Revisión e integración de código", "Coordinación con otros desarrolladores"]
    }
  ],
  interpersonalSkills: [
    "Resolución de problemas",
    "Trabajo en equipo",
    "Adaptabilidad",
    "Gestión del tiempo",
    "Creatividad",
    "Comunicación efectiva",
    "Aprendizaje continuo"
  ],
  aboutMe: {
    // Drop a portrait in public/ and set: photo: "/me.jpg",
    description: [
      "Soy Irvin, Full Stack Software Engineer con aproximadamente dos años de experiencia y participación en más de cinco proyectos. Conecto interfaces, lógica de negocio, APIs y bases de datos para convertir necesidades concretas en aplicaciones que se pueden desplegar, mantener y evolucionar.",
      "Trabajo en un sistema de información científica en la UTP y desarrollo soluciones para clientes como freelance desde 2024. En paralelo construyo RiskTrail, que integra rutas, datos meteorológicos y análisis espacial para evaluar el riesgo en senderismo.",
      "Además de implementar frontend y backend, asumo decisiones de arquitectura, definición de estándares, revisión e integración de código y coordinación con otros desarrolladores. Mi forma de trabajar parte de entender el problema y asumir responsabilidad por la solución durante todo su ciclo de vida.",
      "Continúo mi formación en Desarrollo y Gestión de Software en la Universidad Tecnológica de Panamá. Fuera del código, disfruto explorar nuevas tecnologías, trabajar en proyectos personales y escuchar música."
    ]
  }
};

export const cvDataEN: CVData = {
  name: "Irvin Benitez",
  title: "Full Stack Software Engineer",
  location: "Panamá Oeste, Panama",
  email: "Irvin.benitezs.26@gmail.com",
  phone: "+507 6361-5832",
  linkedin: "https://www.linkedin.com/in/irvin-benitez-11313231b/",
  github: "https://github.com/IrvinngB",
  instagram: "https://www.instagram.com/_irvin.gg/",
  portfolio: "https://irvincodes.dev/",
  professionalProfile: "I develop software end to end: from architecture decisions and Full Stack implementation to deployment and maintenance. I combine technical judgment and coordination with other developers to build maintainable solutions.",
  workExperience: [
    {
      position: "Full-Stack Developer",
      company: "Technological University of Panama",
      duration: "April 2025 – Present",
      description: "I implement features for a scientific information system with Django and PostgreSQL. I integrate ORCID and automate international reports to support research information management."
    },
    {
      position: "Full-Stack Developer (Internship)",
      company: "Technological University of Panama",
      duration: "February – March 2025",
      description: "I implemented features for a maintenance management platform with Flask, Vue.js and MariaDB, bringing requests, preventive maintenance and inventory control into one application."
    },
    {
      position: "Freelance Developer",
      company: "Independent",
      duration: "2024 – Present",
      description: "I develop web solutions for clients with Vue.js, React, Laravel and PHP, from design through implementation and maintenance. I integrate APIs, fix bugs and extend existing systems with modules tailored to their needs."
    }
  ],
  projects: [
    {
      title: "RiskTrail — Dynamic Hiking Risk Assessment",
      description: "Web-based dynamic risk assessment system for hiking trails in Panama. Integrates GPX files, real-time weather data (Open-Meteo), and biomechanical models (Minetti, Tobler-Irmischer, Pandolf) on PostgreSQL/PostGIS + pgRouting. Classifies trail segments into 5 risk levels per MIDE methodology.",
      technologies: ["FastAPI", "PostGIS", "pgRouting", "Vue.js", "Open-Meteo", "Python"],
      url: "https://risktrail.irvincodes.dev/",
      problem: "Assessing a trail means relating its terrain to that day's weather, information that is often consulted separately.",
      responsibility: "I develop RiskTrail and integrate GPX routes, weather data and spatial analysis into the application.",
      decisions: [
        "PostgreSQL with PostGIS and pgRouting to represent and analyze routes.",
        "Open-Meteo integration per segment and biomechanical models for risk calculation."
      ],
      category: "geo",
      featured: true,
      highlights: [
        "GPX ingestion and spatial analysis with PostGIS + pgRouting",
        "Real-time weather from Open-Meteo per segment",
        "Minetti, Tobler-Irmischer and Pandolf biomechanical models",
        "5-level risk classification following MIDE"
      ],
      status: "active"
    },
    {
      title: "AI-Powered WhatsApp Chatbot (VentiBot)",
      description: "WhatsApp bot that integrates Gemini AI to process messages and generate contextual responses. It automates part of customer service conversations.",
      technologies: ["Python", "Gemini AI", "WhatsApp API", "NLP"],
      github: "https://github.com/IrvinngB/JIC-VentiBot",
      problem: "Answering WhatsApp messages around the clock takes time a small business doesn't have.",
      responsibility: "I developed the bot and the Gemini AI integration to respond to WhatsApp messages.",
      decisions: ["WhatsApp and Gemini AI APIs connect messaging with response generation."],
      category: "ai",
      status: "completed"
    },
    {
      title: "IoT Gutter Alert System",
      description: "Smart IoT gutter with ESP32, temperature and ultrasonic sensors to detect overflows in residential buildings. Sends automatic WhatsApp notifications when critical water levels are detected.",
      technologies: ["ESP32", "IoT", "MicroPython", "WhatsApp API", "Sensors"],
      github: "https://github.com/IrvinngB/alerta-microcotrolador",
      problem: "Detecting critical gutter water levels without manual monitoring makes it possible to send alerts ahead of a potential overflow.",
      category: "iot",
      status: "completed"
    },
    {
      title: "Graphic Design Company Website",
      description: "Website with login, user registration, service and portfolio management, and an admin panel for updating content, users and services.",
      technologies: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
      github: "https://github.com/IrvinngB/Pagina-Aterrizaje",
      problem: "A graphic design company needed its own site to showcase work and win clients, one it could manage itself.",
      responsibility: "I developed the website and its admin panel with PHP and MySQL.",
      decisions: ["Dynamic content with PHP and MySQL, including authentication and administration of users, services and portfolio."],
      category: "web",
      status: "completed"
    },
    {
      title: "Keel — Spec-Driven Development",
      description: "Open-source plugin and CLI for Claude Code that moves a change through phases: proposal, specification, design, tasks, implementation and verification. It includes drift detection, project steering documents and a commit guard.",
      technologies: ["Node.js", "CLI", "Claude Code"],
      url: "https://www.npmjs.com/package/keel-sdd",
      github: "https://github.com/IrvinngB/keel",
      problem: "Coding agents move fast, but without specifications and verification, changes lose traceability.",
      responsibility: "Design, development and publishing of Keel.",
      decisions: [
        "It is built with its own workflow: the artifacts of each change are versioned in the repository.",
        "Documentation in Spanish and English, with a test that detects when the translations drift apart."
      ],
      outcome: "Published on npm as keel-sdd, with tagged releases on GitHub.",
      category: "tooling",
      origin: "personal",
      status: "active"
    }
  ],
  freelanceClients: [
    {
      name: "Scientific Initiation Conference (JIC)",
      kind: "Event platform · UTP",
      summary: "An initiative of the Technological University of Panama that, since 2002, has encouraged research among undergraduate students. Today it is the country's main youth research event.",
      contributions: ["Platform maintenance", "New modules", "Security hardening", "Traceability improvements"]
    },
    {
      name: "FlexWMS",
      kind: "WMS",
      summary: "Warehouse management system (WMS) for inventory and warehouse operations.",
      contributions: ["Bug fixes", "New general modules"]
    },
    {
      name: "LCDM",
      kind: "Custom WMS",
      summary: "A customized version of FlexWMS adapted to the LCDM client's operation.",
      contributions: ["Client-exclusive modules"]
    },
    {
      name: "PGT Logistics",
      kind: "Ordering and delivery app",
      summary: "An app for orders and home delivery.",
      contributions: ["App improvements", "API integrations", "Contributed to the delivery module"]
    }
  ],
  education: [
    {
      degree: "Bachelor's Degree in Software Development and Management",
      institution: "Technological University of Panama",
      duration: "March 2023 – December 2026"
    }
  ],
  technicalSkills: {
    frontend: ["React", "Next.js", "Vue.js", "React Native", "TypeScript"],
    backend: ["Django", "Flask", "Python", "PHP", "Laravel"],
    databases: ["PostgreSQL", "MySQL", "MariaDB", "SQLite", "SQL Server"],
    tools: ["Git/GitHub", "Docker", "CI/CD", "Jupyter Notebook"],
    dataAnalysis: ["Pandas"],
    design: ["Figma", "UI/UX", "MVC Principles", "UML"],
    methodologies: ["Scrum", "DevSecOps", "Spec-Driven Development (SDD)", "AI-assisted development", "Project management (Jira)"],
    languages: ["Spanish (Native)", "English (Intermediate)"]
  },
  skillGroups: [
    {
      id: "frontend",
      technologies: ["Vue.js", "React", "TypeScript", "HTML", "CSS", "JavaScript"],
      competencies: ["Interfaces connected to business logic and APIs"]
    },
    {
      id: "backend",
      technologies: ["Django", "Flask", "FastAPI", "Python", "PHP", "Laravel"],
      competencies: ["Business logic and application module implementation"]
    },
    {
      id: "databases",
      technologies: ["PostgreSQL", "MySQL", "MariaDB", "PostGIS", "pgRouting"],
      competencies: ["Application data integration", "Spatial route analysis"]
    },
    {
      id: "architecture",
      technologies: [],
      competencies: ["Structure and component design", "Technology and development pattern selection", "MVC and UML modeling"]
    },
    {
      id: "integrations",
      technologies: ["ORCID", "Open-Meteo", "WhatsApp API", "Gemini AI"],
      competencies: ["Third-party service integration", "Processing data from multiple sources"]
    },
    {
      id: "deployment",
      technologies: ["Git/GitHub", "Docker"],
      competencies: ["Application deployment and maintenance", "Bug fixes and system evolution", "Continuous integration and delivery workflows (CI/CD)"]
    },
    {
      id: "leadership",
      technologies: [],
      competencies: ["Development standard definition", "Code review and integration", "Coordination with other developers"]
    }
  ],
  interpersonalSkills: [
    "Problem-solving",
    "Teamwork",
    "Adaptability",
    "Time management",
    "Creativity",
    "Effective communication",
    "Continuous learning"
  ],
  aboutMe: {
    // Drop a portrait in public/ and set: photo: "/me.jpg",
    description: [
      "I'm Irvin, a Full Stack Software Engineer with approximately two years of experience and contributions to more than five projects. I connect interfaces, business logic, APIs and databases to turn concrete needs into applications that can be deployed, maintained and evolved.",
      "I work on a scientific information system at UTP and have developed solutions for freelance clients since 2024. Alongside that work, I'm building RiskTrail, which integrates routes, weather data and spatial analysis to assess hiking risk.",
      "Beyond frontend and backend implementation, I take responsibility for architecture decisions, development standards, code review and integration, and coordination with other developers. My approach starts with understanding the problem and taking responsibility for the solution throughout its life cycle.",
      "I am continuing my studies in Software Development and Management at the Technological University of Panama. Outside of code, I enjoy exploring new technologies, working on personal projects and listening to music."
    ]
  }
};

export interface ActiveProject {
  id: string
  title: string
  description: string
  tags: string[]
  status: 'building' | 'planning' | 'completed'
  url?: string
  demoUrl?: string
  lastUpdated?: string // ISO date string, e.g. "2026-06-20"
}

export const activeProjects: ActiveProject[] = [
  {
    id: 'ventibot-v2',
    title: 'VentiBot v2',
    description: 'WhatsApp chatbot con IA, integración RAG y flujos conversacionales avanzados.',
    tags: ['Python', 'WhatsApp API', 'OpenAI', 'RAG'],
    status: 'building',
    url: 'https://github.com/IrvinngB/JIC-VentiBot',
    lastUpdated: '2026-06-20'
  },
  {
    id: 'iot-monitoreo',
    title: 'Sistema IoT de Monitoreo',
    description: 'Plataforma de alerta temprana con microcontroladores y dashboard en tiempo real.',
    tags: ['IoT', 'ESP32', 'MQTT', 'React'],
    status: 'planning',
    url: 'https://github.com/IrvinngB/alerta-microcotrolador',
    lastUpdated: '2026-06-15'
  }
]
