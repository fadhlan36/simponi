import type { Session } from "@/lib/auth";
import { demoDashboardData } from "@/lib/demo-data";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Goal } from "@/lib/types";

export const GOAL_SELECT =
  "id, title, emoji, target_amount, saved_amount, deadline, created_at";

export type GoalRow = {
  id: string;
  title: string;
  emoji: string | null;
  target_amount: number;
  saved_amount: number;
  deadline: string | null;
  created_at: string;
};

export function mapGoalRow(row: GoalRow): Goal {
  return {
    id: row.id,
    title: row.title,
    emoji: row.emoji ?? "🎯",
    targetAmount: Number(row.target_amount),
    savedAmount: Number(row.saved_amount),
    deadline: row.deadline,
    createdAt: row.created_at,
  };
}

export async function getGoals(session: Session): Promise<Goal[]> {
  if (session.isDemo) {
    return demoDashboardData.goals;
  }

  const supabase = await createServerSupabase();
  const { data } = await supabase
    .from("goals")
    .select(GOAL_SELECT)
    .order("created_at", { ascending: true });

  return ((data ?? []) as GoalRow[]).map(mapGoalRow);
}
