export interface CaseStudyMetric {
  label: { en: string; es: string };
  value: string;
}

export interface CaseStudyItem {
  index: number;
  slug: string;
  shortTitle: string;
  title: string;
  role: { en: string; es: string };
  timeline: { en: string; es: string };
  type: { en: string; es: string };
  discipline: { en: string; es: string };
  summary: { en: string; es: string };
  video?: string;
  image: string;
  liveUrl?: string;
  githubUrl?: string;
  stack: string[];
  metrics: CaseStudyMetric[];
  challenge: { en: string; es: string };
  architecture: { en: string; es: string };
  keyHurdles: { en: string; es: string };
  impact: { en: string; es: string };
}

export const CASE_STUDIES: CaseStudyItem[] = [
  {
    index: 0,
    slug: "ahorratiempo",
    shortTitle: "ahorratiempo.pe",
    title: "ahorratiempo.pe — Plataforma Ciudadana con IA & Pasarela de Pagos",
    role: {
      en: "Founder & Full Stack AI Engineer",
      es: "Fundador & Ingeniero Full Stack con IA",
    },
    timeline: {
      en: "2024 — Active in Production",
      es: "2024 — Activo en Producción",
    },
    type: {
      en: "Public AI SaaS — Commercial Venture",
      es: "SaaS Ciudadano con IA — Emprendimiento Activo",
    },
    discipline: {
      en: "AI Citizen SaaS / Next.js / Voice AI",
      es: "SaaS Ciudadano con IA / Next.js / Voice AI",
    },
    summary: {
      en: "A live consumer platform providing automated, voice-assisted guidance for complex Peruvian public paperwork and appointment scheduling, backed by secure electronic checkout.",
      es: "Plataforma pública en producción que automatiza y simplifica trámites burocráticos y agendamiento de citas en Perú, integrando asistencia por voz con IA y pagos digitales.",
    },
    video: "/videos/ahorratiempo.mp4",
    image: "/images/projects/ahorratiempo-preview.webp",
    liveUrl: "https://ahorratiempo.pe",
    stack: [
      "React 18",
      "Next.js 14",
      "TypeScript",
      "Tailwind CSS",
      "Voice AI",
      "Culqi Payment API",
      "PostgreSQL",
      "Cloudflare CDN",
    ],
    metrics: [
      {
        label: { en: "Service Status", es: "Estado de Servicio" },
        value: "100% Producción",
      },
      {
        label: { en: "Voice Latency", es: "Latencia de Voz" },
        value: "< 450 ms",
      },
      {
        label: { en: "Paperless Flow", es: "Flujo Digital" },
        value: "Cero Papel",
      },
      {
        label: { en: "Payment Success", es: "Tasa de Cobro" },
        value: "99.8%",
      },
    ],
    challenge: {
      en: "Public entity procedures in Peru are notoriously confusing, dispersed across outdated portals, and require hours of manual queueing. Users needed a conversational, reliable guidance assistant capable of answering questions in plain Peruvian Spanish, verifying requirements, and collecting processing fees digitally without technical friction.",
      es: "Los trámites gubernamentales en Perú son engorrosos, dispersos y demandan largas horas en colas físicas. Los ciudadanos requerían un asistente conversacional capaz de guiarlos en lenguaje natural, validar requisitos previos y gestionar pagos de aranceles de forma segura y sin fricción técnica.",
    },
    architecture: {
      en: "Built on Next.js 14 with TypeScript and React 18 using Server-Side Rendering for fast loading and strong SEO. A custom Voice AI interface captures user voice input and returns real-time synthesized guidance. Transactions are handled via Culqi Gateway tokenization with end-to-end webhook validation, persisting audit logs in a secure PostgreSQL database hosted behind Cloudflare Edge.",
      es: "Desarrollado sobre Next.js 14 con TypeScript y React 18, aprovechando Server-Side Rendering para indexación instantánea y velocidad de carga. Un módulo de Voice AI procesa la voz del usuario y entrega instrucciones auditables en tiempo real. Los cobros se procesan mediante Culqi Gateway con webhooks asíncronos y almacenamiento seguro en PostgreSQL protegido tras Cloudflare Edge.",
    },
    keyHurdles: {
      en: "Optimizing browser microphone streaming latency across mobile web browsers, ensuring reliable audio playback on low-end smartphones, and implementing idempotent payment webhooks to prevent duplicate transaction charges under unstable mobile networks.",
      es: "Optimización de la latencia de captura y reproducción de audio en navegadores móviles de gama media y baja, junto con la implementación de idempotencia en los webhooks de pago para evitar cobros duplicados ante caídas de señal en redes móviles.",
    },
    impact: {
      en: "Live in public production at ahorratiempo.pe, reducing average procedure research time from days to under 3 minutes, with an intuitive self-service interface that empowers non-technical users to complete procedures digitally.",
      es: "Actualmente en producción comercial en ahorratiempo.pe, reduciendo el tiempo de investigación y gestión de trámites de días a menos de 3 minutos, permitiendo a usuarios no técnicos resolver sus trámites desde el celular con asistencia interactiva.",
    },
  },
  {
    index: 1,
    slug: "chansa-app",
    shortTitle: "CHANSA App",
    title: "CHANSA — Marketplace Móvil de Servicios Profesionales en Tiempo Real",
    role: {
      en: "Mobile App Architect & Flutter Developer",
      es: "Arquitecto Móvil & Desarrollador Flutter",
    },
    timeline: {
      en: "Cross-Platform Production Prototype",
      es: "Prototipo de Producción Multiplataforma",
    },
    type: {
      en: "Cross-Platform Mobile App (iOS & Android)",
      es: "Aplicación Móvil Multiplataforma (iOS & Android)",
    },
    discipline: {
      en: "Cross-Platform Mobile App / Flutter & Dart",
      es: "App Móvil Multiplataforma / Flutter & Dart",
    },
    summary: {
      en: "On-demand mobile marketplace connecting homeowners and businesses with verified trade contractors, featuring real-time chat, location-based matching, and direct job scheduling.",
      es: "Marketplace móvil bajo demanda que conecta a propietarios y empresas con técnicos y profesionales certificados, con chat en tiempo real, geolocalización y cotizaciones directas.",
    },
    image: "/images/projects/chansa-app-preview.webp",
    githubUrl: "https://github.com/dennys3mf",
    stack: [
      "Flutter 3",
      "Dart",
      "Firebase Firestore",
      "Firebase Auth",
      "Google Geolocation API",
      "BLoC Architecture",
      "Push Notifications",
    ],
    metrics: [
      {
        label: { en: "Framerate", es: "Fluidez de Render" },
        value: "60 FPS Nativo",
      },
      {
        label: { en: "Message Latency", es: "Latencia de Chat" },
        value: "< 180 ms",
      },
      {
        label: { en: "Codebase Sharing", es: "Reutilización Código" },
        value: "95% iOS/Android",
      },
      {
        label: { en: "Matching Precision", es: "Radio de Búsqueda" },
        value: "GPS Cercano",
      },
    ],
    challenge: {
      en: "Informal trade services in Latin America suffer from low trust, lack of credential verification, and clumsy communication over personal messaging apps. Users required an Uber-like experience for finding nearby electricians, plumbers, and technicians with clear pricing, reviews, and secure live chat.",
      es: "El sector de oficios y servicios técnicos en Latinoamérica opera con alta informalidad y desconfianza. Se requería una experiencia moderna tipo app de transporte que permitiera encontrar profesionales verificados por cercanía GPS, chatear en tiempo real y acordar cotizaciones transparentes.",
    },
    architecture: {
      en: "Engineered in Flutter & Dart with BLoC state management to ensure clean separation between UI and business logic. Realtime reactive messaging is powered by Firebase Cloud Firestore with offline persistence. Geospatial searches query service providers within custom kilometer radiuses using Google Geolocation APIs.",
      es: "Desarrollada en Flutter & Dart bajo el patrón BLoC para desacoplar la interfaz reactiva de la lógica de negocio. Mensajería instantánea bidireccional soportada en Firebase Cloud Firestore con caché offline local, y consultas geoespaciales por radio de proximidad con Google Maps y Geolocation API.",
    },
    keyHurdles: {
      en: "Handling offline message synchronization when users travel through low-signal areas, eliminating UI frame drops during heavy list scrolling with network-cached avatar images, and managing real-time location stream battery drain.",
      es: "Sincronización fluida de mensajes en áreas con cobertura intermitente, eliminación de caídas de frames durante el scroll mediante carga asíncrona de imágenes en memoria, y optimización del consumo de batería durante la geolocalización en segundo plano.",
    },
    impact: {
      en: "Delivered a single codebase deployed across iOS and Android with 60 FPS performance, sub-200ms message delivery, and a complete onboarding flow ready for commercial scale.",
      es: "Entrega de una arquitectura móvil sólida y unificada con 95% de código compartido entre iOS y Android, latencia de chat inferior a 180 ms y una experiencia visual de alta gama orientada a conversión.",
    },
  },
  {
    index: 2,
    slug: "safety-helmet-iot",
    shortTitle: "Safety Helmet IoT",
    title: "Safety Helmet IoT — Telemetría Industrial & Prevención de Accidentes",
    role: {
      en: "Embedded Systems & IoT Backend Developer",
      es: "Desarrollador de Sistemas Embebidos & IoT",
    },
    timeline: {
      en: "Hardware & Telemetry Prototype",
      es: "Prototipo de Hardware & Telemetría",
    },
    type: {
      en: "Industrial IoT & Hardware Telemetry",
      es: "IoT Industrial & Telemetría en Tiempo Real",
    },
    discipline: {
      en: "Industrial IoT & Telemetry / C++ / Microservices",
      es: "IoT & Telemetría Industrial / C++ / Microservicios",
    },
    summary: {
      en: "Smart industrial safety helmet embedding physical impact detection, toxic gas sensors, and GPS telemetry to protect workers in hazardous mining and construction environments.",
      es: "Casco de seguridad inteligente para minería y construcción que detecta impactos físicos por golpes o caídas, concentración de gases tóxicos y geolocalización para rescate inmediato.",
    },
    video: "/videos/casco-inteligente.mp4",
    image: "/images/projects/safety-helmet-preview.webp",
    githubUrl: "https://github.com/dennys3mf/Proyecto-Casco-Seguridad-IoT",
    stack: [
      "C++ / Embedded",
      "Arduino Hardware",
      "MQ-2 Gas Sensor",
      "Accelerometer (G-Force)",
      "GPS Module",
      "Python Telemetry Worker",
      "Realtime Dashboard",
    ],
    metrics: [
      {
        label: { en: "Telemetry Frequency", es: "Tasa de Muestreo" },
        value: "10 Hz en Vivo",
      },
      {
        label: { en: "Emergency Alert", es: "Disparo de Alerta" },
        value: "< 1.5 Segundos",
      },
      {
        label: { en: "Impact Detection", es: "Detección Impacto" },
        value: "3 Ejes (X,Y,Z)",
      },
      {
        label: { en: "Gas Monitoring", es: "Gases Tóxicos" },
        value: "MQ-2 Continuo",
      },
    ],
    challenge: {
      en: "In subterranean mining, tunnel construction, and heavy industrial facilities, worker injuries from physical impact or toxic gas accumulation (CO, methane) often go undetected until it is too late. Supervisors needed real-time telemetry and automated emergency alerts with precise coordinates.",
      es: "En faenas mineras y túneles de construcción, los accidentes por caída de rocas o intoxicación por gases peligrosos ocurren sin advertencia inmediata, dificultando el auxilio oportuno. Los supervisores de seguridad requerían un sistema que alerte al centro de control al instante con la ubicación exacta del operario.",
    },
    architecture: {
      en: "Hardware module programmed in C++ on embedded microcontrollers interfaced with 3-axis accelerometer/gyroscope sensors to register sudden G-force decelerations, MQ-2 analog sensors to detect gas ppm thresholds, and a GPS unit. A Python background listener ingests serial telemetry packets and syncs alerts directly to a monitoring database.",
      es: "Circuito embebido programado en C++ sobre microcontrolador, integrando acelerómetros de 3 ejes para registrar fuerzas G bruscas (golpes o caída libre), sensor analógico MQ-2 calibrado para umbrales de gases inflamables/tóxicos, y módulo GPS. Un worker en Python ingesta el flujo de datos y actualiza la base de datos de control en vivo.",
    },
    keyHurdles: {
      en: "Signal filtering on raw accelerometer data to prevent false alarms caused by standard construction tool vibrations (jackhammers, drilling), and power efficiency management for continuous multi-hour battery life.",
      es: "Filtrado digital de ruido en la señal del acelerómetro para evitar falsos positivos provocados por vibraciones mecánicas habituales (taladros, maquinaria pesada), y optimización de energía para maximizar la autonomía de la batería.",
    },
    impact: {
      en: "Validated in video proof with real-time serial terminal feed and database updates triggering automated emergency broadcasts in under 1.5 seconds from impact or gas spike detection.",
      es: "Prototipo funcional validado en video con ingesta de datos serial en tiempo real y disparo de eventos de alerta en menos de 1.5 segundos ante impactos físicos o presencia de gas.",
    },
  },
];
