import { GoalsView } from "@/components/goals/goals-view";
import { requireSession } from "@/lib/auth";
import { getGoals } from "@/lib/goals-data";

export const metadata = {
  title: "Target Saya — Simponi",
};

export default async function TargetPage() {
  const session = await requireSession();
  const goals = await getGoals(session);

  return <GoalsView initialGoals={goals} isDemo={session.isDemo} />;
}
