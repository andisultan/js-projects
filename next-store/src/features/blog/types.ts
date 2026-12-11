export type BlogStatus = "draft" | "published" | "archived";

export type Blog = {
  title: string;
  slug: string;
  seo: {
    title: string;
    description: string;
  };
  excerpt: string;
  content: string;
  thumbnail: string;
  category: string;
  tag: string[];
  user_id: string;
  status: BlogStatus;
  created_at: string;
  updated_at: string;
};

export type BlogInput = Omit<Blog, "created_at" | "updated_at">;

export type BlogListParams = {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  status?: BlogStatus;
  authorId?: string;
  date?: string;
};
