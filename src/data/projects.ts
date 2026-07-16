
import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "nextbazaar",
    title: "NextBazaar",
    description:
      "A modern e-commerce platform built with Next.js, TypeScript, and Tailwind CSS.",
    longDescription:
      "NextBazaar is a full-featured e-commerce website where users can browse products, add to cart, and place orders. Includes product filtering, search, and user authentication.",
    image: "/nextbazar.PNG",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "Jest", "Playwright"],
    category: ["Next.js", "Full Stack"],
    liveUrl: "https://next-bazaar-ashy.vercel.app",
    githubUrl: "https://github.com/rhshuvo44/NextBazaar",
    status: "Active",
    featured: true,
    year: "2025",
  },
  {
    id: "textiles",
    title: "Textiles - Next.js Template",
    description:
      "A premium Next.js template designed for the textile industry.",
    longDescription:
      "Textiles is a professional Next.js template featuring product galleries, quotation forms, blog sections, and an admin panel. Styled with Tailwind CSS and animated with Framer Motion.",
    image: "/textiles.PNG",
    tags: ["Next.js", "TypeScript", "Tailwind CSS", "DaisyUI", "Framer Motion"],
    category: ["Next.js"],
    liveUrl: "https://textiles.vercel.app",
    githubUrl: "https://github.com/rhshuvo44/textiles",
    status: "Completed",
    featured: true,
    year: "2025",
  },
  {
    id: "factory-evaluation",
    title: "Factory Evaluation - SMD",
    description:
      "A monolithic REST system for product and employee management.",
    longDescription:
      "Factory Evaluation is an enterprise-level application for factory employee performance evaluation, product management, and reporting. Built with React, Redux, and Ant Design.",
    image: "/project-factory.svg",
    tags: ["React", "Redux", "TypeScript", "Ant Design", "JWT", "Zod"],
    category: ["React", "Full Stack"],
    liveUrl: "https://factory-evaluation.vercel.app",
    githubUrl: "https://github.com/rhshuvo44/factory-evaluation",
    status: "Completed",
    featured: false,
    year: "2024",
  },
  {
    id: "foodi",
    title: "Foodi - Restaurant App",
    description:
      "A food delivery app using Firebase authentication and real-time database.",
    longDescription:
      "Foodi is a restaurant application where users can browse menus, place orders, and track order status in real-time. Firebase Authentication and Firestore handle data management.",
    image: "/foodi.PNG",
    tags: ["React", "Firebase", "Tailwind CSS", "DaisyUI", "Vite"],
    category: ["React"],
    liveUrl: "https://foodi-zeta.vercel.app",
    githubUrl: "https://github.com/rhshuvo44/foodi",
    status: "Completed",
    featured: false,
    year: "2024",
  },
  {
    id: "pofo",
    title: "Pofo - Portfolio Template",
    description:
      "A creative portfolio template built with Create React App.",
    longDescription:
      "Pofo is a modern portfolio template designed for freelancers, designers, and developers. Features responsive layout, animations, and a contact form.",
    image: "/pofo.PNG",
    tags: ["React", "JavaScript", "CSS3", "HTML5"],
    category: ["React"],
    liveUrl: "https://pofo1.netlify.app",
    githubUrl: "https://github.com/rhshuvo44/pofo",
    status: "Completed",
    featured: false,
    year: "2022",
  },
  {
    id: "logixs",
    title: "Logixs - Transport & Logistics",
    description:
      "A transport and logistics HTML template with Bootstrap and CSS animations.",
    longDescription:
      "Logixs is a professional HTML template for transport and logistics companies. Features Bootstrap 5, WOW.js animations, and a fully responsive design.",
    image: "/logixs.PNG",
    tags: ["HTML5", "CSS3", "Bootstrap 5", "JavaScript", "WOW.js"],
    category: ["React"],
    liveUrl: "https://rhshuvo44.github.io/logixs-transport-logistics-html-template/",
    githubUrl: "https://github.com/rhshuvo44/logixs-transport-logistics-html-template",
    status: "Completed",
    featured: false,
    year: "2022",
  },
];

export const projectFilters = ["All", "React", "Next.js", "Full Stack"] as const;