import Link from "next/link";

export default function AdminBlogHeader() {
  return (
    <header className="flex items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl font-semibold">Blogs</h1>
        <p className="text-sm text-gray-500">Manage your blog articles</p>
      </div>
      <Link
        href="/dashboard/blog/create"
        className="rounded-lg bg-black px-4 py-2 text-sm text-white hover:bg-gray-800"
      >
        + Create Blog
      </Link>
    </header>
  );
}
