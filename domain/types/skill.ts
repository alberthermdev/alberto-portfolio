export interface Skill {
  name: string;
  level: number;
  category: SkillCategory;
}

export type SkillCategory = "Frontend" | "Backend" | "AI" | "Herramientas";
