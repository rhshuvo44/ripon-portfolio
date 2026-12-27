import { Skill } from "@/types";

export const skills: Skill[] = [
  {
    id: "skill-react",
    name: "React.js",
    summary: "Reusable component architecture, hooks, state management, and interactive UIs.",
    category: "Frontend",
    icon: "react",
  },
  {
    id: "skill-nextjs",
    name: "Next.js",
    summary: "App Router, static export, SSR/SSG, SEO metadata, and fast page routing.",
    category: "Frontend",
    icon: "nextjs",
  },
  {
    id: "skill-typescript",
    name: "TypeScript",
    summary: "End-to-end type safety across components, API contracts, and data models.",
    category: "Frontend",
    icon: "typescript",
  },
  {
    id: "skill-javascript",
    name: "JavaScript",
    summary: "Modern ES6+, asynchronous workflows, DOM performance, and browser APIs.",
    category: "Frontend",
    icon: "javascript",
  },
  {
    id: "skill-tailwind",
    name: "Tailwind CSS",
    summary: "Responsive utility-first styling, design tokens, and light/dark theming.",
    category: "Frontend",
    icon: "tailwind",
  },
  {
    id: "skill-nodejs",
    name: "Node.js",
    summary: "Server-side JavaScript services, middleware, authentication, and integrations.",
    category: "Backend",
    icon: "nodejs",
  },
  {
    id: "skill-express",
    name: "Express.js",
    summary: "Structured route handlers, validation pipelines, and modular backend APIs.",
    category: "Backend",
    icon: "express",
  },
  {
    id: "skill-api",
    name: "REST APIs",
    summary: "Clean resource design, JWT/session security, error handling, and integration.",
    category: "Backend",
    icon: "api",
  },
  {
    id: "skill-postgresql",
    name: "PostgreSQL",
    summary: "Relational schema design, indexing, migrations, and transactional queries.",
    category: "Database",
    icon: "postgresql",
  },
  {
    id: "skill-mongodb",
    name: "MongoDB",
    summary: "Document modeling, aggregation pipelines, and flexible application storage.",
    category: "Database",
    icon: "mongodb",
  },
  {
    id: "skill-prisma",
    name: "Prisma",
    summary: "Type-safe ORM queries, schema evolution, and predictable database access.",
    category: "Database",
    icon: "prisma",
  },
  {
    id: "skill-docker",
    name: "Docker",
    summary: "Containerized local environments and repeatable deployment builds.",
    category: "DevOps & Tools",
    icon: "docker",
  },
  {
    id: "skill-github",
    name: "GitHub",
    summary: "Feature-branch workflows, pull request reviews, and GitHub Actions CI/CD.",
    category: "DevOps & Tools",
    icon: "github",
  },
];

export const skillCategories = [
  "Frontend",
  "Backend",
  "Database",
  "DevOps & Tools",
] as const;

export const coreTechnologies = [
  "Next.js",
  "React.js",
  "TypeScript",
  "JavaScript",
  "Node.js",
  "Express.js",
  "PostgreSQL",
  "MongoDB",
  "Prisma",
  "REST APIs",
];
