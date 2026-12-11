"use client";

import { useEffect, useState } from "react";
import { useDebounce } from "@/utils/useDebounce";
import { useBlogs } from "../queries";
import type { Blog, BlogStatus } from "../types";
import AdminBlogTableFilter from "./admin-blog-table-filter";
import AdminBlogTableList from "./admin-blog-table-list";
import AdminBlogTablePagination from "./admin-blog-table-pagination";
import AdminBlogTableSearch from "./admin-blog-table-search";

const LIMIT_PER_PAGE = 8; // Number of blogs per page
const DEBOUNCE_DELAY = 300; // Delay in milliseconds for debouncing search input

export default function AdminBlogTable() {
  const [searchKeyword, setSearchKeyword] = useState("");
  const [status, setStatus] = useState<BlogStatus | "">("");
  const [authorId, setAuthorId] = useState("");
  const [date, setDate] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedBlogs, setSelectedBlogs] = useState<Blog[]>([]);
  const debouncedSearchKeyword = useDebounce(searchKeyword, DEBOUNCE_DELAY);

  const {
    data: blogs,
    isLoading,
    isFetching,
    isError,
    error,
  } = useBlogs({
    page: currentPage,
    limit: LIMIT_PER_PAGE,
    search: debouncedSearchKeyword.trim(),
    status: status || undefined,
    authorId: authorId || undefined,
    date: date || undefined,
  });

  const totalPages = blogs?.meta?.totalPages;

  // Move back if the current page no longer exists (e.g. after a delete)
  useEffect(() => {
    if (totalPages === undefined) return; // data not loaded yet

    const lastPage = Math.max(1, totalPages);
    if (currentPage > lastPage) {
      setCurrentPage(lastPage);
    }
  }, [totalPages, currentPage]);

  function resetPageAndSelection() {
    setCurrentPage(1);
    setSelectedBlogs([]);
  }

  function onSearchChange(value: string) {
    setSearchKeyword(value);
    resetPageAndSelection();
  }

  function onStatusChange(value: BlogStatus | "") {
    setStatus(value);
    resetPageAndSelection();
  }

  function onAuthorChange(value: string) {
    setAuthorId(value);
    resetPageAndSelection();
  }

  function onDateChange(value: string) {
    setDate(value);
    resetPageAndSelection();
  }

  function clearFilters() {
    setSearchKeyword("");
    setStatus("");
    setAuthorId("");
    setDate("");
    resetPageAndSelection();
  }

  if (isLoading) {
    return <p>Loading blogs...</p>;
  }

  if (isError) {
    return <p>Error loading blogs: {error?.message}</p>;
  }

  return (
    <>
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <AdminBlogTableSearch
            searchKeyword={searchKeyword}
            onSearchChange={onSearchChange}
          />
          <AdminBlogTableFilter
            status={status}
            onStatusChange={onStatusChange}
            authorId={authorId}
            onAuthorChange={onAuthorChange}
            date={date}
            onDateChange={onDateChange}
            onClearFilters={clearFilters}
          />
        </div>

        {selectedBlogs.length > 0 && (
          <p className="text-sm text-gray-600">
            {selectedBlogs.length} blog(s) selected
          </p>
        )}
      </div>

      <AdminBlogTableList
        blogs={blogs?.data ?? []}
        onSelected={setSelectedBlogs}
        selectedBlogs={selectedBlogs}
      />

      <AdminBlogTablePagination
        total={blogs?.meta?.total ?? 0}
        page={currentPage}
        limit={LIMIT_PER_PAGE}
        isLoading={isFetching}
        onPageChange={setCurrentPage}
      />
    </>
  );
}