import Link from "next/link";
import LogoutButton from "@/features/auth/components/logout-button";
import Providers from "./providers";

export default function DashboardLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="min-h-dvh relative flex flex-col">
      <header className="border-b border-gray-200 text-gray-700 text-sm py-4">
        <nav className="max-w-7xl m-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/dashboard">Dashboad</Link>
            <Link href="/dashboard/blog">Blog</Link>
            <Link href="/dashboard/product">Product</Link>
            <Link href="/dashboard/order">Order</Link>
            <Link href="/dashboard/payment">Payment</Link>
            <Link href="/dashboard/user">User</Link>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/dashboard/profile">Profile</Link>
            <LogoutButton />
          </div>
        </nav>
      </header>
      <main className="max-w-7xl m-auto p-6 flex-1 w-full">
        <Providers>{children}</Providers>
      </main>
    </div>
  );
}
