export interface Project {
  id: string;
  name: string;
  description: string;
  problem: string;
  solution: string;
  result: string;
  learnings: string[];
  technologies: string[];
  architecture?: string;
  challenges: string[];
  image?: string;
  links: {
    github?: string;
    demo?: string;
  };
  featured: boolean;
  year: number;
}
