export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  id: string;
  index: string;
  icon: string;
  title: string;
  description: string;
  points: string[];
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  location: string;
  category: string;
  year: string;
  image: string;
  size: "large" | "small";
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Value {
  title: string;
  description: string;
}
