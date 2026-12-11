import { useQuery } from "@tanstack/react-query";
import { getBlogBySlug, getBlogs } from "./services";
import type { BlogListParams } from "./types";

export const blogKeys = {
  all: ["blogs"] as const,

  lists: () => [...blogKeys.all, "list"] as const,

  list: (params: BlogListParams) => [...blogKeys.lists(), params] as const,

  details: () => [...blogKeys.all, "detail"] as const,

  detail: (slug: string) => [...blogKeys.details(), slug] as const,
};

export function useBlogs(params: BlogListParams = {}) {
  return useQuery({
    queryKey: blogKeys.list(params),
    queryFn: async () => {
      const response = getBlogs(
        params.page,
        params.limit,
        params.search,
        params.category,
        params.status,
        params.authorId,
        params.date,
      );

      if (!response.success) {
        throw new Error(response.message);
      }

      return response;
    },
  });
}

export function useBlog(slug: string) {
  return useQuery({
    queryKey: blogKeys.detail(slug),
    queryFn: async () => {
      const response = getBlogBySlug(slug);

      if (!response.success || !response.data) {
        throw new Error(response.message);
      }

      return response;
    },
    enabled: !!slug,
  });
}
