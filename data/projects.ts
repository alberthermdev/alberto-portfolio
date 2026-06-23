import type { Project } from "@/domain/types";

export const projectsData: Project[] = [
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
    challenges: [
      "Cross-platform performance consistency",
      "Offline-first data synchronization",
    ],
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
    challenges: [
      "Performance optimization for millions of users",
      "Complex rewards logic with real-time transactions",
    ],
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
    challenges: [
      "Third-party API reliability and error handling",
      "Cross-platform UI consistency",
    ],
    links: { github: "https://github.com/alberthermdev/ibuild-platform" },
    featured: false,
    year: 2023,
  },
];
