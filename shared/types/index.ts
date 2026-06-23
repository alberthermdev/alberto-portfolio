export interface NavLink {
  label: string;
  href: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  type:
    | "opensource"
    | "certification"
    | "hackathon"
    | "publication"
    | "recognition";
  year: number;
  link?: string;
}

export interface LearningTopic {
  name: string;
  description: string;
  icon?: string;
}
