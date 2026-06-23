export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string | null;
  technologies: string[];
  achievements: string[];
  impact: string;
  type: "work" | "education";
}
