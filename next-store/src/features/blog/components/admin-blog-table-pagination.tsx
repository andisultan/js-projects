type AdminBlogPaginationProps = {
  total: number;
  page: number;
  limit: number;
  isLoading?: boolean;
  onPageChange: (page: number) => void;
};

const buttonClass =
  "rounded-lg border px-3 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-40";

export default function AdminBlogTablePagination({
  total,
  page,
  limit,
  isLoading = false,
  onPageChange,
}: AdminBlogPaginationProps) {
  const safeLimit = Math.max(1, limit);
  const totalPages = Math.max(1, Math.ceil(total / safeLimit));
  const safePage = Math.min(totalPages, Math.max(1, page));
  const start = total === 0 ? 0 : (safePage - 1) * safeLimit + 1;
  const end = Math.min(safePage * safeLimit, total);

  return (
    <nav
      aria-label="Blog pagination"
      className="flex flex-wrap items-center justify-between gap-3"
    >
      <p className="text-sm text-gray-500">
        Showing {start} to {end} of {total} {total === 1 ? "blog" : "blogs"}
      </p>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={isLoading || safePage <= 1}
          onClick={() => onPageChange(safePage - 1)}
          className={buttonClass}
        >
          Previous
        </button>

        <span className="px-2 text-sm">
          {safePage} / {totalPages}
        </span>

        <button
          type="button"
          disabled={isLoading || safePage >= totalPages}
          onClick={() => onPageChange(safePage + 1)}
          className={buttonClass}
        >
          Next
        </button>
      </div>
    </nav>
  );
}