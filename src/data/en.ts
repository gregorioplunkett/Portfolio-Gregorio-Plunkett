import type { PortfolioContent } from "./types";

/**
 * English portfolio content.
 * Edit this file (and `es.ts`) to update your personal info,
 * experience, tech stack, and projects without touching components.
 */
export const en: PortfolioContent = {
  meta: {
    title: "Gregorio Plunkett — Full Stack Developer",
    description:
      "Personal software developer portfolio of Gregorio Plunkett. Projects, tech stack, and contact.",
  },
  profile: {
    name: "I'm Gregorio Plunkett",
    role: "Advanced Software Engineer Student (UNS) - Full Stack Developer",
    headline:
      "I build fast, accessible, and scalable web applications with a strong focus on user experience and maintainable code.",
    availability: "Available for new opportunities",
    available: true,
    location: "Bahía Blanca, Argentina",
    timezone: "America/Argentina/Buenos_Aires",
    avatar: "/images/FotoPortf.png",
    cvUrl: "/cv/cv-en.pdf",
    cvFileName: "CV-Gregorio-Plunkett-EN.pdf",
    socials: {
      github: "https://github.com/gregorioplunkett",
      linkedin: "https://www.linkedin.com/in/gregorio-plunkett/",
      email: "gregorioplunketta@gmail.com",
    },
  },
  nav: {
    about: "About",
    experience: "Experience",
    stack: "Tech Stack",
    projects: "Projects",
    contact: "Contact",
    commandHint: "Commands",
  },
  hero: {
    downloadCv: "Download Resume",
    viewProjects: "View projects",
    copyEmail: "Copy email",
    emailCopied: "Email copied to clipboard!",
    localTime: "Local time",
  },
  about: {
    eyebrow: "About me",
    title: "Thoughtful engineering for real-world products",
    paragraphs: [
      "I am an advanced Information Systems Engineering student at Universidad Nacional del Sur (UNS), focused on Full-Stack software development and designing maintainable systems.",
      "Throughout my degree and personal projects, I have worked across the entire software development lifecycle: from requirements elicitation and architecture design (Hexagonal Architecture, Modular Monolith, C4 diagrams) to implementation, deployment, and performance testing. I have also worked in agile teams with incremental deliveries and built experimental local AI solutions, such as agents powered by Python and Ollama. In addition, I designed technology innovation proposals for a university challenge, integrating Real-World Asset (RWA) tokenization, regulatory analysis, and financial modeling.",
      "Core stack: Frontend & Backend: TypeScript, React, Next.js, Node.js, NestJS, Java, Python · Data & Tools: PostgreSQL, Prisma, Git/GitHub, Postman, k6, Vercel · Engineering: Agile Methodologies (Scrum), Software Architecture, Requirements Engineering, QA.",
      "I am looking to keep growing within development teams where I can bring technical judgment, best practices, and enthusiasm for solving real-world problems.",
    ],
    downloadCv: "Download Resume (PDF)",
    highlights: [
      { label: "Focus", value: "Full-Stack & Architecture" },
      { label: "Languages", value: "Spanish (Native) · English (Cambridge B2)" },
      { label: "Work style", value: "Remote / Hybrid" },
    ],
  },
  experience: {
    eyebrow: "Career",
    title: "Work experience",
    items: [],
  },
  stack: {
    eyebrow: "Tech stack",
    title: "Technologies I work with",
    subtitle:
      "The tools I rely on daily to take ideas from early prototype to production.",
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
        title: "Backend & Languages",
        items: [
          { name: "Node.js" },
          { name: "Python" },
          { name: "Java" },
          { name: "REST API Development" },
          { name: "Prisma ORM" },
          { name: "Prolog" },
          { name: "Local LLMs" },
          { name: "C++" },
        ],
      },
      {
        id: "data",
        title: "Data & Tools",
        items: [
          { name: "PostgreSQL" },
          { name: "Vercel" },
          { name: "Git" },
          { name: "GitHub" },
        ],
      },
      {
        id: "tools",
        title: "Software Engineering",
        items: [
          { name: "Software Architecture" },
          { name: "Requirements Engineering" },
          { name: "Object-Oriented Programming (OOP)" },
          { name: "Software Testing" },
          { name: "Agile Methodologies" },
        ],
      },
    ],
  },
  projects: {
    eyebrow: "Selected work",
    title: "Featured projects",
    subtitle:
      "A curated mix of personal products and collaborative projects I contributed to.",
    filters: {
      all: "All",
      personal: "Personal",
      collaboration: "Collaborations",
    },
    categoryLabels: {
      personal: "Personal project",
      collaboration: "Collaboration",
    },
    viewDetails: "View details",
    liveDemo: "Live demo",
    sourceCode: "Source code",
    roleLabel: "My role",
    highlightsLabel: "Key highlights",
    closeModal: "Close",
    items: [
      {
        id: "pulse-analytics",
        title: "Pulse Analytics",
        category: "personal",
        role: "Creator & Full Stack Developer",
        year: "2026",
        shortDescription:
          "Lightweight, privacy-first web analytics dashboard built for indie makers and SaaS teams.",
        fullDescription:
          "Designed and built a cookie-free analytics platform to monitor real-time traffic, conversion funnels, and page performance with a tracking script under 2 KB.",
        highlights: [
          "Low-latency event ingestion with daily rollups in PostgreSQL.",
          "Responsive UI featuring interactive charts, custom date ranges, and CSV exports.",
          "Multi-workspace authentication and per-project API keys.",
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
        role: "Frontend Lead (Team of 4)",
        year: "2025",
        shortDescription:
          "Real-time collaborative issue tracker with keyboard-first workflows for engineering teams.",
        fullDescription:
          "Led the frontend architecture for a sprint management tool built around modern agile workflows, prioritizing snappy interactions and resilient state sync.",
        highlights: [
          "Smooth drag-and-drop with optimistic UI updates and WebSocket synchronization.",
          "Command palette (⌘K) and full keyboard navigation.",
          "Role-based permissions and GitHub webhook integrations.",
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
          "Multi-currency personal finance app with smart budgets and monthly insights.",
        fullDescription:
          "Built to simplify tracking expenses across multiple currencies (ARS/USD/EUR) with automated exchange rates, quick categorization, and savings projections.",
        highlights: [
          "Multi-currency support with automatically refreshed exchange rates.",
          "CSV bank statement import and recurring expense detection.",
          "Installable mobile PWA with native dark mode.",
        ],
        stack: ["Next.js", "Prisma", "PostgreSQL", "Tailwind CSS"],
        repoUrl: "https://github.com/tu-usuario/finflow",
        demoUrl: "https://finflow.example.com",
        accent: "from-[#A9DBB8]/60 via-[#7CA5B8]/25 to-transparent dark:from-[#A9DBB8]/25 dark:via-[#38369A]/35",
      },
    ],
  },
  footer: {
    eyebrow: "Contact",
    title: "Let's build something together",
    subtitle:
      "I'm open to full-time roles, freelance projects, or simply chatting about technology and product.",
    copyEmail: "Copy email",
    sendEmail: "Send email",
    rights: "All rights reserved.",
    builtWith: "Built with Next.js, Tailwind CSS, and deployed on Vercel.",
  },
  commandPalette: {
    placeholder: "Type a command or jump to a section...",
    noResults: "No matching commands found.",
    groups: {
      navigation: "Navigation",
      actions: "Quick actions",
    },
    actions: {
      toggleTheme: "Toggle theme (Light / Dark)",
      toggleLanguage: "Switch language to Español",
      copyEmail: "Copy email address",
      downloadCv: "Download Resume (EN)",
    },
  },
};
