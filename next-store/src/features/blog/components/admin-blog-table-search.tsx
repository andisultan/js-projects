"use client";

type AdminBlogTableSearchProps = {
  searchKeyword: string;
  onSearchChange: (value: string) => void;
};

export default function AdminBlogTableSearch({
  searchKeyword,
  onSearchChange,
}: AdminBlogTableSearchProps) {
  return (
    <input
      type="search"
      placeholder="Search blog title..."
      value={searchKeyword}
      onChange={(event) => onSearchChange(event.target.value)}
      className="w-full max-w-sm rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-black"
    />
  );
}
