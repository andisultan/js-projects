import { useMutation, useQueryClient } from "@tanstack/react-query";
import { blogKeys } from "./queries";
import { createBlog, deleteBlogBySlug, updateBlog } from "./services";
import type { Blog, BlogInput } from "./types";

export function useCreateBlog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: BlogInput) => {
      const response = createBlog(payload);
      if (!response.success) {
        throw new Error(response.message);
      }

      return response;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: blogKeys.all,
      });
    },
  });
}

export function useUpdateBlog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      slug,
      payload,
    }: {
      slug: string;
      payload: Partial<Blog>;
    }) => {
      const response = updateBlog(slug, payload);
      if (!response.success || !response.data) {
        throw new Error(response.message);
      }

      return response;
    },

    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: blogKeys.all,
      });

      queryClient.invalidateQueries({
        queryKey: blogKeys.detail(variables.slug),
      });
    },
  });
}

export function useDeleteBlog() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (slug: string) => {
      const response = deleteBlogBySlug(slug);
      if (!response.success) {
        throw new Error(response.message);
      }

      return response;
    },

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: blogKeys.all,
      });
    },
  });
}
