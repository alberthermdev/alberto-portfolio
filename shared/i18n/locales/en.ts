import type { Dictionary } from "../types";

export const en: Dictionary = {
  meta: {
    title: "Alberto Hermosillo | Senior Frontend Engineer",
    titleTemplate: "%s | Alberto Hermosillo",
    description:
      "Senior Frontend Engineer with 5+ years shipping production web and mobile products with React, Next.js, TypeScript, and React Native. Full-stack experience with Node.js, Laravel, PostgreSQL, and Firebase, plus AI-assisted development.",
    keywords: [
      "frontend engineer",
      "software engineer",
      "react",
      "next.js",
      "typescript",
      "react native",
      "node.js",
      "full-stack",
      "ai-assisted development",
      "portfolio",
    ],
    ogTitle: "Alberto Hermosillo | Senior Frontend Engineer",
    ogDescription:
      "Frontend Engineer building production web and mobile products with React, Next.js, TypeScript, and React Native — full-stack and AI-assisted.",
  },
  nav: [
    { label: "About", href: "#about" },
    { label: "Experience", href: "#experience" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    status: "Open to Senior Frontend roles",
    name: "Alberto Hermosillo",
    title: "Senior Frontend Engineer",
    description:
      "I build production web and mobile products with React, Next.js, TypeScript, and React Native, with full-stack experience in Node.js, Laravel, PostgreSQL, and Firebase and an AI-assisted workflow. 5+ years shipping for fintech, CRM, construction-tech, and oil & gas.",
    location: "Mazatlán, Sinaloa, México",
    github: "GitHub",
    linkedin: "LinkedIn",
    viewProjects: "View projects",
    downloadCV: "Download CV",
    contactCta: "Contact me",
  },
  about: {
    title: "About me",
    statement:
      "Frontend engineer focused on product quality: fast, accessible and maintainable interfaces for web and mobile.",
    paragraphs: [
      "I'm a Frontend Engineer with 5+ years of experience shipping production web and mobile products with React, Next.js, TypeScript, and React Native/Expo. I care about component architecture, design systems, performance, and testing — the things that keep a product fast to change and pleasant to use.",
      "I've worked across fintech (Spin by OXXO, used by millions in Mexico), CRM, construction-tech, and oil & gas, collaborating with product, design, and backend teams. On the server side I work with Node.js, Laravel, PostgreSQL, and Firebase, so I can own features end to end.",
      "I use AI-assisted engineering every day — Cursor, Claude Code, Codex, the OpenAI API, agents, and MCP — to move faster on scaffolding, refactors, and tests while keeping code review and quality standards high. I prefer clean, testable code over clever abstractions.",
    ],
    facts: [
      {
        value: "5+",
        label: "years shipping to production",
      },
      {
        value: "4",
        label: "companies, from fintech to oil & gas",
      },
      {
        value: "Web + mobile",
        label: "React, Next.js and React Native",
      },
    ],
    photoHint: "Click the photo to flip it",
  },
  skills: {
    title: "Skills",
    subtitle: "Technologies and tools I use daily",
    categories: {
      frontend: "Frontend & Mobile",
      backend: "Backend & Data",
      ai: "AI-Assisted Development",
      tools: "Testing, CI/CD & Tools",
    },
    legendCore: "Daily use",
    legendOther: "Working knowledge",
  },
  projects: {
    title: "Projects",
    subtitle: "Real products I've contributed to in production",
    problem: "Problem",
    solution: "Solution",
    result: "Result",
    architecture: "Architecture",
    learnings: "Learnings",
    viewCase: "Read case study",
    closeCase: "Close case study",
    items: [
      {
        id: "plan2040",
        name: "Plan 2040 CRM App",
        description:
          "CRM web platform and React Native mobile app for large-scale community and client operations, at Exagono Software.",
        problem:
          "Large-scale community and client operations needed one platform to manage relationships, services, and follow-ups without duplicated work across teams.",
        solution:
          "Delivered React (web) and React Native (mobile) modules in TypeScript for client and community workflows, backed by a shared UI kit and a hardened API and data-sync layer.",
        result:
          "A shared UI kit of 30+ components cut duplicated frontend work by ~25%. Data-sync and API client optimizations reduced unnecessary network requests by ~20%.",
        learnings: [
          "A shared UI kit pays off only with clear ownership, docs, and review standards",
          "Most perceived slowness came from redundant requests, not rendering",
          "AI-assisted coding is fastest when paired with strict linting and code reviews",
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
          "React web app and React Native mobile app in TypeScript, shared component library (UI kit), typed API client layer, ESLint and code-review standards, AI-assisted development workflow.",
        links: {},
        featured: true,
        year: 2025,
      },
      {
        id: "spin-oxxo",
        name: "Spin by OXXO",
        description:
          "FEMSA's consumer fintech app (iOS/Android) for digital accounts, transfers, and payments, used by millions in Mexico.",
        problem:
          "A high-traffic fintech app needed fast, reliable money-movement flows and releases that would not regress for millions of users.",
        solution:
          "Shipped account, transfer, and payment flows with React Native and TypeScript, built reusable screen, form, and navigation patterns, and added quality gates to CI.",
        result:
          "~25% less repetitive UI work through reusable patterns, ~20% fewer recurring regressions with Jest + SonarCloud gates, and ~20% faster startup and rendering on high-traffic screens.",
        learnings: [
          "Quality gates in CI are cheaper than hot-fixes in fintech",
          "Startup performance needs profiling of both the JS and native layers",
          "Reusable form and navigation patterns keep large teams consistent",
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
          "Modular React Native monorepo, typed navigation and state management, Bitrise CI with Jest and SonarCloud quality gates, REST API integration.",
        links: {},
        featured: true,
        year: 2024,
      },
      {
        id: "ibuild-platform",
        name: "iBUILD Platform",
        description:
          "Construction-tech platform connecting homeowners, contractors, and suppliers with milestone-based digital payments.",
        problem:
          "Construction projects needed one place to track progress, coordinate contractors, and release payments only when milestones were verified.",
        solution:
          "Architected modular React features for projects, contractors, and milestones, and integrated project-management and digital-payment REST APIs.",
        result:
          "15+ web workflows integrated with robust loading and error states, lower cross-module coupling, and fewer recurring defects after introducing React Testing Library and peer reviews.",
        learnings: [
          "Payment flows need explicit loading, error, and retry states everywhere",
          "Module boundaries matter more than folder structure",
          "Testing user behavior beats testing implementation details",
        ],
        technologies: [
          "React",
          "TypeScript",
          "REST APIs",
          "React Testing Library",
          "Axios",
        ],
        architecture:
          "Modular React web app, reusable dashboard, form, and workflow components, REST integration layer for projects and payments.",
        links: {},
        featured: false,
        year: 2023,
      },
    ],
  },
  experience: {
    title: "Experience",
    subtitle: "Professional journey and impact",
    present: "Present",
    viewResume: "View full résumé",
    items: [
      {
        id: "exp-1",
        company: "Exagono Software",
        role: "Frontend Engineer · React · React Native",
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
          "Delivered 10+ React and React Native modules in TypeScript for client and community workflows on web and mobile",
          "Built a shared UI kit of 30+ reusable components, cutting duplicated web and mobile work by ~25%",
          "Optimized data-sync and API client layers, reducing unnecessary network requests by ~20%",
          "Adopted AI-assisted development (Cursor, Claude Code, Codex) to speed up refactors and test writing",
        ],
        impact:
          "Plan 2040 CRM App — web platform and React Native mobile app for large-scale community and client operations.",
      },
      {
        id: "exp-2",
        company: "Spin by OXXO (FEMSA)",
        role: "Frontend Engineer · React Native",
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
          "Shipped production account, transfer, and payment flows with React Native, TypeScript, navigation, and state management",
          "Created reusable screen, form, and navigation patterns, cutting repetitive UI work by ~25%",
          "Added Jest + SonarCloud quality gates to the CI pipeline, reducing recurring regressions by ~20%",
          "Improved app startup and render performance by ~20% on high-traffic fintech screens",
        ],
        impact:
          "Consumer fintech app (iOS/Android) for digital accounts, transfers, and payments used by millions in Mexico.",
      },
      {
        id: "exp-3",
        company: "iBUILD Global, Inc.",
        role: "Frontend Engineer · React",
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
          "Architected modular React features for projects, contractors, and milestones, reducing cross-module coupling",
          "Integrated project-management and digital-payment REST APIs across 15+ workflows with robust loading and error states",
          "Introduced React Testing Library and peer reviews, reducing recurring frontend defects",
        ],
        impact:
          "Construction-tech platform connecting homeowners, contractors, and suppliers with milestone-based digital payments.",
      },
      {
        id: "exp-4",
        company: "Cotemar, S.A. de C.V.",
        role: "Frontend Engineer · React Native",
        startDate: "2021-07",
        endDate: "2022-09",
        technologies: [
          "React Native",
          "TypeScript",
          "REST APIs",
          "Design Tokens",
        ],
        achievements: [
          "Built authentication, payroll, roll-call, and appointment features with TypeScript validation and REST integration",
          "Maintained shared components and design tokens for Rewards, notifications, and vessel/port information modules",
          "Optimized list and image rendering for smooth performance on mid-range field devices",
        ],
        impact:
          "Mobile app (iOS/Android) for employees and suppliers of an offshore oil & gas services company.",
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
          "Advanced program (Sep–Nov 2024) on React Native, TypeScript, architecture, performance optimization, CI/CD, and security.",
        type: "certification",
        year: 2024,
        link: "https://www.ironhack.com",
      },
      {
        id: "ach-2",
        title: "React Native Accelerator Program",
        description:
          "Intensive program (Jul–Oct 2023) covering React Native, TypeScript, testing with Jest, Git/GitFlow, SOLID principles, and scalable architecture.",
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
        name: "AI Agents & MCP",
        description:
          "Agent workflows and Model Context Protocol integrations for developer tooling",
      },
      {
        name: "Next.js App Router & Server Components",
        description:
          "Server-first rendering, streaming, and caching patterns for fast web apps",
      },
      {
        name: "Node.js + PostgreSQL APIs",
        description:
          "Typed backends and data modeling to own features end to end",
      },
      {
        name: "Frontend System Design",
        description:
          "Scalable architecture for large web and mobile applications",
      },
    ],
  },
  contact: {
    title: "Contact",
    headline: "Hiring a frontend engineer?",
    description:
      "I'm open to full-time Senior Frontend or Software Engineer (Frontend) roles, remote or hybrid. Happy to talk about your team, your product and the stack.",
    emailLabel: "Email",
    emailDesc: "Reply within 24h",
    githubLabel: "GitHub",
    githubDesc: "Code and projects",
    linkedinLabel: "LinkedIn",
    linkedinDesc: "Professional journey",
    copyEmail: "Copy email",
    copied: "Email copied",
    writeEmail: "Send me an email",
  },
  footer: {
    copyright: "All rights reserved.",
  },
};
