export type ProjectStatus = "live" | "in-progress" | "concept";

export interface Project {
  slug: string;
  title: { en: string; es: string };
  shortTitle: string;
  category: "saas-ai" | "fintech" | "cloud-enterprise" | "mobile-iot" | "creative-web";
  categoryLabel: { en: string; es: string };
  summary: { en: string; es: string };
  role: { en: string; es: string };
  year: number;
  technologies: string[];
  coverImage: string;
  video?: string;
  gallery?: string[];
  liveUrl?: string;
  repositoryUrl?: string;
  featured: boolean;
  status: ProjectStatus;
  metrics: Array<{ label: { en: string; es: string }; value: string }>;
  problem: { en: string; es: string };
  goalsConstraints: { en: string; es: string };
  approach: { en: string; es: string };
  solution: { en: string; es: string };
  engineeringDecisions: {
    architecture: { en: string; es: string };
    apisAndState: { en: string; es: string };
    dataPersistence: { en: string; es: string };
    performanceAndSecurity: { en: string; es: string };
  };
  resultsLearnings: {
    measuredResults?: { en: string; es: string };
    verifiableFeatures: { en: string; es: string };
    learnings: { en: string; es: string };
    whatIWouldChange?: { en: string; es: string };
  };
  nextSteps: { en: string; es: string };
}

export const PROJECTS: Project[] = [
{
  "slug": "portafolio-voz",
  "shortTitle": "Portafolio de voz y audio",
  "title": {
    "es": "Portafolio de voz — Voz peruana. Oído de productor.",
    "en": "Voice Portfolio — Peruvian Voice. A Producer’s Ear."
  },
  "category": "creative-web",
  "categoryLabel": {
    "es": "Web creativa & Audio",
    "en": "Creative Web & Audio"
  },
  "summary": {
    "es": "Desarrollé mi portafolio bilingüe de voz y audio para presentar grabación en español peruano, mezcla vocal y experiencia en datos de voz para IA. Incluye controles de audio, experiencia, equipo y contacto.",
    "en": "I developed my bilingual voice and audio portfolio to present Peruvian Spanish recording, vocal mixing, and experience with voice data for AI. It includes audio controls, experience, equipment, and contact information."
  },
  "role": {
    "es": "Diseño y desarrollo web",
    "en": "Web Design & Development"
  },
  "year": 2026,
  "technologies": [
    "HTML",
    "CSS",
    "JavaScript",
    "HTML Audio",
    "GitHub Pages"
  ],
  "coverImage": "/images/projects/portafolio-voz/portada.png",
  "liveUrl": "https://dennys3mf.github.io/portafolio-voz/?v=2",
  "featured": true,
  "status": "live",
  "metrics": [],
  "problem": {
    "es": "Presentar mi trabajo de voz y producción de audio en un espacio propio, reuniendo especialidades, experiencia, herramientas y contacto para posibles colaboraciones.",
    "en": "Present my voice and audio production work in one place, bringing together specialties, experience, tools, and contact information for potential collaborations."
  },
  "goalsConstraints": {
    "es": "Crear un sitio de una sola página, bilingüe y adaptable a distintas pantallas, con una identidad visual centrada en el estudio de grabación. Ofrecer controles de audio sin publicar grabaciones que todavía no están disponibles.",
    "en": "Create a bilingual, responsive single-page website with a recording-studio visual identity. Provide audio controls without presenting unavailable recordings as published demos."
  },
  "approach": {
    "es": "Organicé el contenido en muestras, experiencia, presentación personal, equipo y contacto. La portada combina tipografía editorial, una fotografía de micrófono y controles para cuatro tipos de muestra: voz natural, lectura para IA, mezcla vocal y narración expresiva.",
    "en": "I organized the content into samples, experience, a personal introduction, equipment, and contact. The cover combines editorial typography, microphone imagery, and controls for four sample types: natural voice, AI reading, vocal mixing, and expressive narration."
  },
  "solution": {
    "es": "Un portafolio estático ES/EN con presentación de servicios de voz y audio, previsualización de archivos locales, descargas del CV en ambos idiomas y contacto por correo. Las muestras públicas permanecen señaladas como pendientes.",
    "en": "A static ES/EN portfolio with voice and audio services, local-file previews, CV downloads in both languages, and email contact. Public audio samples are explicitly marked as pending."
  },
  "engineeringDecisions": {
    "architecture": {
      "es": "HTML, CSS y JavaScript sin framework ni dependencias de instalación. El sitio se publica como archivos estáticos en GitHub Pages.",
      "en": "HTML, CSS, and JavaScript without a framework or installation dependencies. The site is published as static files on GitHub Pages."
    },
    "apisAndState": {
      "es": "JavaScript actualiza los textos, el idioma del documento y el estado de los controles ES/EN. La reproducción utiliza elementos de audio del navegador y URL de objetos para los archivos seleccionados localmente.",
      "en": "JavaScript updates text, document language, and ES/EN control states. Playback uses browser audio elements and object URLs for locally selected files."
    },
    "dataPersistence": {
      "es": "El contenido y las traducciones forman parte de los archivos del sitio. La previsualización de audio es temporal: no sube los archivos seleccionados ni los guarda como muestras públicas.",
      "en": "Content and translations are part of the site files. Audio previews are temporary: selected files are neither uploaded nor saved as public samples."
    },
    "performanceAndSecurity": {
      "es": "La imagen del estudio utiliza WebP y el script carga de forma diferida. El sitio incluye navegación por secciones, enlace para saltar al contenido y etiquetas accesibles en los controles de idioma y audio.",
      "en": "The studio image uses WebP and the script loads with defer. The site includes section navigation, a skip-to-content link, and accessible labels for language and audio controls."
    }
  },
  "resultsLearnings": {
    "verifiableFeatures": {
      "es": "Sitio público con cambio ES/EN, cuatro categorías de muestra, previsualización local de audio, secciones de experiencia y equipo, CV descargables y enlace de contacto.",
      "en": "A public site with ES/EN switching, four sample categories, local audio previews, experience and equipment sections, downloadable CVs, and a contact link."
    },
    "learnings": {
      "es": "El proyecto reúne mi perfil técnico y mi trabajo con sonido. La implementación distingue entre una previsualización privada en el navegador y una grabación publicada para que la disponibilidad de las muestras sea clara.",
      "en": "The project brings together my technical background and audio work. The implementation distinguishes a private browser preview from a published recording so sample availability remains clear."
    }
  },
  "nextSteps": {
    "es": "Publicar muestras propias o autorizadas de voz natural, lectura para IA, mezcla vocal y narración, y actualizar el aviso de disponibilidad cuando estén listas.",
    "en": "Publish owned or authorized natural voice, AI reading, vocal mixing, and narration samples, then update the availability notice when they are ready."
  }
},
{
  "slug": "fritzgym",
  "shortTitle": "FritzGym",
  "title": {
    "es": "FritzGym — Sitio web y guías de entrenamiento para gimnasio",
    "en": "FritzGym — Gym Website and Training Guides"
  },
  "category": "cloud-enterprise",
  "categoryLabel": {
    "es": "Desarrollo web para negocios",
    "en": "Business Web Development"
  },
  "summary": {
    "es": "Desarrollé el sitio web de Fritz Gym, en Socabaya, Arequipa: catálogo de máquinas con búsqueda, filtros por grupo muscular, tutoriales en video, códigos QR y un panel para administrar fichas y anuncios.",
    "en": "I developed the website for Fritz Gym in Socabaya, Arequipa: a searchable machine catalog with muscle-group filters, video tutorials, QR codes, and an admin panel for machine guides and announcements."
  },
  "role": {
    "es": "Desarrollador web",
    "en": "Web Developer"
  },
  "year": 2026,
  "technologies": [
    "Python",
    "Django",
    "HTML",
    "CSS",
    "JavaScript",
    "QR Codes",
    "Heroku"
  ],
  "coverImage": "/images/projects/fritzgym/portada.png",
  "gallery": [
    "/images/projects/fritzgym/catalogo.png",
    "/images/projects/fritzgym/guias.png",
    "/images/projects/fritzgym/administracion.png"
  ],
  "liveUrl": "https://fritzgym-81c41d2ae6dc.herokuapp.com/",
  "featured": true,
  "status": "live",
  "metrics": [],
  "problem": {
    "es": "El proyecto reúne dos necesidades del gimnasio: presentar su propuesta y facilitar la consulta de las máquinas y su técnica de uso. El equipo también necesita mantener las fichas, los tutoriales y los anuncios desde un mismo lugar.",
    "en": "The project brings together two gym needs: presenting its offering and making machine instructions easy to find. Staff also need a single place to maintain machine guides, tutorials, and announcements."
  },
  "goalsConstraints": {
    "es": "Organizar las máquinas por grupo muscular, permitir búsquedas por nombre o descripción y ofrecer acceso directo a cada guía mediante un código QR. Mantener una identidad visual coherente entre el sitio público y el acceso administrativo.",
    "en": "Organize machines by muscle group, support searches by name or description, and provide direct access to each guide through a QR code. Keep the public site and admin sign-in visually consistent."
  },
  "approach": {
    "es": "Estructuré el sitio alrededor de un catálogo de máquinas, con fichas individuales, videos de técnica y filtros. Completé la experiencia con información del gimnasio, sede y horarios, y personalicé la administración de Django para gestionar el contenido.",
    "en": "I structured the site around a machine catalog with individual guides, technique videos, and filters. I added gym information, location and opening hours, and customized Django administration for content management."
  },
  "solution": {
    "es": "Un sitio web para Fritz Gym que combina presentación del gimnasio, búsqueda de equipos y formación en sala. Cada máquina tiene una ficha y un código QR; el panel administrativo permite gestionar máquinas, enlaces de tutoriales y anuncios.",
    "en": "A website for Fritz Gym combining the gym presentation, equipment discovery, and in-gym learning. Each machine has a guide and QR code; the admin panel manages machines, tutorial links, and announcements."
  },
  "engineeringDecisions": {
    "architecture": {
      "es": "Aplicación Django con modelos para máquinas y anuncios, vistas del catálogo y de detalle, y plantillas HTML para el sitio público. Despliegue en Heroku.",
      "en": "A Django application with machine and announcement models, catalog and detail views, and HTML templates for the public website. Deployed on Heroku."
    },
    "apisAndState": {
      "es": "La búsqueda y el filtro muscular se reciben como parámetros de la URL y se aplican con el ORM de Django. Las fichas incorporan tutoriales de YouTube.",
      "en": "Search terms and muscle-group filters are passed in URL parameters and applied through the Django ORM. Machine guides include YouTube tutorials."
    },
    "dataPersistence": {
      "es": "Los modelos relacionan cada máquina con su descripción, grupo muscular y video. Los anuncios incluyen contenido, imagen opcional y un estado que permite mostrarlos u ocultarlos.",
      "en": "Models store each machine’s description, muscle group, and video. Announcements include content, an optional image, and a visibility flag."
    },
    "performanceAndSecurity": {
      "es": "El acceso administrativo utiliza la autenticación de Django. Los enlaces de video se validan antes de guardarse y los códigos QR se generan para la dirección de la ficha de cada máquina.",
      "en": "Administrative access uses Django authentication. Video links are validated before saving, and QR codes are generated for each machine guide’s URL."
    }
  },
  "resultsLearnings": {
    "verifiableFeatures": {
      "es": "Sitio público disponible con buscador, filtros musculares, fichas de máquinas, videos de técnica y códigos QR. Las capturas muestran la portada, el catálogo de guías y el acceso al panel administrativo.",
      "en": "A public website with search, muscle-group filters, machine guides, technique videos, and QR codes. The screenshots show the homepage, guide catalog, and admin sign-in."
    },
    "learnings": {
      "es": "El proyecto conecta el desarrollo web para un negocio local con la formación de sus usuarios: una misma ficha puede encontrarse desde el catálogo o abrirse directamente mediante un QR en sala.",
      "en": "The project connects web development for a local business with user education: the same guide can be found in the catalog or opened directly through an in-gym QR code."
    }
  },
  "nextSteps": {
    "es": "Como evolución posible, ampliar el catálogo de guías y recoger comentarios del equipo del gimnasio para priorizar mejoras.",
    "en": "A possible next step is to expand the guide catalog and gather gym staff feedback to prioritize improvements."
  }
},
  {
    slug: "ahorratiempo",
    title: {
      en: "AhorraTiempo — Public-Services Guidance Platform with an AI Assistant (RAG)",
      es: "AhorraTiempo — Plataforma de Orientación Ciudadana con Asistente de IA (RAG)",
    },
    shortTitle: "ahorratiempo.pe",
    category: "saas-ai",
    categoryLabel: {
      en: "AI & Citizen Tech",
      es: "IA & Tecnología Ciudadana",
    },
    summary: {
      en: "A live platform that helps people in Peru find official information about public procedures, with LOTA IA, an assistant that answers from a catalog of about 3,033 procedures from 41 public institutions.",
      es: "Plataforma en producción que ayuda a las personas en Perú a encontrar información oficial sobre trámites públicos, con LOTA IA, un asistente que responde a partir de un catálogo de aproximadamente 3.033 trámites de 41 entidades públicas.",
    },
    role: {
      en: "Founder & Full Stack Developer",
      es: "Fundador y Desarrollador Full Stack",
    },
    year: 2025,
    status: "live",
    featured: true,
    technologies: [
      "React 18",
      "TypeScript",
      "Vite",
      "Cloudflare Workers",
      "Workers AI",
      "Cloudflare D1",
      "Vectorize",
      "Firebase",
      "Culqi",
    ],
    coverImage: "/images/projects/ahorratiempo-preview.webp",
    video: "/videos/ahorratiempo.mp4",
    liveUrl: "https://ahorratiempo.pe",
    metrics: [],
    problem: {
      en: "Information about public procedures in Peru is spread across many official portals, which makes it hard for people to know where to start and which link is the official one.",
      es: "La información sobre trámites públicos en Perú está dispersa en muchos portales oficiales, lo que dificulta saber por dónde empezar y cuál es el enlace oficial.",
    },
    goalsConstraints: {
      en: "Bring procedures from many public institutions into one searchable catalog, keep links pointing to official sources, and let people ask questions in plain Spanish.",
      es: "Reunir trámites de muchas entidades públicas en un catálogo consultable, mantener los enlaces apuntando a fuentes oficiales y permitir hacer preguntas en lenguaje natural.",
    },
    approach: {
      en: "I designed, built and deployed the platform myself: a data pipeline to build the catalog, a web front end to browse it, and an assistant that retrieves relevant procedures before answering.",
      es: "Diseñé, desarrollé y desplegué la plataforma: un pipeline de datos para construir el catálogo, un frontend web para consultarlo y un asistente que recupera los trámites relevantes antes de responder.",
    },
    solution: {
      en: "A React 18 + TypeScript + Vite web app on Cloudflare Workers. LOTA IA uses Meta Llama 3.2 on Workers AI with hybrid RAG retrieval (D1 full-text search + Vectorize embeddings). Online payments are handled with Culqi, and the platform also uses Firebase.",
      es: "Aplicación web con React 18, TypeScript y Vite sobre Cloudflare Workers. LOTA IA usa Meta Llama 3.2 en Workers AI con recuperación RAG híbrida (búsqueda de texto completo en D1 + embeddings en Vectorize). Los pagos en línea se procesan con Culqi y la plataforma también usa Firebase.",
    },
    engineeringDecisions: {
      architecture: {
        en: "Single-page front end built with React 18, TypeScript and Vite, served and backed by Cloudflare Workers.",
        es: "Frontend de una sola página con React 18, TypeScript y Vite, servido y respaldado por Cloudflare Workers.",
      },
      apisAndState: {
        en: "REST APIs and Server-Sent Events (SSE) to stream the assistant's answers.",
        es: "APIs REST y Server-Sent Events (SSE) para transmitir las respuestas del asistente.",
      },
      dataPersistence: {
        en: "Procedure catalog stored in Cloudflare D1 with FTS5 full-text search, plus embeddings in Vectorize for semantic retrieval. The catalog is built by a Node.js + Cheerio extraction pipeline.",
        es: "Catálogo de trámites en Cloudflare D1 con búsqueda de texto completo FTS5, más embeddings en Vectorize para la recuperación semántica. El catálogo se construye con un pipeline de extracción en Node.js y Cheerio.",
      },
      performanceAndSecurity: {
        en: "Official links are validated so the assistant points people to the institution's own pages.",
        es: "Los enlaces oficiales se validan para que el asistente dirija a las páginas de cada entidad.",
      },
    },
    resultsLearnings: {
      verifiableFeatures: {
        en: "Live at ahorratiempo.pe: browse procedures by institution and category, and ask LOTA IA questions about them.",
        es: "En producción en ahorratiempo.pe: consulta de trámites por entidad y categoría, y preguntas a LOTA IA sobre ellos.",
      },
      learnings: {
        en: "Combining keyword search with embeddings gives the assistant better context than either method alone, especially for official procedure names.",
        es: "Combinar búsqueda por palabras clave con embeddings da al asistente mejor contexto que cualquiera de los dos métodos por separado, sobre todo con nombres oficiales de trámites.",
      },
    },
    nextSteps: {
      en: "Keep expanding and updating the procedure catalog.",
      es: "Seguir ampliando y actualizando el catálogo de trámites.",
    },
  },
  {
    slug: "safety-helmet-iot",
    title: {
      en: "Safety Helmet IoT — Industrial Worker Safety Telemetry & Emergency Broadcast",
      es: "Safety Helmet IoT — Telemetría de Seguridad Industrial y Alerta de Emergencia",
    },
    shortTitle: "Safety Helmet IoT",
    category: "mobile-iot",
    categoryLabel: {
      en: "Industrial IoT & Telemetry",
      es: "IoT Industrial & Telemetría",
    },
    summary: {
      en: "Smart industrial safety helmet embedding physical impact detection, toxic gas sensors, and GPS telemetry to protect workers in hazardous mining and construction environments.",
      es: "Casco de seguridad inteligente para faenas mineras y construcción que detecta impactos físicos por golpes o caídas, concentración de gases tóxicos y geolocalización para rescate inmediato.",
    },
    role: {
      en: "Embedded Systems & IoT Backend Developer",
      es: "Desarrollador de Sistemas Embebidos & IoT",
    },
    year: 2024,
    status: "live",
    featured: true,
    technologies: [
      "C++ / Embedded",
      "Arduino Hardware",
      "MQ-2 Gas Sensor",
      "Accelerometer (G-Force)",
      "GPS Telemetry",
      "Python Worker",
      "Realtime Dashboard",
    ],
    coverImage: "/images/projects/safety-helmet-preview.webp",
    video: "/videos/casco-inteligente.mp4",
    repositoryUrl: "https://github.com/dennys3mf/Proyecto-Casco-Seguridad-IoT",
    metrics: [],
    problem: {
      en: "In subterranean mining and heavy construction, worker injuries from rockfalls or toxic gas leaks often go undetected until it is too late. Supervisors needed an automated telemetry system to receive instant emergency alerts with coordinates.",
      es: "En minería subterránea y construcción, los accidentes por caída de material o acumulación de gases peligrosos ocurren sin aviso inmediato. Los supervisores requerían un sistema que alerte al centro de control al instante con la ubicación exacta del operario.",
    },
    goalsConstraints: {
      en: "Ensure real-time alert trigger in under 2 seconds, eliminate false alarms from ordinary construction vibrations, and keep power consumption low.",
      es: "Garantizar disparo de alerta en menos de 2 segundos, filtrar falsos positivos causados por vibraciones de obra y mantener bajo consumo energético.",
    },
    approach: {
      en: "Combined low-level C++ embedded signal processing with a Python telemetry listener that syncs live hardware events directly to a centralized supervision database.",
      es: "Combiné procesamiento de señales en C++ sobre microcontrolador con un listener en Python que ingesta la telemetría y actualiza la base de control en tiempo real.",
    },
    solution: {
      en: "A working physical prototype integrating a 3-axis accelerometer for sudden G-force decelerations, MQ-2 analog sensor for flammable and toxic gas detection, and a GPS module broadcasting emergency alerts via serial radio telemetry.",
      es: "Un prototipo físico operativo que integra acelerómetro de 3 ejes para registrar caídas o golpes bruscos, sensor analógico MQ-2 calibrado para gases y módulo GPS que transmite alertas de emergencia.",
    },
    engineeringDecisions: {
      architecture: {
        en: "Embedded microcontroller firmware in C++ communicating over serial packet protocol with a backend Python telemetry ingestion pipeline.",
        es: "Firmware en C++ sobre microcontrolador con protocolo serial empaquetado y worker de ingestión en Python.",
      },
      apisAndState: {
        en: "Digital threshold filtering on accelerometer raw values to prevent false triggers caused by standard power tools.",
        es: "Filtrado digital de umbrales sobre datos crudos de aceleración para ignorar vibraciones mecánicas habituales en obra.",
      },
      dataPersistence: {
        en: "High-frequency time-series event storage recording ambient gas PPM and impact events with GPS coordinate timestamps.",
        es: "Registro temporal de eventos de alta frecuencia que almacena concentración de gases PPM y caídas con marca GPS.",
      },
      performanceAndSecurity: {
        en: "Sub-1.5 second alert turnaround from physical impact to database record update.",
        es: "Tiempo de respuesta inferior a 1.5 segundos desde el impacto físico hasta el registro en la base de datos.",
      },
    },
    resultsLearnings: {
      verifiableFeatures: {
        en: "Live demonstration video showing serial console stream and instant database synchronization.",
        es: "Demostración en video con monitor serial en tiempo real y sincronización inmediata con la base de datos.",
      },
      learnings: {
        en: "IoT engineering requires tight calibration between hardware noise filters and software thresholds to prevent alert fatigue.",
        es: "La ingeniería IoT exige calibración rigurosa entre el filtrado analógico de hardware y los umbrales de software para evitar fatiga de alertas.",
      },
    },
    nextSteps: {
      en: "Miniaturizing the circuit board onto a custom PCB with LoRaWAN wireless mesh networking for deep subterranean shafts.",
      es: "Miniaturización del circuito en PCB a medida e integración de red inalámbrica mallada LoRaWAN para túneles subterráneos.",
    },
  },
  {
    slug: "chansa-app",
    title: {
      en: "CHANSA — On-Demand Mobile Marketplace for Verified Home Contractors",
      es: "CHANSA — Marketplace Móvil On-Demand de Servicios Técnicos para el Hogar",
    },
    shortTitle: "CHANSA App",
    category: "mobile-iot",
    categoryLabel: {
      en: "Mobile App & Marketplace",
      es: "App Móvil & Marketplace",
    },
    summary: {
      en: "On-demand mobile marketplace connecting homeowners and businesses with verified trade contractors, featuring real-time chat, location-based matching, and direct job scheduling.",
      es: "Marketplace móvil bajo demanda que conecta a propietarios y empresas con técnicos certificados, con chat en tiempo real, geolocalización y cotizaciones directas.",
    },
    role: {
      en: "Mobile App Architect & Flutter Developer",
      es: "Arquitecto Móvil & Desarrollador Flutter",
    },
    year: 2024,
    status: "in-progress",
    featured: false,
    technologies: [
      "Flutter 3",
      "Dart",
      "Firebase Firestore",
      "Firebase Auth",
      "Google Geolocation API",
      "BLoC Pattern",
      "Push Notifications",
    ],
    coverImage: "/images/projects/chansa-app-preview.webp",
    repositoryUrl: "https://github.com/dennys3mf",
    metrics: [],
    problem: {
      en: "Informal trade services in Latin America suffer from low trust and lack of credential verification. Users needed an intuitive app to find verified nearby technicians with clear pricing and secure messaging.",
      es: "El sector de oficios y servicios técnicos en Latinoamérica opera con desconfianza. Se requería una aplicación moderna para encontrar técnicos verificados por cercanía GPS con cotizaciones transparentes.",
    },
    goalsConstraints: {
      en: "Build a single performant codebase for iOS and Android maintaining 60 FPS scrolling and offline message synchronization in low-signal areas.",
      es: "Construir una base de código única para iOS y Android que mantenga 60 FPS y sincronice mensajes en áreas con señal intermitente.",
    },
    approach: {
      en: "Architected the application using Flutter and the BLoC pattern, separating UI components from business logic, and backed by reactive Firebase Firestore listeners.",
      es: "Diseñé la aplicación en Flutter bajo el patrón BLoC, desacoplando la interfaz de la lógica de negocio, con sincronización reactiva en Firebase Firestore.",
    },
    solution: {
      en: "Cross-platform mobile application featuring contractor profiles, live location radius queries, peer-to-peer real-time messaging, and service scheduling.",
      es: "Aplicación móvil multiplataforma con perfiles de contratistas, consultas geoespaciales por radio, mensajería en tiempo real y agendamiento de servicios.",
    },
    engineeringDecisions: {
      architecture: {
        en: "Clean BLoC (Business Logic Component) architecture in Dart ensuring state transitions are predictable and testable.",
        es: "Arquitectura limpia BLoC en Dart para garantizar transiciones de estado predecibles y testeables.",
      },
      apisAndState: {
        en: "Reactive Firestore streams for live chat and push notifications via Firebase Cloud Messaging.",
        es: "Streams reactivos de Firestore para mensajería y notificaciones push con Firebase Cloud Messaging.",
      },
      dataPersistence: {
        en: "Local Firestore cache allowing users to review messages, profiles, and past orders without active network.",
        es: "Caché local de Firestore para revisar cotizaciones, mensajes y perfiles incluso sin conexión activa.",
      },
      performanceAndSecurity: {
        en: "Lazy-loaded image caches and memory optimization maintaining 60 FPS frame rates during heavy list scrolling.",
        es: "Carga perezosa de avatares e imágenes en memoria para sostener 60 FPS constantes en listas extensas.",
      },
    },
    resultsLearnings: {
      verifiableFeatures: {
        en: "Production prototype with 95% shared code between iOS and Android, sub-200ms chat latency, and complete onboarding flow.",
        es: "Prototipo funcional con 95% de código compartido entre iOS y Android, latencia de chat inferior a 200 ms y flujo completo de registro.",
      },
      learnings: {
        en: "State management with BLoC scales exceptionally well for complex interactive apps with multiple concurrent asynchronous streams.",
        es: "El patrón BLoC simplifica enormemente la gestión de flujos reactivos concurrentes en aplicaciones móviles complejas.",
      },
    },
    nextSteps: {
      en: "Integrating digital escrow payment handling so fees are released only when customers confirm satisfactory work completion.",
      es: "Integración de pagos en custodia (escrow) para liberar fondos únicamente cuando el cliente apruebe el servicio completado.",
    },
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
