export interface ISocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface IProfile {
  name: string;
  firstName: string;
  lastName: string;
  designation: string;
  tagline: string;
  bio: string;
  longBio: string[];
  email: string;
  phone: string;
  location: string;
  availability: string;
  responseTime: string;
  resumeUrl: string;
  avatarUrl: string;
  socialLinks: ISocialLink[];
  yearsExperience: number;
  projectsCompleted: number;
  clientsServed: number;
}

export type SkillCategory =
  | "Frontend"
  | "Backend"
  | "Database"
  | "DevOps & Tools";

export interface ISkill {
  name: string;
  level: number;
  category: SkillCategory;
  icon: string;
  order?: number;
}

export interface IService {
  index: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
  order?: number;
}

export type ProjectFilter = "All" | "React" | "Next.js" | "Full Stack";

export interface IProject {
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  category: ProjectFilter[];
  liveUrl?: string;
  githubUrl?: string;
  status: "Completed" | "Active" | "In Progress";
  featured: boolean;
  year: string;
  order?: number;
}

export interface IExperience {
  role: string;
  company: string;
  location: string;
  type: string;
  startDate: string;
  endDate: string;
  responsibilities: string[];
  technologies: string[];
  order?: number;
}

export interface IEducation {
  degree: string;
  institution: string;
  location: string;
  year: string;
  description?: string;
  order?: number;
}

export interface ICertification {
  title: string;
  organization: string;
  date: string;
  image: string;
  credentialUrl?: string;
  order?: number;
}

export interface ITestimonial {
  name: string;
  role: string;
  company: string;
  avatar: string;
  review: string;
  rating: number;
  order?: number;
}

export interface IContactMessage {
  name: string;
  email: string;
  subject?: string;
  message: string;
  read?: boolean;
  reply?: string;
  repliedAt?: Date;
}

export interface IUser {
  email: string;
  password: string;
  name: string;
  resetToken?: string;
  resetTokenExpiry?: Date;
}

export interface IBlog {
  title: string;
  slug?: string;
  excerpt: string;
  content: string;
  image?: string;
  tags: string[];
  published: boolean;
}

export interface ISEOSetting {
  page: string;
  title: string;
  description: string;
  keywords: string[];
  ogImage?: string;
}

export interface ISiteSetting {
  key: string;
  value: unknown;
  description?: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}

export interface Profile {
  name: string;
  firstName: string;
  lastName: string;
  designation: string;
  tagline: string;
  bio: string;
  longBio: string[];
  email: string;
  phone: string;
  location: string;
  availability: string;
  responseTime: string;
  resumeUrl: string;
  avatarUrl: string;
  socials: SocialLink[];
  yearsExperience: number;
  projectsCompleted: number;
  clientsServed: number;
}

export interface Skill {
  id: string;
  name: string;
  level: number;
  category: SkillCategory;
  icon: string;
}

export interface Service {
  id: string;
  index: string;
  title: string;
  description: string;
  tags: string[];
  icon: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  image: string;
  tags: string[];
  category: ProjectFilter[];
  liveUrl: string;
  githubUrl: string;
  status: "Completed" | "Active" | "In Progress";
  featured: boolean;
  year: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  type: string;
  startDate: string;
  endDate: string;
  responsibilities: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  year: string;
  description?: string;
}

export interface Certification {
  id: string;
  title: string;
  organization: string;
  date: string;
  image: string;
  credentialUrl?: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  review: string;
  rating: number;
}
