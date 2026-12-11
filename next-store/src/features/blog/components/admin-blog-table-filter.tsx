"use client";

import { dummyUsers } from "@/features/user/dummy";
import type { BlogStatus } from "../types";

type AdminBlogTableFilterProps = {
  status: BlogStatus | "";
  onStatusChange: (value: BlogStatus | "") => void;
  authorId: string;
  onAuthorChange: (value: string) => void;
  date: string;
  onDateChange: (value: string) => void;
  onClearFilters: () => void;
};

export default function AdminBlogTableFilter({
  status,
  onStatusChange,
  authorId,
  onAuthorChange,
  date,
  onDateChange,
  onClearFilters,
}: AdminBlogTableFilterProps) {
  const hasFilters =
    status.length > 0 || authorId.length > 0 || date.length > 0;

  return (
    <div className="flex flex-wrap items-center gap-3">
      <select
        value={status}
        onChange={(event) =>
          onStatusChange(event.target.value as BlogStatus | "")
        }
        aria-label="Filter by status"
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black"
      >
        <option value="">All statuses</option>
        <option value="draft">Draft</option>
        <option value="published">Published</option>
        <option value="archived">Archived</option>
      </select>

      <select
        value={authorId}
        onChange={(event) => onAuthorChange(event.target.value)}
        aria-label="Filter by author"
        className="max-w-48 rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black"
      >
        <option value="">All authors</option>
        {dummyUsers.map((user) => (
          <option key={user.id} value={user.id}>
            {user.username}
          </option>
        ))}
      </select>

      <input
        type="date"
        value={date}
        onChange={(event) => onDateChange(event.target.value)}
        aria-label="Filter by publication date"
        className="rounded-lg border border-gray-300 px-3 py-2 text-sm outline-none focus:border-black"
      />

      {hasFilters && (
        <button
          type="button"
          onClick={onClearFilters}
          className="rounded-lg border border-gray-300 px-3 py-2 text-sm hover:bg-gray-50"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
