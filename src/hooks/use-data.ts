"use client";

import { useEffect, useState, useCallback, useRef } from "react";
import { api } from "@/lib/api-client";
import type {
  Profile,
  Skill,
  Service,
  Project,
  ExperienceItem,
  EducationItem,
  Certification,
  Testimonial,
} from "@/types";

interface UseDataResult<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  refetch: () => void;
}

function useData<T>(fetcher: () => Promise<T>): UseDataResult<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const fetcherRef = useRef(fetcher);
  fetcherRef.current = fetcher;

  const load = useCallback(async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await fetcherRef.current();
      setData(result);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load data");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { data, isLoading, error, refetch: load };
}

export function useProfile() {
  return useData(() => api.get<Profile>("/profile"));
}

export function useSkills() {
  return useData(async () => {
    const res = await api.get<{ data: Skill[] }>("/skills");
    return res.data;
  });
}

export function useServices() {
  return useData(async () => {
    const res = await api.get<{ data: Service[] }>("/services");
    return res.data;
  });
}

export function useProjects() {
  return useData(async () => {
    const res = await api.get<{ data: Project[] }>("/projects");
    return res.data;
  });
}

export function useExperience() {
  return useData(async () => {
    const res = await api.get<{ data: ExperienceItem[] }>("/experience");
    return res.data;
  });
}

export function useEducation() {
  return useData(async () => {
    const res = await api.get<{ data: EducationItem[] }>("/education");
    return res.data;
  });
}

export function useCertifications() {
  return useData(async () => {
    const res = await api.get<{ data: Certification[] }>("/certifications");
    return res.data;
  });
}

export function useTestimonials() {
  return useData(async () => {
    const res = await api.get<{ data: Testimonial[] }>("/testimonials");
    return res.data;
  });
}

export function useSkillCategories() {
  return useData(() => api.get<string[]>("/skills?only=categories"));
}

export function useProjectFilters() {
  return useData(() => api.get<string[]>("/projects?only=filters"));
}

export function useSiteSettings(keys: string[]) {
  return useData(() => {
    const qs = keys.length ? `?keys=${keys.join(",")}` : "";
    return api.get<Record<string, any>>(`/settings/public${qs}`);
  });
}
