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
    available: false,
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
      "Soy estudiante avanzado de **Ingeniería en Sistemas** en la **Universidad Nacional del Sur (UNS)**, con foco en el desarrollo de software **Full-Stack** y el diseño de sistemas mantenibles.",
      "A lo largo de la carrera y en proyectos propios trabajé en todo el ciclo de vida del software: desde el relevamiento de requerimientos y el **diseño de arquitectura** hasta la implementación, despliegue y pruebas de rendimiento. También participé en **equipos ágiles** con entregas incrementales y desarrollé soluciones experimentales con **IA local**, como agentes construidos con **Python y Ollama**. También diseñé propuestas de innovación tecnológica en el marco de un challenge universitario, integrando **tokenización de activos reales (RWA)**, análisis regulatorio y modelado financiero.",
      "**Stack principal:**",
      "· **Frontend & Backend:** TypeScript, React, Next.js, Node.js, NestJS, Java, Python",
      "· **Datos & Herramientas:** PostgreSQL, Prisma, Git/GitHub, Postman, k6, Vercel",
      "· **Ingeniería:** Metodologías Ágiles (**Scrum**), **Arquitectura de Software**, Ingeniería de Requerimientos, **QA**.",
      "Busco seguir creciendo en equipos de desarrollo donde pueda aportar criterio técnico, **buenas prácticas** y ganas de resolver problemas reales.",
    ],
    downloadCv: "Descargar CV (PDF)",
    highlights: [
      { label: "Enfoque", value: "Full-Stack & Arquitectura" },
      { label: "Idiomas", value: "Español (Nativo) · Inglés (Cambridge B2)" },
      { label: "Modalidad", value: "Remoto / Híbrido / Presencial" },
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
    downloadReport: "Resumen PDF",
    roleLabel: "Mi rol",
    highlightsLabel: "Aspectos clave",
    closeModal: "Cerrar",
    items: [
      {
        id: "nba-courtlens",
        title: "NBA CourtLens",
        category: "collaboration",
        role: "Full Stack Developer",
        year: "2026",
        shortDescription:
          "Dashboard interactivo en Python para analítica de la NBA con mapas de tiro vectoriales, seguimiento Play-by-Play, modelos de Machine Learning de calidad de tiro (xFG%), caché local en SQLite y exportación de reportes PDF/CSV.",
        fullDescription:
          "Plataforma web interactiva de análisis de datos y Machine Learning aplicada al básquet de la NBA. Permite explorar mapas de tiro vectoriales (Shot Charts) con filtros situacionales (Clutch Time, zona, distancia y tipo de jugada), analizar partidos minuto a minuto (Play-by-Play, Lead Tracker y detección automática de rachas), comparar jugadores cara a cara y exportar planillas de scouting en PDF y CSV. Incluye un pipeline ETL con estrategia cache-first sobre SQLite conectado a la API oficial de NBA Stats, y un módulo de Machine Learning (xFG%) que compara Regresión Logística y Random Forest con validación cruzada para estimar la calidad esperada de cada tiro y medir el rendimiento sobre lo esperado (Shot Making Over Expected). Aclaro que el proyecto deployado solo funciona con datos guardados en caché, ya que la API oficial de NBA Stats requiere autenticación y no permite consultas masivas.",
        highlights: [
          "ETL Cache-First con NBA Stats: ingesta automática vía nba_api con caché relacional en SQLite para consultas instantáneas.",
          "Shot Charts vectoriales en Plotly: mapas de puntos, calor (KDE) y eficiencia por zona con filtros situacionales y Clutch Time.",
          "Play-by-Play en detalle: Lead Tracker minuto a minuto, parciales por cuarto y detección automática de rachas (Scoring Runs).",
          "Machine Learning (xFG%): Regresión Logística y Random Forest con 5-Fold CV, calibración y ranking de Shot Making Over Expected.",
          "Reportes de scouting en PDF/CSV: exportación automática con KPIs, cancha en Matplotlib, zonas y registro de tiros (fpdf2)."
        ],
        stack: ["Python", "Plotly", "Streamlit", "Machine Learning", "Api NBA Stats", "SQLite", "Pandas", "NumPy", "Matplotlib"],
        repoUrl: "https://github.com/gregorioplunkett/NBA-CourtLens",
        demoUrl: "https://nbacourtlens.streamlit.app/",
        image: "/images/nbacourtlens.png",
        accent: "from-[#C6EBBE]/65 via-[#A9DBB8]/30 to-transparent dark:from-[#38369A]/45 dark:via-[#7CA5B8]/20",
      },
      {
        id: "undead-flags",
        title: "Undead Flags",
        category: "personal",
        role: "Full Stack Developer",
        year: "2026",
        shortDescription:
          "Juego 2D de navegador en pixel-art donde defendés tu posición ante oleadas de zombies tipeando el nombre de banderas del mundo en inglés lo más rápido posible.",
        fullDescription:
          "Juego 2D de defensa en navegador con renderizado pixel-perfect sobre HTML5 Canvas. Muestra una bandera del mundo a la vez junto a un campo de texto: los aciertos exactos infligen daño completo al zombie más cercano con bonus por velocidad y racha, los errores de ortografía aplican daño reducido y los fallos rotan la bandera automáticamente. Incluye oleadas progresivas, efectos de combate, estadísticas, puntajes y audio retro 8-bit.",
        highlights: [
          "Bucle de juego 2D pixel-perfect en HTML5 Canvas con sprites animados de soldado, zombies y efectos visuales de combate.",
          "Base completa de banderas del mundo en inglés (flag-icons) con evaluación de ortografía, bonus por velocidad y sistema de rachas.",
          "Combate horizontal con oleadas progresivas de dificultad creciente.",
          "Pantallas de inicio, pausa y Game Over, tablero de estadísticas/puntajes y efectos de sonido retro 8-bit.",
        ],
        stack: [
          "TypeScript",
          "Vite",
          "HTML5 Canvas",
          "CSS",
          "flag-icons",
          "Vercel",
        ],
        repoUrl: "https://github.com/gregorioplunkett/Undead-Flags",
        demoUrl: "https://undead-flags.vercel.app/",
        image: "/images/undead.png",
        accent:
          "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#38369A]/45 dark:via-[#A9DBB8]/20",
      },
      {
        id: "agente-fisica",
        title: "Agente Física I",
        category: "collaboration",
        role: "Full Stack Developer",
        year: "2026",
        shortDescription:
          "Agente conversacional con modelo Ollama local que responde preguntas de física universitaria y genera diagramas de vectores en base a tracking de movimientos circulares.",
        fullDescription:
          "Automatización de la medición de trayectorias físicas con Computer Vision (HSV), filtrado Savitzky-Golay, cinemática vectorial con incertezas y validación automática contra mediciones manuales de Tracker.",
        highlights: [
          "Trackeo por color mediante filtro HSV",
          "Cinemática y dinámica vectorial. Generacion de distintas graficas e informes de resultados. ",
          "Filtrado Savitzky-Golay para suavizado de datos",
          "Agente conversacional con modelo Ollama local para responder preguntas de física en base a los datos calculados y los apuntes de la cátedra.",
        ],
        stack: ["Python", "Ollama", "Streamlit", "SciPy / NumPy", "Matplotlib"],
        repoUrl: "https://github.com/mdiomedi/Agente-Fisica",
        // demoUrl: "https://pulse-analytics.example.com",
        image: "/images/agente-fisica-img.png",
        accent: "from-[#C6EBBE]/65 via-[#A9DBB8]/30 to-transparent dark:from-[#38369A]/45 dark:via-[#7CA5B8]/20",
      },
      {
        id: "token-challenge",
        title: "Token VRD-ZF (RWA)",
        category: "collaboration",
        role: "Frontend Lead",
        year: "2026",
        shortDescription:
          "Portal web interactivo y propuesta integral de tokenización de activos reales (RWA) para financiar una nave logística en Puerto Galván (ZONASUR).",
        fullDescription:
          "Participé en el desarrollo de la plataforma y la propuesta integral de tokenización de un Valor Representativo de Deuda (VRD) para el Challenge Universitario 2026 de SmartPort Lab. El portal presenta a inversores el fideicomiso financiero de una nave logística de 5.000 m² en Puerto Galván promovida por ZONASUR (USD 1.750.000 en 35.000 tokens de USD 50), integrando normativa sandbox de la CNV, arquitectura blockchain regulada sobre Polygon (ERC-3643) y modelado financiero en dos etapas.",
        highlights: [
          "Portal web responsive optimizado para inversores con visualización clara de la estructura del fideicomiso y la emisión tokenizada.",
          "Diseño de RWA bajo normativa sandbox de la CNV (Ley 26.831 y RG 1069/1081/1087/1146/1150) con custodia escritural 1:1 en Caja de Valores.",
          "Arquitectura técnica sobre Polygon (estándar ERC-3643 / T-REX), identidad on-chain (OnchainID + KYC) y oráculo Chainlink Functions con escrow por hitos de obra.",
          "Estructura financiera en dos etapas: renta fija (VRD con cupón trimestral en USD-equivalente) seguida de Certificado de Participación (CP) sobre la renta neta.",
        ],
        stack: [
          "React",
          "TypeScript",
          "CSS",
          "JavaScript",
          "Polygon",
          "ERC-3643",
          "Vercel",
        ],
        repoUrl: "https://github.com/gregorioplunkett/Token-VRD-ZF",
        demoUrl: "https://token-vrd-zf.vercel.app/",
        documentUrl: "/docs/resumen-ejecutivo-vrd-zf.pdf",
        documentFileName: "Resumen-Ejecutivo-White-Paper-VRD-ZF.pdf",
        documentLabel: "Resumen PDF",
        image: "/images/token-vrdzf-img.png",
        accent:
          "from-[#7CA5B8]/45 via-[#38369A]/20 to-transparent dark:from-[#7CA5B8]/30 dark:via-[#020887]/35",
      },
      {
        id: "sistema-sala-medica",
        title: "Sistema de Sala Médica",
        category: "personal",
        role: "Full Stack Developer",
        year: "2026",
        shortDescription:
          "Aplicación web para gestionar turnos, agenda de profesionales, pacientes, vacunación, cobros, obras sociales y auditoría de una sala médica.",
        fullDescription:
          "Participé en un proyecto universitario para el desarrollo de un sistema integral de gestión para una sala médica. ",
        highlights: [
          "Gestión de agenda médica",
          "Reserva de turnos",
          "Gestión de vacunas",
          "Gestión de pagos y coberturas",
          "Historial clínico",
        ],
        stack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
        repoUrl: "https://github.com/pss2026-comision3/sistema-sala-medica",
        //demoUrl: "https://finflow.example.com",
        image: "/images/salamedicaimg.png",
        accent: "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#A9DBB8]/25 dark:via-[#38369A]/35",
      },
      {
        id: "agua-ya",
        title: "Agua Ya! - Feedback",
        category: "personal",
        role: "Full Stack Developer",
        year: "2026",
        shortDescription:
          "Aplicacion de feedback para un sistema de delivery de agua potable. Forma parte de una red de 5 aplicaciones interconectadas con API REST.",
        fullDescription:
          "AguaYa Feedback es una plataforma especializada en la gestión de valoraciones y feedback para el servicio de entrega de agua AguaYa. El sistema actúa como puente entre el cliente final (Buyer App), el vendedor (Seller App), la logística (Delivery/Control Plane) y la administración (Analytics Dashboard), permitiendo un control de calidad transparente y eficiente sobre la logística de entrega. La aplicación permite a los usuarios calificar sus pedidos mediante un sistema de estrellas y comentarios, integrando la carga de fotografías con Cloudinary para evidenciar el estado de la entrega. Los vendedores cuentan con un tablero de métricas donde pueden monitorear su promedio de satisfacción, mientras que los administradores disponen de herramientas de moderación para mantener la integridad de la plataforma.",
        highlights: [
          "Sistema de calificaciones por estrellas y comentarios con carga de fotos mediante Cloudinary para evidenciar el estado de la entrega.",
          "Integración vía API REST dentro de una red de 5 aplicaciones interconectadas (Buyer, Seller, Delivery, Analytics y Feedback).",
          "Tablero de métricas para vendedores con monitoreo del promedio de satisfacción.",
          "Herramientas de moderación y autenticación con Clerk para administradores y usuarios.",
        ],
        stack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS", "Clerk", "Cloudinary", "API REST", "Vercel"],
        repoUrl: "https://github.com/IAW-2026/proyecto-b-feedback-aquadrom",
        demoUrl: "https://proyecto-b-feedback-aquadrom.vercel.app",
        image: "/images/aguayafeedbackimg.png",
        accent: "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#A9DBB8]/25 dark:via-[#38369A]/35",
      },
      {
        id: "2048-game",
        title: "2048 Game",
        category: "personal",
        role: "Full Stack Developer",
        year: "2025",
        shortDescription:
          "Juego al estilo 2048 implementado con Prolog + React.",
        fullDescription:
          "2048 Game es un juego clásico implementado con el lenguaje de programación Prolog y React. El juego consiste en deslizar fichas numéricas sobre un tablero para combinarlas.",
        highlights: [
          "Lógica declarativa del tablero, movimientos, fusión de fichas y cálculo de puntaje implementada íntegramente en Prolog.",
          "Integración entre el motor lógico en Prolog y la interfaz web en React mediante Pengines.",
          "Detección de estados de partida, generación de nuevas fichas y validación de jugadas en tiempo real.",
          "Interfaz interactiva y responsiva desarrollada en React y JavaScript.",
        ],
        stack: ["JavaScript", "Prolog", "React", "Pengines"],
        repoUrl: "https://github.com/gregorioplunkett/Proyecto-de-Logica---2048",
        //demoUrl: "https://proyecto-b-feedback-aquadrom.vercel.app",
        image: "/images/2048img.png",
        accent: "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#A9DBB8]/25 dark:via-[#38369A]/35",
      },
      {
        id: "mario-java",
        title: "Mario Game in Java",
        category: "personal",
        role: "Full Stack Developer",
        year: "2024",
        shortDescription:
          "Juego de tipo Mario implementado en Java.",
        fullDescription:
          "Este proyecto es una versión personalizada de un juego de plataformas al estilo Mario Bros, programado en Java. Los jugadores pueden controlar a Mario mientras se desplaza a través de diferentes niveles y dos modos distintos de juego, enfrentándose a enemigos y recolectando power-ups para aumentar su puntuación.",
        highlights: [
          "Utilización de patrones de diseño para mejorar la estructura y modularidad del código.",
          "Dos modos distintos de juego, cada uno con una estética distintiva.",
          "Sistema de puntuación y niveles implementado.",
          "Implementación de enemigos y power-ups para aumentar la dificultad y la diversión del juego.",
        ],
        stack: ["Java", "Game development"],
        repoUrl: "https://github.com/gregorioplunkett/Mario-game-in-Java",
        //demoUrl: "https://proyecto-b-feedback-aquadrom.vercel.app",
        image: "/images/marioimg.png",
        accent: "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#A9DBB8]/25 dark:via-[#38369A]/35",
      },
      {
        id: "agua-ya-analytics",
        title: "Agua Ya! - Analytics",
        category: "personal",
        role: "Full Stack Developer",
        year: "2025",
        shortDescription:
          "Dashboard de un proyecto universitario sobre el análisis de métricas consolidadas para el servicio de entrega de agua AguaYa.",
        fullDescription:
          "Construcción colaborativa de un dashboard de métricas para el proyecto universitario AguaYa, que permite a los administradores y vendedores monitorear el desempeño del servicio de entrega de agua potable. El dashboard consolida datos de las aplicaciones Buyer, Seller y Delivery, proporcionando información valiosa sobre la satisfacción del cliente, tiempos de entrega y eficiencia operativa.",
        highlights: [
          "Gráficas interactivas y visualizaciones de datos utilizando Recharts para representar métricas clave del servicio de entrega de agua.",
          "Integración vía API REST dentro de una red de 5 aplicaciones interconectadas (Buyer, Seller, Delivery, Analytics y Feedback).",
          "Implementación de filtros y opciones de personalización para que los administradores puedan analizar los datos según sus necesidades.",
        ],
        stack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS", "Clerk", "Cloudinary", "API REST", "Recharts", "Vercel"],
        repoUrl: "https://github.com/IAW-2026/etapa-3-analytics-dashboard-aguaYa",
        demoUrl: "https://etapa-3-analytics-dashboard-agua-ya.vercel.app/dashboard",
        image: "/images/dashboardimg.png",
        accent: "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#A9DBB8]/25 dark:via-[#38369A]/35",
      },
      {
        id: "agua-ya-controlplane",
        title: "Agua Ya! - Control Plane",
        category: "personal",
        role: "Full Stack Developer",
        year: "2025",
        shortDescription:
          "Panel de control de un proyecto universitario para el servicio de entrega de agua AguaYa.",
        fullDescription:
          "Panel de administración centralizado del ecosistema AguaYa. Permite a un superadministrador gestionar todas las apps del sistema desde un único lugar: vendedores, productos, pedidos, conductores, zonas, reseñas, valoraciones, transacciones y más.",
        highlights: [
          "Administración centralizada de entidades clave del ecosistema: vendedores, productos, pedidos, conductores y zonas de reparto.",
          "Moderación y control de reseñas, valoraciones y transacciones desde un único panel.",
          "Integración vía API REST con el resto de las aplicaciones de la red AguaYa (Buyer, Seller, Delivery, Analytics y Feedback).",
          "Autenticación y control de acceso restringido a superadministradores mediante Clerk.",
        ],
        stack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS", "Clerk", "Cloudinary", "API REST", "Vercel"],
        repoUrl: "https://github.com/IAW-2026/etapa-3-control-plane-aguaYa",
        demoUrl: "https://etapa-3-control-plane-agua-ya.vercel.app/sign-in",
        image: "/images/controlplaneimg.png",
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
