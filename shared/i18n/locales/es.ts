import type { Dictionary } from "../types";

export const es: Dictionary = {
  meta: {
    title: "Alberto Hermosillo | Frontend Software Engineer",
    titleTemplate: "%s | Alberto Hermosillo",
    description:
      "Frontend Software Engineer con más de 4 años construyendo aplicaciones web y móviles escalables con React y React Native. Portafolio y trayectoria profesional.",
    keywords: [
      "frontend engineer",
      "react",
      "react native",
      "next.js",
      "typescript",
      "portafolio",
      "desarrollo móvil",
    ],
    ogTitle: "Alberto Hermosillo | Frontend Software Engineer",
    ogDescription:
      "Frontend Software Engineer especializado en React y React Native. Creando aplicaciones web y móviles escalables.",
  },
  nav: [
    { label: "Sobre mí", href: "#about" },
    { label: "Tecnologías", href: "#skills" },
    { label: "Proyectos", href: "#projects" },
    { label: "Experiencia", href: "#experience" },
    { label: "Contacto", href: "#contact" },
  ],
  hero: {
    status: "Abierto a oportunidades",
    name: "Alberto Hermosillo",
    title: "Frontend Software Engineer",
    description:
      "Construyo aplicaciones web y móviles escalables con React y React Native. Enfocado en arquitectura limpia, pruebas y optimización de rendimiento. Más de 4 años entregando soluciones confiables en producción.",
    location: "Mazatlán, Sinaloa",
    github: "GitHub",
    linkedin: "LinkedIn",
    viewProjects: "Ver proyectos",
    downloadCV: "Descargar CV",
  },
  about: {
    title: "Sobre mí",
    paragraphs: [
      "Soy Frontend Software Engineer con más de 4 años de experiencia construyendo aplicaciones web y móviles escalables con React y React Native. Me enfoco en arquitectura limpia, pruebas y optimización de rendimiento para entregar soluciones confiables en entornos de producción.",
      "He trabajado en distintas industrias — desde fintech y retail hasta construcción — colaborando con equipos multidisciplinarios para construir productos adoptados por miles de usuarios activos. Creo que el buen software nace de entender tanto al usuario como al sistema.",
      "Mi enfoque combina principios sólidos de ingeniería con decisiones pragmáticas. Prefiero código limpio y probable sobre la sobreingeniería, y siempre estoy explorando nuevas herramientas y patrones para elevar el estándar de calidad y experiencia de desarrollo.",
    ],
  },
  skills: {
    title: "Tecnologías",
    subtitle: "Tecnologías y herramientas que uso a diario",
    categories: {
      frontend: "Frontend",
      tools: "Herramientas",
    },
  },
  projects: {
    title: "Proyectos",
    subtitle: "Productos reales que he construido en producción",
    problem: "Problema",
    solution: "Solución",
    result: "Resultado",
    architecture: "Arquitectura",
    learnings: "Aprendizajes",
    items: [
      {
        id: "plan2040",
        name: "Plan 2040 CRM",
        description:
          "CRM y aplicación móvil para la gestión de operaciones comunitarias, sirviendo a más de 10,000 usuarios activos con React y React Native.",
        problem:
          "Operaciones comunitarias a gran escala necesitaban una plataforma unificada para gestionar residentes, servicios y comunicaciones a través de múltiples canales.",
        solution:
          "Construí un CRM multiplataforma con React para web y React Native para móvil, implementando arquitectura escalable con pipelines CI/CD y API optimizadas.",
        result:
          "30% de mejora en velocidad de entrega y confiabilidad del código. 25% de reducción en tiempos de carga. Adoptado por más de 10,000 usuarios activos.",
        learnings: [
          "Las apps multiplataforma requieren lógica de negocio compartida con UI optimizada por plataforma",
          "CI/CD desde el día uno previene deuda de integración en proyectos a gran escala",
          "Las estrategias de sincronización de API son críticas para experiencias móviles offline-first",
        ],
        technologies: [
          "React",
          "React Native",
          "TypeScript",
          "Tailwind CSS",
          "Redux Toolkit",
          "Firebase",
        ],
        architecture:
          "Monorepo con tipos y lógica de negocio compartidos, app web React, app móvil React Native, capa de integración REST.",
        links: { github: "https://github.com/alberthermdev/plan2040" },
        featured: true,
        year: 2025,
      },
      {
        id: "spin-premia",
        name: "OXXO Spin Premia",
        description:
          "App móvil de lealtad y recompensas construida con React Native y TypeScript en un monorepo escalable, sirviendo a millones de clientes OXXO.",
        problem:
          "Un programa de lealtad retail necesitaba una app móvil confiable y de alto rendimiento para manejar millones de usuarios con lógica compleja de recompensas y transacciones en tiempo real.",
        solution:
          "Desarrollé funcionalidades principales usando React Native y TypeScript en una arquitectura monorepo con CI/CD (Bitrise), pruebas automatizadas (Jest) y análisis estático (SonarCloud).",
        result:
          "30% de reducción en defectos de producción. Mejora en eficiencia de renderizado y tiempo de inicio mediante optimización de estado y carga de assets.",
        learnings: [
          "La arquitectura monorepo permite compartir código pero requiere límites estrictos y herramientas adecuadas",
          "El análisis estático y las pruebas automatizadas son esenciales para mantener calidad a escala",
          "La optimización del tiempo de inicio en React Native requiere perfilar las capas nativa y JS",
        ],
        technologies: [
          "React Native",
          "TypeScript",
          "Redux Toolkit",
          "Jest",
          "Bitrise",
          "SonarCloud",
        ],
        architecture:
          "Monorepo con paquetes compartidos, app React Native, CI/CD con Bitrise, análisis estático con SonarCloud, integración REST.",
        links: { github: "https://github.com/alberthermdev/spin-premia" },
        featured: true,
        year: 2024,
      },
      {
        id: "ibuild-platform",
        name: "iBUILD Platform",
        description:
          "Plataforma de gestión de construcción con interfaces web y móvil para seguimiento de proyectos, pagos y colaboración en equipo.",
        problem:
          "Los equipos de construcción carecían de una plataforma unificada para gestionar proyectos, procesar pagos y comunicarse entre roles.",
        solution:
          "Diseñé y construí componentes UI reutilizables con arquitectura escalable para web y móvil, integrando APIs de terceros para pagos y seguimiento.",
        result:
          "20% más rápido en ciclos de desarrollo y reducción de costos de mantenimiento gracias a componentes reutilizables. Rendimiento multiplataforma asegurado con pruebas y code reviews.",
        learnings: [
          "Las librerías de componentes reutilizables aceleran el desarrollo pero requieren gobernanza consistente",
          "La integración de APIs de terceros necesita manejo robusto de errores y estrategias de reintento",
          "La consistencia multiplataforma exige pruebas disciplinadas en ambas plataformas",
        ],
        technologies: [
          "React",
          "React Native",
          "TypeScript",
          "Tailwind CSS",
          "Axios",
          "Firebase",
        ],
        architecture:
          "Librería de componentes compartida, dashboard web React, app móvil React Native, capa de integración REST/terceros.",
        links: { github: "https://github.com/alberthermdev/ibuild-platform" },
        featured: false,
        year: 2023,
      },
    ],
  },
  experience: {
    title: "Experiencia",
    subtitle: "Trayectoria profesional y resultados",
    present: "Actualidad",
    items: [
      {
        id: "exp-1",
        company: "Exágono Software, S.A. de C.V.",
        role: "Senior Frontend Developer",
        startDate: "2025-01",
        endDate: null,
        technologies: [
          "React",
          "React Native",
          "TypeScript",
          "Redux Toolkit",
          "Firebase",
          "Tailwind CSS",
        ],
        achievements: [
          "Desarrollo y mantenimiento del CRM y aplicaciones móviles de Plan 2040 usando React y React Native, soportando operaciones comunitarias a gran escala",
          "Implementé arquitectura escalable y flujos CI/CD, mejorando la velocidad de entrega y confiabilidad del código en un 30%",
          "Optimicé integraciones de API y sincronización de datos, reduciendo tiempos de carga y problemas multiplataforma en un 25%",
          "Colaboro con equipos de producto y diseño para entregar interfaces centradas en el usuario adoptadas por más de 10,000 usuarios activos",
        ],
        impact:
          "Sirviendo a más de 10,000 usuarios activos con un CRM multiplataforma confiable para gestión comunitaria.",
      },
      {
        id: "exp-2",
        company: "Digital@FEMSA",
        role: "IC3 Software Engineer Mobile",
        startDate: "2023-07",
        endDate: "2024-12",
        technologies: [
          "React Native",
          "TypeScript",
          "Redux Toolkit",
          "Jest",
          "Bitrise",
          "SonarCloud",
        ],
        achievements: [
          "Desarrollé y mantuve funcionalidades principales de la app OXXO Spin Premia usando React Native y TypeScript en una arquitectura monorepo escalable",
          "Mejoré la confiabilidad y rendimiento de la app implementando pipelines CI/CD (Bitrise), pruebas automatizadas (Jest) y análisis estático (SonarCloud), reduciendo defectos en producción un 30%",
          "Optimicé la eficiencia de renderizado y tiempo de inicio mediante la optimización del manejo de estado y carga de assets",
          "Participé en sprints Agile y planeación de roadmap, asegurando la entrega oportuna de lanzamientos de alto impacto alineados con objetivos de negocio",
        ],
        impact:
          "Reducción del 30% en defectos de producción y mejora de rendimiento para millones de clientes OXXO.",
      },
      {
        id: "exp-3",
        company: "iBUILD Global, Inc",
        role: "Frontend Developer",
        startDate: "2022-09",
        endDate: "2023-07",
        technologies: [
          "React",
          "React Native",
          "TypeScript",
          "Tailwind CSS",
          "Axios",
          "Firebase",
        ],
        achievements: [
          "Desarrollé y optimicé funcionalidades web y móviles para la plataforma de gestión de construcción de iBUILD usando React y React Native",
          "Diseñé e implementé componentes UI reutilizables y arquitectura escalable, acelerando ciclos de desarrollo en un 20% y reduciendo costos de mantenimiento",
          "Integré APIs de terceros (pagos, seguimiento de proyectos) y colaboré con equipos multifuncionales para alinear funcionalidades con necesidades reales",
          "Aseguré rendimiento y calidad multiplataforma mediante pruebas, diseño responsivo y code reviews continuos",
        ],
        impact:
          "20% más rápido en ciclos de desarrollo gracias a arquitectura de componentes reutilizables y optimización multiplataforma.",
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
          "Bootcamp avanzado enfocado en React Native, TypeScript, optimización de rendimiento, pipelines CI/CD, protocolos de seguridad e integración de plugins nativos.",
        type: "certification",
        year: 2024,
        link: "https://www.ironhack.com",
      },
      {
        id: "ach-2",
        title: "React Native Accelerator Program",
        description:
          "Bootcamp intensivo cubriendo React Native, TypeScript, pruebas con Jest, principios SOLID, UX/UI y arquitectura de proyectos escalables.",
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
        name: "React Native Reanimated",
        description:
          "Animaciones de alto rendimiento y manejo de gestos para móvil",
      },
      {
        name: "System Design para Móvil",
        description:
          "Patrones de arquitectura escalable para aplicaciones móviles",
      },
      {
        name: "Three.js / React Three Fiber",
        description: "Gráficos 3D interactivos en el navegador y React Native",
      },
      {
        name: "Máquinas de Estado Avanzadas",
        description: "Manejo de estado complejo con XState para UI predecible",
      },
    ],
  },
  contact: {
    title: "Contacto",
    description:
      "¿Buscas un frontend engineer con experiencia en producción con React y React Native? Hablemos.",
    emailLabel: "Email",
    emailDesc: "Respuesta en 24h",
    githubLabel: "GitHub",
    githubDesc: "Código y proyectos",
    linkedinLabel: "LinkedIn",
    linkedinDesc: "Trayectoria profesional",
  },
  footer: {
    copyright: "Todos los derechos reservados.",
  },
};
