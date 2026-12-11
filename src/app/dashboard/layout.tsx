import { MobileNav, Sidebar } from "@/components/dashboard/sidebar";
import { requireSession } from "@/lib/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireSession();

  return (
    <div className="min-h-dvh bg-background">
      <div className="relative flex w-full gap-4 px-3 py-3 sm:px-4 lg:py-4">
        <Sidebar />
        <main className="min-w-0 flex-1 pb-24 lg:pb-2">{children}</main>
      </div>

      <MobileNav />
    </div>
  );
}
