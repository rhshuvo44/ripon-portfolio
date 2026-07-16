import { z } from "zod";

export const url = z.string().url().optional().or(z.literal(""));

export const skillCategory = z.enum(["Frontend", "Backend", "Database", "DevOps & Tools"]);

export const projectFilter = z.enum(["All", "React", "Next.js", "Full Stack"]);

export const projectStatus = z.enum(["Completed", "Active", "In Progress"]);

// Service
export const createServiceSchema = z.object({
  index: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  icon: z.string().min(1),
  order: z.number().int().optional(),
});

export const updateServiceSchema = createServiceSchema.partial();

// Auth
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, "Password is required"),
});

// Profile
export const socialLinkSchema = z.object({
  name: z.string().min(1),
  url: z.string().min(1),
  icon: z.string().min(1),
});

export const updateProfileSchema = z.object({
  name: z.string().min(1).optional(),
  firstName: z.string().min(1).optional(),
  lastName: z.string().min(1).optional(),
  designation: z.string().min(1).optional(),
  tagline: z.string().min(1).optional(),
  bio: z.string().min(1).optional(),
  longBio: z.array(z.string()).optional(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  location: z.string().optional(),
  availability: z.string().optional(),
  responseTime: z.string().optional(),
  resumeUrl: z.string().optional(),
  avatarUrl: z.string().optional(),
  yearsExperience: z.number().int().min(0).optional(),
  projectsCompleted: z.number().int().min(0).optional(),
  clientsServed: z.number().int().min(0).optional(),
  socialLinks: z.array(socialLinkSchema).optional(),
});

// Skill
export const createSkillSchema = z.object({
  name: z.string().min(1),
  level: z.number().int().min(0).max(100),
  category: skillCategory,
  icon: z.string().min(1),
  order: z.number().int().optional(),
});

export const updateSkillSchema = createSkillSchema.partial();

// Project
export const createProjectSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
  longDescription: z.string().min(1),
  image: z.string().min(1),
  tags: z.array(z.string()).optional(),
  category: z.array(projectFilter).optional(),
  liveUrl: url,
  githubUrl: url,
  status: projectStatus.optional(),
  featured: z.boolean().optional(),
  year: z.string().min(1),
  order: z.number().int().optional(),
});

export const updateProjectSchema = createProjectSchema.partial();

// Experience
export const createExperienceSchema = z.object({
  role: z.string().min(1),
  company: z.string().min(1),
  location: z.string().min(1),
  type: z.string().min(1),
  startDate: z.string().min(1),
  endDate: z.string().min(1),
  responsibilities: z.array(z.string()).optional(),
  technologies: z.array(z.string()).optional(),
  order: z.number().int().optional(),
});

export const updateExperienceSchema = createExperienceSchema.partial();

// Education
export const createEducationSchema = z.object({
  degree: z.string().min(1),
  institution: z.string().min(1),
  location: z.string().min(1),
  year: z.string().min(1),
  description: z.string().optional(),
  order: z.number().int().optional(),
});

export const updateEducationSchema = createEducationSchema.partial();

// Certification
export const createCertificationSchema = z.object({
  title: z.string().min(1),
  organization: z.string().min(1),
  date: z.string().min(1),
  image: z.string().min(1),
  credentialUrl: z.string().optional(),
  order: z.number().int().optional(),
});

export const updateCertificationSchema = createCertificationSchema.partial();

// Testimonial
export const createTestimonialSchema = z.object({
  name: z.string().min(1),
  role: z.string().min(1),
  company: z.string().min(1),
  avatar: z.string().min(1),
  review: z.string().min(1),
  rating: z.number().int().min(1).max(5),
  order: z.number().int().optional(),
});

export const updateTestimonialSchema = createTestimonialSchema.partial();

// Contact Message
export const createContactMessageSchema = z.object({
  name: z.string().min(1),
  email: z.string().email(),
  subject: z.string().optional(),
  message: z.string().min(1),
});

export const replyContactMessageSchema = z.object({
  reply: z.string().min(1, "Reply is required"),
});

// Blog
export const createBlogSchema = z.object({
  title: z.string().min(1),
  excerpt: z.string().min(1),
  content: z.string().min(1),
  image: z.string().optional(),
  tags: z.array(z.string()).optional(),
  published: z.boolean().optional(),
});

export const updateBlogSchema = createBlogSchema.partial();

// SEO Setting
export const createSEOSettingSchema = z.object({
  page: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  keywords: z.array(z.string()).optional(),
  ogImage: z.string().optional(),
});

export const updateSEOSettingSchema = createSEOSettingSchema.partial();

// Site Setting
export const createSiteSettingSchema = z.object({
  key: z.string().min(1),
  value: z.any(),
  description: z.string().optional(),
});

export const updateSiteSettingSchema = createSiteSettingSchema.partial();
