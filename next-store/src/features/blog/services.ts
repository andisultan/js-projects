import type { ApiResponse } from "@/app/types/api";
import { dummyBlog } from "./dummy";
import type { Blog, BlogInput } from "./types";

export function getBlogs(
  page: number = 1,
  limit: number = 10,
  search?: string,
  category?: string,
  status?: Blog["status"],
  authorId?: string,
  date?: string,
): ApiResponse<Blog[]> {
  const safePage = Number.isFinite(page) ? Math.max(1, Math.floor(page)) : 1;
  const safeLimit = Number.isFinite(limit)
    ? Math.max(1, Math.floor(limit))
    : 10;
  let blogs = [...dummyBlog].sort(
    (a, b) =>
      new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
  );

  // Search by title
  if (search) {
    blogs = blogs.filter((blog) =>
      blog.title.toLowerCase().includes(search.toLowerCase()),
    );
  }

  // Filter by category
  if (category) {
    blogs = blogs.filter(
      (blog) => blog.category.toLowerCase() === category.toLowerCase(),
    );
  }

  if (status) {
    blogs = blogs.filter((blog) => blog.status === status);
  }

  if (authorId) {
    blogs = blogs.filter((blog) => blog.user_id === authorId);
  }

  if (date) {
    blogs = blogs.filter((blog) => blog.created_at.slice(0, 10) === date);
  }

  const total = blogs.length;
  const totalPages = Math.ceil(total / safeLimit);
  const startIndex = (safePage - 1) * safeLimit;
  const paginatedBlogs = blogs.slice(startIndex, startIndex + safeLimit);

  return {
    success: true,
    message: "Blogs retrieved successfully",
    data: paginatedBlogs,
    meta: {
      total,
      page: safePage,
      limit: safeLimit,
      totalPages,
    },
  };
}

export function getBlogBySlug(slug: string): ApiResponse<Blog | null> {
  const blog = dummyBlog.find((item) => item.slug === slug);

  if (!blog) {
    return {
      success: false,
      message: "Blog not found",
      data: null,
    };
  }

  return {
    success: true,
    message: "Blog retrieved successfully",
    data: blog,
  };
}

export function getBlogsByUserId(userId: string): ApiResponse<Blog[]> {
  const blogs = dummyBlog.filter((blog) => blog.user_id === userId);

  return {
    success: true,
    message: "User blogs retrieved successfully",
    data: blogs,
    meta: {
      total: blogs.length,
    },
  };
}

export function getBlogsByCategory(category: string): ApiResponse<Blog[]> {
  const blogs = dummyBlog.filter(
    (blog) => blog.category.toLowerCase() === category.toLowerCase(),
  );

  return {
    success: true,
    message: "Blogs by category retrieved successfully",
    data: blogs,
    meta: {
      total: blogs.length,
    },
  };
}

export function getBlogsByTag(tag: string): ApiResponse<Blog[]> {
  const blogs = dummyBlog.filter((blog) =>
    blog.tag.some((item) => item.toLowerCase() === tag.toLowerCase()),
  );

  return {
    success: true,
    message: "Blogs by tag retrieved successfully",
    data: blogs,
    meta: {
      total: blogs.length,
    },
  };
}

export function createBlog(payload: BlogInput): ApiResponse<Blog | null> {
  const slugExists = dummyBlog.some((blog) => blog.slug === payload.slug);

  if (slugExists) {
    return {
      success: false,
      message: "Blog slug already exists",
      data: null,
    };
  }

  const newBlog: Blog = {
    ...payload,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  dummyBlog.push(newBlog);

  return {
    success: true,
    message: "Blog created successfully",
    data: newBlog,
  };
}

// UPDATE BLOG
export function updateBlog(
  slug: string,
  payload: Partial<Blog>,
): ApiResponse<Blog | null> {
  const index = dummyBlog.findIndex((blog) => blog.slug === slug);

  if (index === -1) {
    return {
      success: false,
      message: "Blog not found",
      data: null,
    };
  }

  const updatedBlog: Blog = {
    ...dummyBlog[index],
    ...payload,
    updated_at: new Date().toISOString(),
  };

  dummyBlog[index] = updatedBlog;

  return {
    success: true,
    message: "Blog updated successfully",
    data: updatedBlog,
  };
}

export function deleteBlogBySlug(slug: string): ApiResponse<null> {
  const index = dummyBlog.findIndex((blog) => blog.slug === slug);

  if (index === -1) {
    return {
      success: false,
      message: "Blog not found",
      data: null,
    };
  }

  dummyBlog.splice(index, 1);

  return {
    success: true,
    message: "Blog deleted successfully",
    data: null,
  };
}
