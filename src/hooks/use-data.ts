"use client";

import type { Profile, Skill, Service, Project, ExperienceItem, EducationItem, Certification, Testimonial } from "@/types";
import { profile } from "@/data/profile";
import { skills, skillCategories, coreTechnologies } from "@/data/skills";
import { services } from "@/data/services";
import { projects, projectFilters } from "@/data/projects";
import { experience } from "@/data/experience";
import { education } from "@/data/education";
import { certifications } from "@/data/certifications";
import { testimonials } from "@/data/testimonials";

interface UseDataResult<T> {
  data: T;
  isLoading: false;
  error: null;
  refetch: () => void;
}

function staticResult<T>(data: T): UseDataResult<T> {
  return { data, isLoading: false, error: null, refetch: () => {} };
}

export function useProfile() {
  return staticResult(profile);
}

export function useSkills() {
  return staticResult(skills as Skill[]);
}

export function useServices() {
  return staticResult(services as Service[]);
}

export function useProjects() {
  return staticResult(projects as Project[]);
}

export function useExperience() {
  return staticResult(experience as ExperienceItem[]);
}

export function useEducation() {
  return staticResult(education as EducationItem[]);
}

export function useCertifications() {
  return staticResult(certifications as Certification[]);
}

export function useTestimonials() {
  return staticResult(testimonials as Testimonial[]);
}

export function useSkillCategories() {
  return staticResult(skillCategories as unknown as string[]);
}

export function useProjectFilters() {
  return staticResult(projectFilters as unknown as string[]);
}

export function useSiteSettings(_keys: string[]) {
  return staticResult<Record<string, any>>({});
}
