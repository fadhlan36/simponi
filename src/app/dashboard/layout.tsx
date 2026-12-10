import { MobileNav, Sidebar } from "@/components/dashboard/sidebar";
import { requireSession } from "@/lib/auth";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  await requireSession();

  return (
    <div className="relative min-h-dvh bg-cream">
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-20 size-[460px] rounded-full bg-lavender/50 blur-3xl" />
        <div className="absolute top-1/2 -right-32 size-[420px] rounded-full bg-blush/40 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 size-[420px] rounded-full bg-mint/40 blur-3xl" />
      </div>

      <div className="relative mx-auto flex w-full max-w-[1440px] gap-5 px-3 py-3 sm:px-4 lg:py-4">
        <Sidebar />
        <main className="min-w-0 flex-1 pb-24 lg:pb-2">{children}</main>
      </div>

      <MobileNav />
    </div>
  );
}
