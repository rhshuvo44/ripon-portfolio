"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { adminApi } from "@/lib/api-admin";
function listKey(apiPath: string, params?: Record<string, string>) {
  const qs = params ? "?" + new URLSearchParams(params).toString() : "";
  return [apiPath, qs] as const;
}

function itemKey(apiPath: string, id: string) {
  return [apiPath, id] as const;
}

export function useAdminList<T = any>(
  apiPath: string,
  params?: Record<string, string>
) {
  const searchParams = new URLSearchParams();
  if (params) {
    if (params.page) searchParams.set("page", String(params.page));
    if (params.limit) searchParams.set("limit", String(params.limit));
    if (params.search) searchParams.set("search", params.search);
    if (params.sort) searchParams.set("sort", params.sort);
    if (params.filter) {
      Object.entries(params.filter).forEach(([k, v]) => {
        if (v !== undefined && v !== "") searchParams.set(`filter[${k}]`, String(v));
      });
    }
    Object.entries(params).forEach(([k, v]) => {
      if (!["page", "limit", "search", "sort", "filter"].includes(k) && v !== undefined) {
        searchParams.set(k, String(v));
      }
    });
  }
  const qs = searchParams.toString();

  return useQuery({
    queryKey: listKey(apiPath, qs ? Object.fromEntries(searchParams) : undefined),
    queryFn: async () => {
      const url = qs ? `${apiPath}?${qs}` : apiPath;
      const res = await adminApi.get<{ data: T[]; total: number; page: number; limit: number; totalPages: number }>(url);
      return res;
    },
  });
}

export function useAdminItem<T = any>(apiPath: string, id: string | null) {
  return useQuery({
    queryKey: itemKey(apiPath, id ?? ""),
    queryFn: async () => {
      const res = await adminApi.get<T>(`${apiPath}/${id}`);
      return res;
    },
    enabled: !!id,
  });
}

export function useAdminCreate(apiPath: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: unknown) => {
      const res = await adminApi.post(apiPath, data);
      return res;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [apiPath] });
    },
  });
}

export function useAdminUpdate(apiPath: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: string; data: unknown }) => {
      const res = await adminApi.put(`${apiPath}/${id}`, data);
      return res;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [apiPath] });
    },
  });
}

export function useAdminDelete(apiPath: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await adminApi.delete(`${apiPath}/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [apiPath] });
    },
  });
}
