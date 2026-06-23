import type { Experience } from "@/domain/types";

export const experienceData: Experience[] = [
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
    type: "work",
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
    type: "work",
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
    type: "work",
  },
];
