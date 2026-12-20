export interface SkillGroup {
  category: { en: string; es: string };
  skills: string[];
}

export interface CareerItem {
  period: { en: string; es: string };
  role: { en: string; es: string };
  company: string;
  location: { en: string; es: string };
  summary: { en: string; es: string };
  highlights: { en: string[]; es: string[] };
  technologies: string[];
}

export interface EducationItem {
  period: { en: string; es: string };
  degree: { en: string; es: string };
  institution: string;
  location: { en: string; es: string };
  status: { en: string; es: string };
  description: { en: string; es: string };
}

export interface ExperienceData {
  summary: { en: string; es: string };
  cvUrl: string;
  skillGroups: SkillGroup[];
  career: CareerItem[];
  education: EducationItem[];
  languages: Array<{
    name: { en: string; es: string };
    level: { en: string; es: string };
  }>;
}

export const EXPERIENCE_DATA: ExperienceData = {
  summary: {
    en: "Full Stack Developer based in Arequipa, Peru, working freelance since 2022 and using React since 2023, with TypeScript, Node.js, Python and Django. I have built POS, inventory, sales and after-sales tracking systems, and I designed and launched AhorraTiempo, a public-services platform with a hybrid RAG assistant.",
    es: "Desarrollador Full Stack de Arequipa, Perú, con experiencia freelance desde 2022 y usando React desde 2023, junto con TypeScript, Node.js, Python y Django. He desarrollado sistemas POS, inventarios, ventas y seguimiento posventa, y diseñé y puse en producción AhorraTiempo, una plataforma de servicios públicos con un asistente RAG híbrido.",
  },
  cvUrl: "/documents/CV-Dennys-Gabriel-Marquez-Flores.pdf",
  skillGroups: [
    {
      category: { en: "Frontend", es: "Frontend" },
      skills: ["React", "TypeScript", "JavaScript (ES6+)", "HTML5", "CSS3", "Vite", "Tailwind CSS"],
    },
    {
      category: { en: "Backend & APIs", es: "Backend y APIs" },
      skills: ["Node.js", "Express", "Python", "Django", "Flask", "REST APIs", "SQL"],
    },
    {
      category: { en: "Data & Cloud", es: "Datos y Cloud" },
      skills: ["Cloudflare D1", "Cloudflare Workers", "Firebase Firestore", "Firebase Hosting", "Docker & Docker Compose", "Git & GitHub", "Postman"],
    },
    {
      category: { en: "AI", es: "IA" },
      skills: ["Meta Llama", "Hybrid RAG", "Embeddings", "Vector search", "Cloudflare Workers AI", "Vectorize"],
    },
    {
      category: { en: "Mobile", es: "Móvil" },
      skills: ["Flutter", "Dart", "React Native"],
    },
  ],
  career: [
    {
      period: { en: "2025 — Present", es: "2025 — Presente" },
      role: { en: "Founder & Full Stack Developer", es: "Fundador y Desarrollador Full Stack" },
      company: "AhorraTiempo (ahorratiempo.pe)",
      location: { en: "Peru (Remote)", es: "Perú (Remoto)" },
      summary: {
        en: "Designed, built and deployed a citizen guidance platform for public procedures in Peru.",
        es: "Diseñé, desarrollé y desplegué una plataforma de orientación ciudadana sobre trámites públicos en Perú.",
      },
      highlights: {
        en: [
          "Built the web app with React 18, TypeScript, Vite and Cloudflare Workers.",
          "Implemented LOTA IA with Meta Llama 3.2 on Workers AI, using hybrid RAG retrieval with Cloudflare D1 (FTS5), Vectorize and embeddings.",
          "Built a Node.js + Cheerio pipeline for a catalog of about 3,033 procedures from 41 Peruvian public institutions.",
          "Integrated REST APIs, Server-Sent Events (SSE) and official-link validation.",
        ],
        es: [
          "Desarrollé la aplicación web con React 18, TypeScript, Vite y Cloudflare Workers.",
          "Implementé LOTA IA con Meta Llama 3.2 y Workers AI, con recuperación RAG híbrida usando Cloudflare D1 (FTS5), Vectorize y embeddings.",
          "Construí un pipeline en Node.js y Cheerio para un catálogo de aproximadamente 3.033 trámites de 41 entidades públicas peruanas.",
          "Integré APIs REST, Server-Sent Events (SSE) y validación de enlaces oficiales.",
        ],
      },
      technologies: ["React 18", "TypeScript", "Vite", "Cloudflare Workers", "Workers AI", "D1", "Vectorize", "Firebase", "Culqi"],
    },
    {
      period: { en: "2022 — Present", es: "2022 — Presente" },
      role: { en: "Freelance Full Stack Developer", es: "Desarrollador Full Stack Freelance" },
      company: "Independent",
      location: { en: "Peru", es: "Perú" },
      summary: {
        en: "Software for small businesses: POS, sales administration, inventory and mobile apps.",
        es: "Software para pequeños negocios: POS, administración de ventas, inventarios y aplicaciones móviles.",
      },
      highlights: {
        en: [
          "Built POS and sales administration apps with product registration, inventory control, sales tracking and receipt printing.",
          "Built web apps and Flutter mobile apps for business management and after-sales tracking.",
          "Collaborated on restaurant management software with inventory and kardex, using Docker and Docker Compose in development.",
          "Worked with other developers on requirements, integration issues and delivery coordination.",
        ],
        es: [
          "Desarrollé aplicaciones POS y de administración de ventas con registro de productos, control de inventarios, seguimiento de ventas e impresión de comprobantes.",
          "Construí aplicaciones web y móviles con Flutter para gestión empresarial y seguimiento posventa.",
          "Colaboré en software de gestión para restaurantes con inventario y kardex; usé Docker y Docker Compose en desarrollo.",
          "Trabajé con otros desarrolladores en requerimientos, problemas de integración y coordinación de entregas.",
        ],
      },
      technologies: ["React", "JavaScript", "Node.js", "Flutter", "Firebase", "Docker"],
    },
    {
      period: { en: "Aug 2023 — Mar 2024", es: "Ago 2023 — Mar 2024" },
      role: { en: "Software Development Intern", es: "Practicante de Desarrollo de Software" },
      company: "SERVILEX Legal IT",
      location: { en: "Peru", es: "Perú" },
      summary: {
        en: "Contributed to Controla.pe as part of a software development team.",
        es: "Contribuí al desarrollo de Controla.pe dentro de un equipo de desarrollo de software.",
      },
      highlights: {
        en: [
          "Implemented React front-end features integrated with REST endpoints on a Django backend.",
          "Collaborated on front-end and back-end tasks.",
        ],
        es: [
          "Implementé funcionalidades frontend con React integradas con endpoints REST de un backend Django.",
          "Colaboré en tareas de frontend y backend.",
        ],
      },
      technologies: ["React", "Django", "REST APIs"],
    },
  ],
  education: [
    {
      period: {
        en: "2021 — 2024",
        es: "2021 — 2024",
      },
      degree: {
        en: "Technical Program in Software Design and Development",
        es: "Programa Técnico de Diseño y Desarrollo de Software",
      },
      institution: "TECSUP",
      location: {
        en: "Peru",
        es: "Perú",
      },
      status: {
        en: "Completed July 2024 · Degree in process · GPA 18/20, top third",
        es: "Culminado en julio de 2024 · Título en trámite · Promedio 18/20, tercio superior",
      },
      description: {
        en: "Technical program in software design and development.",
        es: "Programa técnico en diseño y desarrollo de software.",
      },
    },
    {
      period: {
        en: "Prior Studies",
        es: "Estudios Previos",
      },
      degree: {
        en: "Studies in Accounting and Finance",
        es: "Estudios en Contabilidad y Finanzas",
      },
      institution: "Universidad Continental",
      location: {
        en: "Peru",
        es: "Perú",
      },
      status: {
        en: "Academic Background",
        es: "Formación Universitaria",
      },
      description: {
        en: "Higher education in accounting principles, corporate finance, taxation frameworks, and business process modeling. Provides direct domain expertise for fintech and enterprise ERP systems.",
        es: "Formación universitaria en principios contables, finanzas corporativas, normativas tributarias y modelado de procesos de negocio, aportando criterio para fintech y sistemas de gestión.",
      },
    },
  ],
  languages: [
    {
      name: { en: "Spanish", es: "Español" },
      level: { en: "Native", es: "Nativo" },
    },
    {
      name: { en: "English", es: "Inglés" },
      level: { en: "Intermediate (B1), TECSUP-CONVERSA certificate", es: "Intermedio (B1), certificado TECSUP-CONVERSA" },
    },
  ],
};
