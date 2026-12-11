import { HistoryView } from "@/components/history/history-view";
import { requireSession } from "@/lib/auth";
import { getGoals } from "@/lib/goals-data";
import { getHistoryItems } from "@/lib/transactions-data";

export const metadata = {
  title: "Riwayat — Simponi",
};

export default async function HistoryPage() {
  const session = await requireSession();

  const [history, goals] = await Promise.all([
    getHistoryItems(session),
    getGoals(session),
  ]);

  return (
    <HistoryView
      items={history.items}
      goals={goals.map((goal) => ({ id: goal.id, title: goal.title, emoji: goal.emoji }))}
      now={history.fetchedAt}
    />
  );
}
