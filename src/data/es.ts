import type { PortfolioContent } from "./types";

/**
 * Contenido del portfolio en Español.
 * Editá este archivo (y `en.ts`) para actualizar tus datos personales,
 * experiencia, tecnologías y proyectos sin tocar los componentes.
 */
export const es: PortfolioContent = {
  meta: {
    title: "Gregorio Plunkett — Full Stack Developer",
    description:
      "Portfolio personal de Gregorio Plunkett. Proyectos, tecnologías y contacto.",
  },
  profile: {
    name: "Soy Gregorio Plunkett",
    role: "Estudiante avanzado de Ingenieria en Sistemas de la Información (UNS) - Full Stack Developer",
    headline:
      "Construyo aplicaciones web rápidas, accesibles y escalables con foco en la experiencia de usuario y código mantenible.",
    availability: "Disponible para nuevas oportunidades",
    available: true,
    location: "Bahía Blanca, Argentina",
    timezone: "America/Argentina/Buenos_Aires",
    avatar: "/images/FotoPortf.png",
    cvUrl: "/cv/cv-es.pdf",
    cvFileName: "CV-Gregorio-Plunkett-ES.pdf",
    socials: {
      github: "https://github.com/gregorioplunkett",
      linkedin: "https://www.linkedin.com/in/gregorio-plunkett/",
      email: "gregorioplunketta@gmail.com",
    },
  },
  nav: {
    about: "Sobre mí",
    experience: "Experiencia",
    stack: "Tecnologías",
    projects: "Proyectos",
    contact: "Contacto",
    commandHint: "Comandos",
  },
  hero: {
    downloadCv: "Descargar CV",
    viewProjects: "Ver proyectos",
    copyEmail: "Copiar email",
    emailCopied: "¡Email copiado al portapapeles!",
    localTime: "Hora local",
  },
  about: {
    eyebrow: "Sobre mí",
    title: "Ingeniería prolija al servicio de productos reales",
    paragraphs: [
      "Soy estudiante avanzado de Ingeniería en Sistemas en la Universidad Nacional del Sur (UNS), con foco en el desarrollo de software Full-Stack y el diseño de sistemas mantenibles.",
      "A lo largo de la carrera y en proyectos propios trabajé en todo el ciclo de vida del software: desde el relevamiento de requerimientos y el diseño de arquitectura (Arquitectura Hexagonal, Monolito Modular, diagramas C4) hasta la implementación, despliegue y pruebas de rendimiento. También participé en equipos ágiles con entregas incrementales y desarrollé soluciones experimentales con IA local, como agentes construidos con Python y Ollama. También diseñé propuestas de innovación tecnológica en el marco de un challenge universitario, integrando tokenización de activos reales (RWA), análisis regulatorio y modelado financiero.",
      "Stack principal: Frontend & Backend: TypeScript, React, Next.js, Node.js, NestJS, Java, Python · Datos & Herramientas: PostgreSQL, Prisma, Git/GitHub, Postman, k6, Vercel · Ingeniería: Metodologías Ágiles (Scrum), Arquitectura de Software, Ingeniería de Requerimientos, QA.",
      "Busco seguir creciendo en equipos de desarrollo donde pueda aportar criterio técnico, buenas prácticas y ganas de resolver problemas reales.",
    ],
    downloadCv: "Descargar CV (PDF)",
    highlights: [
      { label: "Enfoque", value: "Full-Stack & Arquitectura" },
      { label: "Idiomas", value: "Español (Nativo) · Inglés (Cambridge B2)" },
      { label: "Modalidad", value: "Remoto / Híbrido" },
    ],
  },
  experience: {
    eyebrow: "Trayectoria",
    title: "Experiencia laboral",
    items: [],
  },
  stack: {
    eyebrow: "Stack técnico",
    title: "Tecnologías con las que trabajo",
    subtitle:
      "Herramientas que uso a diario para llevar una idea desde el prototipo hasta producción.",
    categories: [
      {
        id: "frontend",
        title: "Frontend",
        items: [
          { name: "TypeScript" },
          { name: "JavaScript" },
          { name: "React.js" },
          { name: "Next.js" },
          { name: "Tailwind CSS" },
        ],
      },
      {
        id: "backend",
        title: "Backend & Lenguajes",
        items: [
          { name: "Node.js" },
          { name: "Python" },
          { name: "Java" },
          { name: "Desarrollo de API REST" },
          { name: "Prisma ORM" },
          { name: "Prolog" },
          { name: "LLM locales" },
          { name: "C++" },

        ],
      },
      {
        id: "data",
        title: "Datos & Herramientas",
        items: [
          { name: "PostgreSQL" },
          { name: "Vercel" },
          { name: "Git" },
          { name: "GitHub" },
        ],
      },
      {
        id: "tools",
        title: "Ingeniería de Software",
        items: [
          { name: "Arquitectura de software" },
          { name: "Ingeniería de requerimientos" },
          { name: "Programación orientada a objetos (POO)" },
          { name: "Pruebas de software" },
          { name: "Metodologías ágiles" },
        ],
      },
    ],
  },
  projects: {
    eyebrow: "Trabajo seleccionado",
    title: "Proyectos destacados",
    subtitle:
      "Una selección de productos propios y colaboraciones en las que participé.",
    filters: {
      all: "Todos",
      personal: "Propios",
      collaboration: "Colaboraciones",
    },
    categoryLabels: {
      personal: "Proyecto propio",
      collaboration: "Colaboración",
    },
    viewDetails: "Ver detalles",
    liveDemo: "Demo en vivo",
    sourceCode: "Código",
    roleLabel: "Mi rol",
    highlightsLabel: "Aspectos clave",
    closeModal: "Cerrar",
    items: [
      {
        id: "pulse-analytics",
        title: "Pulse Analytics",
        category: "personal",
        role: "Creador & Full Stack Developer",
        year: "2026",
        shortDescription:
          "Dashboard de métricas web ligero y enfocado en privacidad para proyectos indie y SaaS.",
        fullDescription:
          "Diseñé y construí una plataforma de analíticas sin cookies que permite monitorear tráfico en tiempo real, embudos de conversión y rendimiento de páginas con un script menor a 2 KB.",
        highlights: [
          "Ingesta de eventos de baja latencia con agregaciones diarias en PostgreSQL.",
          "Interfaz responsiva con gráficos interactivos, filtros por rango de fechas y exportación a CSV.",
          "Autenticación multi-workspace y claves de API por proyecto.",
        ],
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Vercel"],
        repoUrl: "https://github.com/tu-usuario/pulse-analytics",
        demoUrl: "https://pulse-analytics.example.com",
        accent: "from-[#C6EBBE]/65 via-[#A9DBB8]/30 to-transparent dark:from-[#38369A]/45 dark:via-[#7CA5B8]/20",
      },
      {
        id: "devboard-collab",
        title: "DevBoard",
        category: "collaboration",
        role: "Frontend Lead (Equipo de 4)",
        year: "2025",
        shortDescription:
          "Tablero colaborativo de tareas con sincronización en tiempo real y atajos de teclado para equipos técnicos.",
        fullDescription:
          "Participé como responsable de arquitectura frontend en una herramienta de gestión de sprints inspirada en flujos ágiles modernos, priorizando velocidad de interacción y soporte offline parcial.",
        highlights: [
          "Drag & drop fluido con actualizaciones optimistas y sincronización vía WebSockets.",
          "Paleta de comandos (⌘K) y navegación completa por teclado.",
          "Sistema de permisos por rol e integración con webhooks de GitHub.",
        ],
        stack: ["React", "TypeScript", "Node.js", "WebSockets", "Redis"],
        repoUrl: "https://github.com/tu-usuario/devboard",
        demoUrl: "https://devboard.example.com",
        accent: "from-[#7CA5B8]/45 via-[#38369A]/20 to-transparent dark:from-[#7CA5B8]/30 dark:via-[#020887]/35",
      },
      {
        id: "finflow-app",
        title: "FinFlow",
        category: "personal",
        role: "Full Stack Developer",
        year: "2025",
        shortDescription:
          "Aplicación de finanzas personales multimoneda con presupuestos inteligentes y reportes mensuales.",
        fullDescription:
          "Creada para resolver el seguimiento de gastos en múltiples divisas (ARS/USD/EUR) con conversión automática, categorización rápida y proyecciones de ahorro.",
        highlights: [
          "Soporte multimoneda con cotizaciones actualizadas automáticamente.",
          "Importación de extractos bancarios en CSV y detección de gastos recurrentes.",
          "PWA instalable en móvil con modo oscuro nativo.",
        ],
        stack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
        repoUrl: "https://github.com/tu-usuario/finflow",
        demoUrl: "https://finflow.example.com",
        accent: "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#A9DBB8]/25 dark:via-[#38369A]/35",
      },
    ],
  },
  footer: {
    eyebrow: "Contacto",
    title: "¿Construimos algo juntos?",
    subtitle:
      "Estoy abierto a roles full-time, proyectos freelance o simplemente charlar sobre tecnología y producto.",
    copyEmail: "Copiar email",
    sendEmail: "Enviar correo",
    rights: "Todos los derechos reservados.",
    builtWith: "Hecho con Next.js, Tailwind CSS y desplegado en Vercel.",
  },
  commandPalette: {
    placeholder: "Escribí un comando o buscá una sección...",
    noResults: "No se encontraron resultados.",
    groups: {
      navigation: "Navegación",
      actions: "Acciones rápidas",
    },
    actions: {
      toggleTheme: "Cambiar tema (Claro / Oscuro)",
      toggleLanguage: "Cambiar idioma a English",
      copyEmail: "Copiar dirección de email",
      downloadCv: "Descargar CV (ES)",
    },
  },
};
