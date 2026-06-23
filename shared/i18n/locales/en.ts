import type { Dictionary } from "../types";

export const en: Dictionary = {
  meta: {
    title: "Alberto Hermosillo | Frontend Software Engineer",
    titleTemplate: "%s | Alberto Hermosillo",
    description:
      "Frontend Software Engineer with 4+ years of experience building scalable web and mobile applications with React and React Native. Portfolio and professional journey.",
    keywords: [
      "frontend engineer",
      "react",
      "react native",
      "next.js",
      "typescript",
      "portfolio",
      "mobile development",
    ],
    ogTitle: "Alberto Hermosillo | Frontend Software Engineer",
    ogDescription:
      "Frontend Software Engineer specializing in React and React Native. Building scalable web and mobile applications.",
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    status: "Open to opportunities",
    name: "Alberto Hermosillo",
    title: "Frontend Software Engineer",
    description:
      "I build scalable web and mobile applications with React and React Native. Focused on clean architecture, testing, and performance optimization. 4+ years delivering reliable, user-centered solutions in production.",
    location: "Mazatlán, Sinaloa",
    github: "GitHub",
    linkedin: "LinkedIn",
    viewProjects: "View projects",
    downloadCV: "Download CV",
  },
  about: {
    title: "About me",
    paragraphs: [
      "I'm a Frontend Software Engineer with 4+ years of experience building scalable web and mobile applications using React and React Native. I focus on clean architecture, testing, and performance optimization to deliver reliable, user-centered solutions in production environments.",
      "I've worked across industries — from fintech and retail to construction — collaborating with cross-functional teams to build products adopted by thousands of active users. I believe great software emerges from understanding both the user and the system.",
      "My approach combines solid engineering principles with pragmatic decisions. I prefer clean, testable code over over-engineering, and I'm always exploring new tools and patterns to raise the bar on quality and developer experience.",
    ],
  },
  skills: {
    title: "Skills",
    subtitle: "Technologies and tools I use daily",
    categories: {
      frontend: "Frontend",
      tools: "Tools",
    },
  },
  projects: {
    title: "Projects",
    subtitle: "Real products I've built in production",
    problem: "Problem",
    solution: "Solution",
    result: "Result",
    architecture: "Architecture",
    learnings: "Learnings",
    items: [
      {
        id: "plan2040",
        name: "Plan 2040 CRM",
        description:
          "CRM and mobile application for community operations management, serving 10,000+ active users with React and React Native.",
        problem:
          "Large-scale community operations needed a unified platform to manage residents, services, and communications across multiple channels.",
        solution:
          "Built a cross-platform CRM with React for web and React Native for mobile, implementing scalable architecture with CI/CD pipelines and optimized API integrations.",
        result:
          "30% improvement in delivery speed and code reliability. 25% reduction in load times and cross-platform issues. Adopted by 10,000+ active users.",
        learnings: [
          "Cross-platform apps require shared business logic with platform-specific UI optimization",
          "CI/CD from day one prevents integration debt in large-scale projects",
          "API synchronization strategies are critical for offline-first mobile experiences",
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
          "Monorepo with shared types and business logic, React web app, React Native mobile app, REST API integration layer.",
        links: { github: "https://github.com/alberthermdev/plan2040" },
        featured: true,
        year: 2025,
      },
      {
        id: "spin-premia",
        name: "OXXO Spin Premia",
        description:
          "Loyalty and rewards mobile app built with React Native and TypeScript within a scalable monorepo, serving millions of OXXO customers.",
        problem:
          "A large retail loyalty program needed a reliable, high-performance mobile app to handle millions of users with complex rewards logic and real-time transactions.",
        solution:
          "Developed core features using React Native and TypeScript in a monorepo architecture with CI/CD pipelines (Bitrise), automated testing (Jest), and static analysis (SonarCloud).",
        result:
          "30% reduction in production defects. Improved rendering efficiency and startup time through optimized state management and asset loading.",
        learnings: [
          "Monorepo architecture enables code sharing but requires strict boundaries and tooling",
          "Static analysis and automated testing are essential for maintaining quality at scale",
          "Startup time optimization in React Native requires profiling native and JS layers",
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
          "Monorepo with shared packages, React Native app, Bitrise CI/CD, SonarCloud static analysis, REST API integration.",
        links: { github: "https://github.com/alberthermdev/spin-premia" },
        featured: true,
        year: 2024,
      },
      {
        id: "ibuild-platform",
        name: "iBUILD Platform",
        description:
          "Construction management platform with web and mobile interfaces for project tracking, payments, and team collaboration.",
        problem:
          "Construction teams lacked a unified platform to manage projects, track progress, process payments, and communicate across roles.",
        solution:
          "Designed and built reusable UI components and a scalable architecture for both web and mobile, integrating third-party APIs for payments and project tracking.",
        result:
          "20% faster development cycles and reduced maintenance costs through reusable component architecture. Cross-platform performance ensured with testing and code reviews.",
        learnings: [
          "Reusable component libraries accelerate development but require consistent governance",
          "Third-party API integration needs robust error handling and retry strategies",
          "Cross-platform consistency demands disciplined testing on both platforms",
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
          "Shared component library, React web dashboard, React Native mobile app, REST/third-party API integration layer.",
        links: { github: "https://github.com/alberthermdev/ibuild-platform" },
        featured: false,
        year: 2023,
      },
    ],
  },
  experience: {
    title: "Experience",
    subtitle: "Professional journey and impact",
    present: "Present",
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
          "Develop and maintain Plan 2040's CRM and mobile applications using React and React Native, supporting large-scale community operations",
          "Implemented scalable architecture and CI/CD workflows, improving delivery speed and code reliability by 30%",
          "Optimized API integrations and data synchronization, reducing load times and cross-platform issues by 25%",
          "Collaborate with product and design teams to deliver clean, user-centered interfaces adopted by 10,000+ active users",
        ],
        impact:
          "Serving 10,000+ active users with a reliable, cross-platform CRM for community management.",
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
          "Developed and maintained core features of the OXXO Spin Premia app using React Native and TypeScript within a scalable monorepo architecture",
          "Enhanced app reliability and performance by implementing CI/CD pipelines (Bitrise), automated tests (Jest), and static analysis (SonarCloud), reducing production defects by 30%",
          "Improved rendering efficiency and startup time by optimizing state management and asset loading",
          "Participated in Agile sprints and roadmap planning, ensuring timely delivery of high-impact releases aligned with business objectives",
        ],
        impact:
          "Reduced production defects by 30% and improved app performance for millions of OXXO customers.",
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
          "Developed and optimized web and mobile features for iBUILD's construction management platform using React and React Native",
          "Designed and implemented reusable UI components and scalable architecture, accelerating development cycles by 20% and reducing maintenance costs",
          "Integrated third-party APIs (payments, project tracking) and collaborated with cross-functional teams to align features with real user needs",
          "Ensured cross-platform performance and code quality through testing, responsive design, and continuous code reviews",
        ],
        impact:
          "20% faster development cycles through reusable component architecture and cross-platform optimization.",
      },
    ],
  },
  achievements: {
    title: "Certifications",
    subtitle: "Professional development and training",
    typeLabels: {
      certification: "Certification",
    },
    items: [
      {
        id: "ach-1",
        title: "Senior Mobile Development Course",
        description:
          "Advanced bootcamp focused on React Native, TypeScript, performance optimization, CI/CD pipelines, security protocols, and native plugin integration.",
        type: "certification",
        year: 2024,
        link: "https://www.ironhack.com",
      },
      {
        id: "ach-2",
        title: "React Native Accelerator Program",
        description:
          "Intensive bootcamp covering React Native, TypeScript, testing with Jest, SOLID principles, UX/UI, and scalable project architecture.",
        type: "certification",
        year: 2023,
        link: "https://www.ironhack.com",
      },
    ],
  },
  learning: {
    title: "Currently learning",
    subtitle: "Technologies and areas I'm exploring",
    items: [
      {
        name: "React Native Reanimated",
        description:
          "High-performance animations and gesture handling for mobile",
      },
      {
        name: "System Design for Mobile",
        description:
          "Scalable architecture patterns for large-scale mobile applications",
      },
      {
        name: "Three.js / React Three Fiber",
        description: "Interactive 3D graphics in the browser and React Native",
      },
      {
        name: "Advanced State Machines",
        description:
          "Complex state management with XState for predictable UI behavior",
      },
    ],
  },
  contact: {
    title: "Contact",
    description:
      "Looking for a frontend engineer with production experience in React and React Native? Let's talk.",
    emailLabel: "Email",
    emailDesc: "Reply within 24h",
    githubLabel: "GitHub",
    githubDesc: "Code and projects",
    linkedinLabel: "LinkedIn",
    linkedinDesc: "Professional journey",
  },
  footer: {
    copyright: "All rights reserved.",
  },
};
