import type { Dictionary } from "../types";

export const es: Dictionary = {
  meta: {
    title: "Alberto Hermosillo | Senior Frontend Engineer",
    titleTemplate: "%s | Alberto Hermosillo",
    description:
      "Ingeniero Frontend Senior con 5+ años entregando productos web y móviles en producción con React, Next.js, TypeScript y React Native. Experiencia full-stack con Node.js, Laravel, PostgreSQL y Firebase, y desarrollo asistido por IA.",
    keywords: [
      "frontend engineer",
      "ingeniero frontend",
      "react",
      "next.js",
      "typescript",
      "react native",
      "node.js",
      "full-stack",
      "desarrollo con ia",
      "portafolio",
    ],
    ogTitle: "Alberto Hermosillo | Senior Frontend Engineer",
    ogDescription:
      "Ingeniero Frontend que construye productos web y móviles con React, Next.js, TypeScript y React Native — full-stack y asistido por IA.",
  },
  nav: [
    { label: "Sobre mí", href: "#about" },
    { label: "Experiencia", href: "#experience" },
    { label: "Proyectos", href: "#projects" },
    { label: "Tecnologías", href: "#skills" },
    { label: "Contacto", href: "#contact" },
  ],
  hero: {
    status: "Disponible para roles Senior Frontend",
    name: "Alberto Hermosillo",
    title: "Ingeniero Frontend Senior",
    description:
      "Construyo productos web y móviles en producción con React, Next.js, TypeScript y React Native, con experiencia full-stack en Node.js, Laravel, PostgreSQL y Firebase y un flujo de trabajo asistido por IA. 5+ años entregando para fintech, CRM, construction-tech y oil & gas.",
    location: "Mazatlán, Sinaloa, México",
    github: "GitHub",
    linkedin: "LinkedIn",
    viewProjects: "Ver proyectos",
    downloadCV: "Descargar CV",
    contactCta: "Contáctame",
  },
  about: {
    title: "Sobre mí",
    statement:
      "Ingeniero frontend enfocado en la calidad del producto: interfaces rápidas, accesibles y mantenibles para web y mobile.",
    paragraphs: [
      "Soy Ingeniero Frontend con más de 5 años de experiencia entregando productos web y móviles en producción con React, Next.js, TypeScript y React Native/Expo. Me importan la arquitectura de componentes, los design systems, el rendimiento y las pruebas: lo que mantiene un producto fácil de cambiar y agradable de usar.",
      "He trabajado en fintech (Spin by OXXO, usada por millones de personas en México), CRM, construction-tech y oil & gas, colaborando con equipos de producto, diseño y backend. Del lado del servidor trabajo con Node.js, Laravel, PostgreSQL y Firebase, lo que me permite llevar features de punta a punta.",
      "Uso ingeniería asistida por IA todos los días —Cursor, Claude Code, Codex, OpenAI API, agentes y MCP— para avanzar más rápido en scaffolding, refactors y pruebas, sin bajar los estándares de code review y calidad. Prefiero código limpio y fácil de probar sobre abstracciones innecesarias.",
    ],
    facts: [
      {
        value: "5+",
        label: "años entregando a producción",
      },
      {
        value: "4",
        label: "empresas, de fintech a oil & gas",
      },
      {
        value: "Web + mobile",
        label: "React, Next.js y React Native",
      },
    ],
    photoHint: "Haz clic en la foto para girarla",
  },
  skills: {
    title: "Tecnologías",
    subtitle: "Tecnologías y herramientas que uso a diario",
    categories: {
      frontend: "Frontend y Mobile",
      backend: "Backend y Datos",
      ai: "Desarrollo asistido por IA",
      tools: "Testing, CI/CD y Herramientas",
    },
    legendCore: "Uso diario",
    legendOther: "Experiencia práctica",
  },
  projects: {
    title: "Proyectos",
    subtitle: "Productos reales en los que he contribuido en producción",
    problem: "Problema",
    solution: "Solución",
    result: "Resultado",
    architecture: "Arquitectura",
    learnings: "Aprendizajes",
    viewCase: "Ver caso de estudio",
    closeCase: "Cerrar caso de estudio",
    items: [
      {
        id: "plan2040",
        name: "Plan 2040 CRM App",
        description:
          "Plataforma web y app móvil en React Native para operaciones comunitarias y de clientes a gran escala, en Exagono Software.",
        problem:
          "Las operaciones comunitarias y de clientes a gran escala necesitaban una sola plataforma para gestionar relaciones, servicios y seguimientos sin duplicar trabajo entre equipos.",
        solution:
          "Desarrollé módulos en React (web) y React Native (móvil) con TypeScript para flujos de clientes y comunidad, respaldados por un UI kit compartido y una capa de API y sincronización de datos más robusta.",
        result:
          "Un UI kit compartido de 30+ componentes redujo ~25% el trabajo frontend duplicado. Las optimizaciones de sincronización y del cliente API redujeron ~20% las peticiones de red innecesarias.",
        learnings: [
          "Un UI kit compartido solo rinde con responsables claros, documentación y estándares de revisión",
          "La mayor parte de la lentitud percibida venía de peticiones redundantes, no del render",
          "Programar con IA es más rápido cuando va acompañado de linting estricto y code reviews",
        ],
        technologies: [
          "React",
          "React Native",
          "TypeScript",
          "Design Systems",
          "REST APIs",
          "Cursor / Claude Code",
        ],
        architecture:
          "App web en React y app móvil en React Native con TypeScript, biblioteca de componentes compartida (UI kit), capa de cliente API tipada, estándares de ESLint y code review, flujo de desarrollo asistido por IA.",
        links: {},
        featured: true,
        year: 2025,
      },
      {
        id: "spin-oxxo",
        name: "Spin by OXXO",
        description:
          "App fintech de FEMSA (iOS/Android) de cuenta digital, transferencias y pagos, utilizada por millones de personas en México.",
        problem:
          "Una app fintech de alto tráfico necesitaba flujos de movimiento de dinero rápidos y confiables, y releases sin regresiones para millones de usuarios.",
        solution:
          "Entregué flujos de cuenta, transferencias y pagos con React Native y TypeScript, creé patrones reutilizables de pantallas, formularios y navegación, e integré quality gates en CI.",
        result:
          "~25% menos trabajo repetitivo de UI con patrones reutilizables, ~20% menos regresiones recurrentes con quality gates de Jest + SonarCloud y ~20% más rapidez de arranque y render en pantallas de alto tráfico.",
        learnings: [
          "En fintech, los quality gates en CI cuestan menos que los hotfixes",
          "El rendimiento de arranque requiere perfilar tanto la capa JS como la nativa",
          "Los patrones reutilizables de formularios y navegación mantienen consistentes a equipos grandes",
        ],
        technologies: [
          "React Native",
          "TypeScript",
          "Jest",
          "SonarCloud",
          "Bitrise",
          "Monorepo",
        ],
        architecture:
          "Monorepo modular en React Native, navegación y estado tipados, CI en Bitrise con quality gates de Jest y SonarCloud, integración con APIs REST.",
        links: {},
        featured: true,
        year: 2024,
      },
      {
        id: "ibuild-platform",
        name: "Plataforma iBUILD",
        description:
          "Plataforma construction-tech que conecta propietarios, contratistas y proveedores con pagos digitales por hitos.",
        problem:
          "Los proyectos de construcción necesitaban un solo lugar para dar seguimiento al avance, coordinar contratistas y liberar pagos solo al verificar cada hito.",
        solution:
          "Diseñé la arquitectura de módulos React para proyectos, contratistas e hitos, e integré APIs REST de gestión de proyectos y pagos digitales.",
        result:
          "15+ flujos web integrados con estados de carga y error robustos, menor acoplamiento entre módulos y menos defectos recurrentes tras introducir React Testing Library y revisiones entre pares.",
        learnings: [
          "Los flujos de pago necesitan estados explícitos de carga, error y reintento en todos lados",
          "Los límites entre módulos importan más que la estructura de carpetas",
          "Probar el comportamiento del usuario funciona mejor que probar detalles de implementación",
        ],
        technologies: [
          "React",
          "TypeScript",
          "REST APIs",
          "React Testing Library",
          "Axios",
        ],
        architecture:
          "App web modular en React, componentes reutilizables de dashboards, formularios y flujos, capa de integración REST para proyectos y pagos.",
        links: {},
        featured: false,
        year: 2023,
      },
    ],
  },
  experience: {
    title: "Experiencia",
    subtitle: "Trayectoria profesional y resultados",
    present: "Actualidad",
    viewResume: "Ver CV completo",
    items: [
      {
        id: "exp-1",
        company: "Exagono Software",
        role: "Ingeniero Frontend · React · React Native",
        startDate: "2025-06",
        endDate: null,
        technologies: [
          "React",
          "React Native",
          "TypeScript",
          "Design Systems",
          "REST APIs",
          "Cursor / Claude Code",
        ],
        achievements: [
          "Desarrollé 10+ módulos en React y React Native con TypeScript para flujos de clientes y comunidad en web y móvil",
          "Construí un UI kit compartido de 30+ componentes reutilizables, reduciendo ~25% el trabajo duplicado en web y móvil",
          "Optimicé la sincronización de datos y la capa de cliente API, reduciendo ~20% las peticiones de red innecesarias",
          "Adopté desarrollo asistido por IA (Cursor, Claude Code, Codex) para acelerar refactors y escritura de pruebas",
        ],
        impact:
          "Plan 2040 CRM App — plataforma web y app móvil en React Native para operaciones comunitarias y de clientes a gran escala.",
      },
      {
        id: "exp-2",
        company: "Spin by OXXO (FEMSA)",
        role: "Ingeniero Frontend · React Native",
        startDate: "2023-07",
        endDate: "2025-05",
        technologies: [
          "React Native",
          "TypeScript",
          "Jest",
          "SonarCloud",
          "Bitrise",
          "Monorepo",
        ],
        achievements: [
          "Entregué a producción flujos de cuenta, transferencias y pagos con React Native, TypeScript, navegación y manejo de estado",
          "Creé patrones reutilizables de pantallas, formularios y navegación, reduciendo ~25% el trabajo repetitivo de UI",
          "Integré quality gates de Jest + SonarCloud en el pipeline de CI, reduciendo ~20% las regresiones recurrentes",
          "Mejoré ~20% el tiempo de arranque y el render en pantallas fintech de alto tráfico",
        ],
        impact:
          "App fintech (iOS/Android) de cuenta digital, transferencias y pagos utilizada por millones de usuarios en México.",
      },
      {
        id: "exp-3",
        company: "iBUILD Global, Inc.",
        role: "Ingeniero Frontend · React",
        startDate: "2022-09",
        endDate: "2023-07",
        technologies: [
          "React",
          "TypeScript",
          "REST APIs",
          "React Testing Library",
          "Axios",
        ],
        achievements: [
          "Diseñé la arquitectura de módulos React para proyectos, contratistas e hitos, reduciendo el acoplamiento entre módulos",
          "Integré APIs REST de gestión de proyectos y pagos digitales en 15+ flujos con estados de carga y error robustos",
          "Introduje React Testing Library y revisiones entre pares, reduciendo defectos frontend recurrentes",
        ],
        impact:
          "Plataforma construction-tech que conecta propietarios, contratistas y proveedores con pagos digitales por hitos.",
      },
      {
        id: "exp-4",
        company: "Cotemar, S.A. de C.V.",
        role: "Ingeniero Frontend · React Native",
        startDate: "2021-07",
        endDate: "2022-09",
        technologies: [
          "React Native",
          "TypeScript",
          "REST APIs",
          "Design Tokens",
        ],
        achievements: [
          "Desarrollé autenticación, nómina, pase de lista y citas con validación en TypeScript e integración REST",
          "Mantuve componentes compartidos y design tokens para Rewards, notificaciones e información de embarcaciones y puertos",
          "Optimicé el render de listas e imágenes para un desempeño fluido en dispositivos de gama media usados en campo",
        ],
        impact:
          "App móvil (iOS/Android) para empleados y proveedores de una empresa de servicios petroleros costa afuera.",
      },
    ],
  },
  achievements: {
    title: "Certificaciones",
    subtitle: "Desarrollo profesional y formación",
    typeLabels: {
      certification: "Certificación",
    },
    items: [
      {
        id: "ach-1",
        title: "Senior Mobile Development Course",
        description:
          "Programa avanzado (sep–nov 2024) de React Native, TypeScript, arquitectura, optimización de rendimiento, CI/CD y seguridad.",
        type: "certification",
        year: 2024,
        link: "https://www.ironhack.com",
      },
      {
        id: "ach-2",
        title: "React Native Accelerator Program",
        description:
          "Programa intensivo (jul–oct 2023) de React Native, TypeScript, pruebas con Jest, Git/GitFlow, principios SOLID y arquitectura escalable.",
        type: "certification",
        year: 2023,
        link: "https://www.ironhack.com",
      },
    ],
  },
  learning: {
    title: "Actualmente aprendiendo",
    subtitle: "Tecnologías y áreas que estoy explorando",
    items: [
      {
        name: "Agentes de IA y MCP",
        description:
          "Flujos con agentes e integraciones Model Context Protocol para herramientas de desarrollo",
      },
      {
        name: "Next.js App Router y Server Components",
        description:
          "Render en servidor, streaming y caché para apps web rápidas",
      },
      {
        name: "APIs con Node.js + PostgreSQL",
        description:
          "Backends tipados y modelado de datos para llevar features de punta a punta",
      },
      {
        name: "System Design de Frontend",
        description:
          "Arquitectura escalable para aplicaciones web y móviles grandes",
      },
    ],
  },
  contact: {
    title: "Contacto",
    headline: "¿Buscas un ingeniero frontend?",
    description:
      "Estoy abierto a posiciones de tiempo completo como Senior Frontend o Software Engineer (Frontend), remoto o híbrido. Con gusto platicamos sobre tu equipo, tu producto y el stack.",
    emailLabel: "Email",
    emailDesc: "Respuesta en 24h",
    githubLabel: "GitHub",
    githubDesc: "Código y proyectos",
    linkedinLabel: "LinkedIn",
    linkedinDesc: "Trayectoria profesional",
    copyEmail: "Copiar email",
    copied: "Email copiado",
    writeEmail: "Enviarme un email",
  },
  footer: {
    copyright: "Todos los derechos reservados.",
  },
};
