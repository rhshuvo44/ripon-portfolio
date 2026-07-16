import { ExperienceItem } from "@/types";

export const experience: ExperienceItem[] = [
  {
    id: "exp-1",
    role: "Full Stack Developer",
    company: "Sarkar Group",
    location: "Remote · Narayanganj, Bangladesh",
    type: "Full-time",
    startDate: "Nov 2022",
    endDate: "Present",
    responsibilities: [
      "Lead development of a multi-tenant SaaS platform serving 12k+ monthly active users, built on Next.js and PostgreSQL.",
      "Designed and shipped a REST API layer with Express and Prisma, cutting average response times by 40%.",
      "Mentored two junior engineers on code review practices and component architecture.",
      "Set up CI/CD pipelines with GitHub Actions and Docker for zero-downtime deployments.",
    ],
    technologies: ["Next.js", "TypeScript", "PostgreSQL", "Prisma", "Docker"],
  },
];
