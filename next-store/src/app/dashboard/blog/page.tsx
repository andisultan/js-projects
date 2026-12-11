import AdminBlogHeader from "@/features/blog/components/admin-blog-header";
import AdminBlogTable from "@/features/blog/components/admin-blog-table";

export default function BlogDashboard() {
  return (
    <div className="space-y-6">
        <AdminBlogHeader />
        <AdminBlogTable />
    </div>
  );
}
