import { Skill } from "@/types";

export const skills: Skill[] = [
  { id: "skill-react", name: "React", level: 95, category: "Frontend", icon: "react" },
  { id: "skill-nextjs", name: "Next.js", level: 92, category: "Frontend", icon: "nextjs" },
  { id: "skill-typescript", name: "TypeScript", level: 90, category: "Frontend", icon: "typescript" },
  { id: "skill-tailwind", name: "Tailwind CSS", level: 94, category: "Frontend", icon: "tailwind" },
  { id: "skill-nodejs", name: "Node.js", level: 88, category: "Backend", icon: "nodejs" },
  { id: "skill-express", name: "Express.js", level: 86, category: "Backend", icon: "express" },
  { id: "skill-api", name: "REST APIs", level: 90, category: "Backend", icon: "api" },
  { id: "skill-mongodb", name: "MongoDB", level: 84, category: "Database", icon: "mongodb" },
  { id: "skill-postgresql", name: "PostgreSQL", level: 82, category: "Database", icon: "postgresql" },
  { id: "skill-prisma", name: "Prisma", level: 80, category: "Database", icon: "prisma" },
  { id: "skill-docker", name: "Docker", level: 75, category: "DevOps & Tools", icon: "docker" },
  { id: "skill-github", name: "GitHub", level: 92, category: "DevOps & Tools", icon: "github" },
];

export const skillCategories = [
  "Frontend",
  "Backend",
  "Database",
  "DevOps & Tools",
] as const;

export const coreTechnologies = [
  "TypeScript",
  "Node.js",
  "Express",
  "Next.js",
  "MongoDB",
  "PostgreSQL",
  "Docker",
  "Prisma",
  "React",
  "Tailwind",
  "Shadcn/UI",
];
