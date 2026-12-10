import { DashboardView } from "@/components/dashboard/dashboard-view";
import { requireSession } from "@/lib/auth";
import { getDashboardData } from "@/lib/dashboard-data";

export const metadata = {
  title: "Beranda — Simponi",
};

export default async function DashboardPage() {
  const session = await requireSession();
  const data = await getDashboardData(session);

  return <DashboardView data={data} />;
}
