export interface Profile {
  name: string;
  title: string;
  description: string;
  location: string;
  status: string;
  email: string;
  avatar?: string;
  social: {
    github: string;
    linkedin: string;
  };
  resumeUrl?: string;
}
