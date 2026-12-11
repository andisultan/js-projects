"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { type FormEvent, useState } from "react";

import { useCreateBlog } from "@/features/blog/mutations";
import type { BlogStatus } from "@/features/blog/types";
import { dummyUsers } from "@/features/user/dummy";

function createSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function CreateBlogPage() {
  const router = useRouter();
  const createBlog = useCreateBlog();

  const [form, setForm] = useState({
    title: "",
    slug: "",
    seoTitle: "",
    seoDescription: "",
    excerpt: "",
    content: "",
    thumbnail: "",
    category: "",
    tags: "",
    userId: "",
    status: "draft" as BlogStatus,
  });

  const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);

  function handleTitleChange(value: string) {
    setForm((prev) => ({
      ...prev,
      title: value,
      slug: slugManuallyEdited ? prev.slug : createSlug(value),
    }));
  }

  function handleChange(field: keyof typeof form, value: string) {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!form.userId) {
      alert("Please select an author.");
      return;
    }

    createBlog.mutate(
      {
        title: form.title,
        slug: form.slug,
        seo: {
          title: form.seoTitle || form.title,
          description: form.seoDescription,
        },
        excerpt: form.excerpt,
        content: form.content,
        thumbnail: form.thumbnail,
        category: form.category,
        tag: form.tags
          .split(",")
          .map((tag) => tag.trim())
          .filter(Boolean),
        user_id: form.userId,
        status: form.status,
      },
      {
        onSuccess: () => {
          router.push("/dashboard/blog");
          router.refresh();
        },
        onError: (error) => {
          alert(error.message || "Failed to create blog.");
        },
      },
    );
  }

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-6">
      <div>
        <Link
          href="/dashboard/blog"
          className="text-sm text-gray-500 hover:text-gray-900"
        >
          ← Back to Blogs
        </Link>

        <h1 className="mt-2 text-2xl font-bold">Create Blog</h1>
        <p className="mt-1 text-sm text-gray-500">
          Create a new blog post for your website.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <section className="space-y-4 rounded-lg border bg-white p-6">
          <h2 className="text-lg font-semibold">Basic Information</h2>

          <div>
            <label htmlFor="title" className="mb-1 block text-sm font-medium">
              Title *
            </label>
            <input
              required
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Enter blog title"
              id="title"
              className="w-full rounded-md border px-3 py-2"
            />
          </div>

          <div>
            <label htmlFor="slug" className="mb-1 block text-sm font-medium">
              Slug *
            </label>
            <input
              required
              value={form.slug}
              onChange={(e) => {
                setSlugManuallyEdited(true);
                handleChange("slug", createSlug(e.target.value));
              }}
              id="slug"
              placeholder="blog-url-slug"
              className="w-full rounded-md border px-3 py-2"
            />
            <p className="mt-1 text-xs text-gray-500">
              URL: /blogs/{form.slug || "your-blog-slug"}
            </p>
          </div>

          <div>
            <label htmlFor="excerpt" className="mb-1 block text-sm font-medium">
              Excerpt *
            </label>
            <textarea
              id="excerpt"
              required
              rows={3}
              value={form.excerpt}
              onChange={(e) => handleChange("excerpt", e.target.value)}
              placeholder="Write a short summary..."
              className="w-full rounded-md border px-3 py-2"
            />
          </div>

          <div>
            <label htmlFor="content" className="mb-1 block text-sm font-medium">
              Content *
            </label>
            <textarea
              id="content"
              required
              rows={12}
              value={form.content}
              onChange={(e) => handleChange("content", e.target.value)}
              placeholder="Write your blog content..."
              className="w-full rounded-md border px-3 py-2"
            />
          </div>
        </section>

        {/* Media & Categorization */}
        <section className="space-y-4 rounded-lg border bg-white p-6">
          <h2 className="text-lg font-semibold">Media & Categorization</h2>

          <div>
            <label
              htmlFor="thumbnail"
              className="mb-1 block text-sm font-medium"
            >
              Thumbnail URL *
            </label>
            <input
              id="thumbnail"
              required
              type="url"
              value={form.thumbnail}
              onChange={(e) => handleChange("thumbnail", e.target.value)}
              placeholder="https://example.com/image.jpg"
              className="w-full rounded-md border px-3 py-2"
            />

            {form.thumbnail && (
              <div className="relative mt-3 h-40 w-full">
                <Image
                  src={form.thumbnail}
                  alt="Thumbnail preview"
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 800px"
                  className="rounded-md object-cover"
                />
              </div>
            )}
          </div>

          <div>
            <label
              htmlFor="category"
              className="mb-1 block text-sm font-medium"
            >
              Category *
            </label>
            <input
              id="category"
              required
              value={form.category}
              onChange={(e) => handleChange("category", e.target.value)}
              placeholder="Technology"
              className="w-full rounded-md border px-3 py-2"
            />
          </div>

          <div>
            <label htmlFor="tags" className="mb-1 block text-sm font-medium">
              Tags
            </label>
            <input
              id="tags"
              value={form.tags}
              onChange={(e) => handleChange("tags", e.target.value)}
              placeholder="react, nextjs, javascript"
              className="w-full rounded-md border px-3 py-2"
            />
          </div>

          <div>
            <label htmlFor="author" className="mb-1 block text-sm font-medium">
              Author *
            </label>
            <select
              id="author"
              required
              value={form.userId}
              onChange={(e) => handleChange("userId", e.target.value)}
              className="w-full rounded-md border px-3 py-2"
            >
              <option value="">Select author</option>
              {dummyUsers.map((user) => (
                <option key={user.id} value={user.id}>
                  {user.username} ({user.email})
                </option>
              ))}
            </select>
          </div>

          {/* Status */}
          <div>
            <label htmlFor="status" className="mb-1 block text-sm font-medium">
              Status *
            </label>
            <select
              id="status"
              required
              value={form.status}
              onChange={(e) => handleChange("status", e.target.value)}
              className="w-full rounded-md border px-3 py-2"
            >
              <option value="draft">Draft</option>
              <option value="published">Published</option>
              <option value="archived">Archived</option>
            </select>
            <p className="mt-1 text-xs text-gray-500">
              Choose the publication status of this blog.
            </p>
          </div>
        </section>

        {/* SEO */}
        <section className="space-y-4 rounded-lg border bg-white p-6">
          <h2 className="text-lg font-semibold">SEO Settings</h2>

          <div>
            <label
              htmlFor="seo-title"
              className="mb-1 block text-sm font-medium"
            >
              SEO Title
            </label>
            <input
              id="seo-title"
              value={form.seoTitle}
              onChange={(e) => handleChange("seoTitle", e.target.value)}
              placeholder="SEO title"
              className="w-full rounded-md border px-3 py-2"
            />
          </div>

          <div>
            <label
              htmlFor="seo-description"
              className="mb-1 block text-sm font-medium"
            >
              SEO Description
            </label>
            <textarea
              id="seo-description"
              rows={3}
              value={form.seoDescription}
              onChange={(e) => handleChange("seoDescription", e.target.value)}
              placeholder="Meta description"
              className="w-full rounded-md border px-3 py-2"
            />
          </div>
        </section>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <Link
            href="/dashboard/blog"
            className="rounded-md border px-4 py-2 text-sm font-medium hover:bg-gray-50"
          >
            Cancel
          </Link>

          <button
            type="submit"
            disabled={createBlog.isPending}
            className="rounded-md bg-blue-600 px-5 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {createBlog.isPending ? "Saving..." : "Create Blog"}
          </button>
        </div>
      </form>
    </div>
  );
}
