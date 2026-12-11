"use client";

import Link from "next/link";
import type { ChangeEvent } from "react";
import { dummyUsers } from "@/features/user/dummy";
import { formatDate } from "@/utils/date";
import { useDeleteBlog } from "../mutations";
import type { Blog } from "../types";

type AdminBlogTableProps = {
  onSelected: (selected: Blog[]) => void;
  selectedBlogs: Blog[];
  blogs: Blog[];
};

export default function AdminBlogTableList({
  blogs,
  onSelected,
  selectedBlogs,
}: AdminBlogTableProps) {
  const deleteBlog = useDeleteBlog();
  const allSelected =
    blogs.length > 0 &&
    blogs.every((blog) => selectedBlogs.some((b) => b.slug === blog.slug));

  function handleSelectAll(event: ChangeEvent<HTMLInputElement>) {
    if (event.target.checked) {
      onSelected(blogs);
    } else {
      onSelected([]);
    }
  }

  function handleSelect(blog: Blog, event: ChangeEvent<HTMLInputElement>) {
    if (event.target.checked) {
      if (!selectedBlogs.some((selected) => selected.slug === blog.slug)) {
        onSelected([...selectedBlogs, blog]);
      }
    } else {
      onSelected(selectedBlogs.filter((b) => b.slug !== blog.slug));
    }
  }

  function handleDeleteBySlug(slug: string) {
    if (window.confirm("Delete this blog?")) {
      deleteBlog.mutate(slug);
    }
  }

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-50 text-gray-600">
          <tr>
            <th className="w-12 px-4 py-3">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={handleSelectAll}
                aria-label="Select all blogs"
              />
            </th>
            <th className="px-4 py-3">Title</th>
            <th className="px-4 py-3">Author</th>
            <th className="px-4 py-3">Date</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-200">
          {blogs.length === 0 ? (
            <tr>
              <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                No blogs found.
              </td>
            </tr>
          ) : (
            blogs.map((blog) => (
              <tr key={blog.slug} className="hover:bg-gray-50">
                <td className="px-4 py-4">
                  <input
                    type="checkbox"
                    checked={selectedBlogs.some(
                      (selected) => selected.slug === blog.slug,
                    )}
                    onChange={(event) => handleSelect(blog, event)}
                    aria-label={`Select ${blog.title}`}
                  />
                </td>

                <td className="min-w-64 px-4 py-4">
                  <div className="font-medium text-gray-900">{blog.title}</div>
                  <div className="mt-1 text-xs text-gray-500">
                    {blog.category}
                  </div>
                </td>

                <td className="px-4 py-4 text-gray-600">
                  {dummyUsers.find((user) => user.id === blog.user_id)
                    ?.username ?? blog.user_id}
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-gray-600">
                  {formatDate(blog.created_at)}
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      blog.status === "published"
                        ? "bg-green-100 text-green-700"
                        : blog.status === "draft"
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {blog.status.charAt(0).toUpperCase() + blog.status.slice(1)}
                  </span>
                </td>

                <td className="whitespace-nowrap px-4 py-4 text-right">
                  <div className="flex items-center justify-end gap-3">
                    <Link
                      href={`/blogs/${blog.slug}/edit`}
                      className="text-blue-600 hover:underline"
                    >
                      Edit
                    </Link>

                    <button
                      type="button"
                      disabled={deleteBlog.isPending}
                      onClick={() => handleDeleteBySlug(blog.slug)}
                      className="text-red-600 hover:underline disabled:opacity-50"
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
