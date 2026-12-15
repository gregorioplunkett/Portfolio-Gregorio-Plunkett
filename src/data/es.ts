import type { PortfolioContent } from "./types";

/**
 * Contenido del portfolio en Español.
 * Editá este archivo (y `en.ts`) para actualizar tus datos personales,
 * experiencia, tecnologías y proyectos sin tocar los componentes.
 */
export const es: PortfolioContent = {
  meta: {
    title: "Tu Nombre — Full Stack Developer",
    description:
      "Portfolio personal de desarrollo de software. Proyectos, tecnologías, experiencia y contacto.",
  },
  profile: {
    name: "Tu Nombre Apellido",
    role: "Full Stack Developer",
    headline:
      "Construyo aplicaciones web rápidas, accesibles y escalables con foco en la experiencia de usuario y código mantenible.",
    availability: "Disponible para nuevas oportunidades",
    available: true,
    location: "Buenos Aires, Argentina",
    timezone: "America/Argentina/Buenos_Aires",
    avatar: "/images/avatar.svg",
    cvUrl: "/cv/cv-es.pdf",
    cvFileName: "CV-Tu-Nombre-ES.pdf",
    socials: {
      github: "https://github.com/tu-usuario",
      linkedin: "https://linkedin.com/in/tu-usuario",
      email: "hola@tudominio.dev",
      twitter: "https://x.com/tu-usuario",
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
      "Soy desarrollador de software apasionado por diseñar interfaces limpias y arquitecturas backend confiables. Disfruto transformar problemas complejos en experiencias simples, rápidas y agradables de usar.",
      "Trabajo principalmente con el ecosistema TypeScript, React y Next.js en el frontend, y Node.js con bases de datos relacionales en el backend. Me importa tanto la performance y accesibilidad como la claridad del código en equipo.",
      "Cuando no estoy programando, suelo explorar nuevas herramientas de desarrollo, contribuir a proyectos propios o iterar ideas que resuelvan fricciones cotidianas.",
    ],
    downloadCv: "Descargar CV (PDF)",
    highlights: [
      { label: "Enfoque", value: "Producto & Performance" },
      { label: "Idiomas", value: "Español (Nativo) · Inglés (Fluido)" },
      { label: "Modalidad", value: "Remoto / Híbrido" },
    ],
  },
  experience: {
    eyebrow: "Trayectoria",
    title: "Experiencia laboral",
    items: [
      {
        id: "exp-1",
        role: "Full Stack Developer",
        company: "Tech Studio / Empresa Ejemplo",
        period: "2024 — Presente",
        location: "Remoto",
        summary:
          "Desarrollo de aplicaciones web SaaS de punta a punta junto a equipos de diseño y producto.",
        highlights: [
          "Reduje el tiempo de carga inicial en un 40% migrando vistas críticas a Server Components y optimizando consultas SQL.",
          "Implementé un sistema de componentes reutilizables en React y Tailwind usado en 3 productos internos.",
          "Integré flujos de autenticación, pagos y webhooks con cobertura de tests automatizados.",
        ],
        stack: ["Next.js", "TypeScript", "PostgreSQL", "Tailwind CSS", "Vercel"],
      },
      {
        id: "exp-2",
        role: "Frontend Developer",
        company: "Agencia Digital Ejemplo",
        period: "2022 — 2024",
        location: "Buenos Aires / Híbrido",
        summary:
          "Construcción de sitios interactivos, dashboards y e-commerce para clientes internacionales.",
        highlights: [
          "Colaboré directamente con diseñadores en Figma para lograr implementaciones pixel-perfect y accesibles (WCAG AA).",
          "Automaticé despliegues y previews por Pull Request con GitHub Actions y Vercel.",
        ],
        stack: ["React", "TypeScript", "REST APIs", "Figma", "GitHub Actions"],
      },
    ],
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
          { name: "React" },
          { name: "Next.js" },
          { name: "Tailwind CSS" },
          { name: "HTML5 & CSS3" },
          { name: "Framer Motion" },
        ],
      },
      {
        id: "backend",
        title: "Backend",
        items: [
          { name: "Node.js" },
          { name: "Express / Fastify" },
          { name: "REST & GraphQL" },
          { name: "Prisma / Drizzle" },
          { name: "Auth (JWT / OAuth)" },
        ],
      },
      {
        id: "data",
        title: "Bases de datos & Cloud",
        items: [
          { name: "PostgreSQL" },
          { name: "MongoDB" },
          { name: "Redis" },
          { name: "Vercel" },
          { name: "Docker" },
        ],
      },
      {
        id: "tools",
        title: "Herramientas & Workflow",
        items: [
          { name: "Git & GitHub" },
          { name: "CI/CD" },
          { name: "Vitest / Playwright" },
          { name: "Linux / CLI" },
          { name: "Figma" },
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
        accent: "from-emerald-500/20 via-teal-500/10 to-transparent",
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
        accent: "from-sky-500/20 via-indigo-500/10 to-transparent",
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
        accent: "from-amber-500/20 via-orange-500/10 to-transparent",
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
