import { BaseService } from "./base";

export const skillService = new BaseService("skill");
export const serviceService = new BaseService("service");
export const projectService = new BaseService("project");
export const experienceService = new BaseService("experience");
export const educationService = new BaseService("education");
export const certificationService = new BaseService("certification");
export const testimonialService = new BaseService("testimonial");
export const contactMessageService = new BaseService("contactMessage");

export { profileService } from "./profile-service";
export { authService } from "./auth-service";
export { blogService } from "./blog-service";
export { seoService } from "./seo-service";
export { siteSettingService } from "./site-setting-service";
