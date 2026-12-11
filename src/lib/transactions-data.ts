import type { Session } from "@/lib/auth";
import { demoDashboardData } from "@/lib/demo-data";
import { createServerSupabase } from "@/lib/supabase/server";
import type { TransactionType } from "@/lib/types";

export type HistoryItem = {
  id: string;
  goalId: string | null;
  goalTitle: string;
  goalEmoji: string;
  type: TransactionType;
  amount: number;
  note: string | null;
  createdAt: string;
};

type Row = {
  id: string;
  goal_id: string | null;
  type: TransactionType;
  amount: number;
  note: string | null;
  created_at: string;
  goals: { title: string; emoji: string | null } | null;
};

export type HistoryPayload = {
  items: HistoryItem[];
  fetchedAt: number;
};

export async function getHistoryItems(session: Session): Promise<HistoryPayload> {
  const fetchedAt = Date.now();

  if (session.isDemo) {
    return {
      fetchedAt,
      items: demoDashboardData.transactions.map((tx) => {
        const goal = demoDashboardData.goals.find((item) => item.id === tx.goalId);
        return {
          id: tx.id,
          goalId: tx.goalId,
          goalTitle: goal?.title ?? "Tanpa target",
          goalEmoji: goal?.emoji ?? "🎯",
          type: tx.type,
          amount: tx.amount,
          note: tx.note,
          createdAt: tx.createdAt,
        };
      }),
    };
  }

  const supabase = await createServerSupabase();
  const { data } = await supabase
    .from("transactions")
    .select("id, goal_id, type, amount, note, created_at, goals(title, emoji)")
    .order("created_at", { ascending: false })
    .limit(300);

  return {
    fetchedAt,
    items: ((data ?? []) as unknown as Row[]).map((row) => ({
      id: row.id,
      goalId: row.goal_id,
      goalTitle: row.goals?.title ?? "Tanpa target",
      goalEmoji: row.goals?.emoji ?? "🎯",
      type: row.type,
      amount: Number(row.amount),
      note: row.note,
      createdAt: row.created_at,
    })),
  };
}
