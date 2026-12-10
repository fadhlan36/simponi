import { demoDashboardData } from "@/lib/demo-data";
import type { Session } from "@/lib/auth";
import { createServerSupabase } from "@/lib/supabase/server";
import type { DashboardData, Goal, Transaction } from "@/lib/types";

type GoalRow = {
  id: string;
  title: string;
  emoji: string | null;
  target_amount: number;
  saved_amount: number;
  deadline: string | null;
  created_at: string;
};

type TransactionRow = {
  id: string;
  goal_id: string | null;
  type: "deposit" | "withdraw";
  amount: number;
  note: string | null;
  created_at: string;
};

function pickActiveGoal(goals: Goal[]) {
  const unfinished = goals
    .filter((goal) => goal.savedAmount < goal.targetAmount)
    .sort((a, b) => {
      if (!a.deadline) return 1;
      if (!b.deadline) return -1;
      return a.deadline.localeCompare(b.deadline);
    });

  return (unfinished[0] ?? goals[0])?.id ?? null;
}

export async function getDashboardData(session: Session): Promise<DashboardData> {
  if (session.isDemo) {
    return { ...demoDashboardData, profile: { ...demoDashboardData.profile, name: session.user.name } };
  }

  const supabase = await createServerSupabase();

  const [{ data: goalRows }, { data: transactionRows }] = await Promise.all([
    supabase
      .from("goals")
      .select("id, title, emoji, target_amount, saved_amount, deadline, created_at")
      .order("created_at", { ascending: true }),
    supabase
      .from("transactions")
      .select("id, goal_id, type, amount, note, created_at")
      .order("created_at", { ascending: false })
      .limit(60),
  ]);

  const goals: Goal[] = ((goalRows ?? []) as GoalRow[]).map((row) => ({
    id: row.id,
    title: row.title,
    emoji: row.emoji ?? "🎯",
    targetAmount: Number(row.target_amount),
    savedAmount: Number(row.saved_amount),
    deadline: row.deadline,
    createdAt: row.created_at,
  }));

  const transactions: Transaction[] = ((transactionRows ?? []) as TransactionRow[]).map(
    (row) => ({
      id: row.id,
      goalId: row.goal_id,
      type: row.type,
      amount: Number(row.amount),
      note: row.note,
      createdAt: row.created_at,
    }),
  );

  const deposits = transactions.filter((tx) => tx.type === "deposit");
  const withinDays = (iso: string, days: number) =>
    Date.now() - new Date(iso).getTime() <= days * 24 * 60 * 60 * 1000;

  return {
    profile: {
      id: session.user.id,
      name: session.user.name,
      email: session.user.email,
      avatarUrl: session.user.avatarUrl,
    },
    goals,
    transactions,
    activeGoalId: pickActiveGoal(goals),
    monthlyDeposit: deposits
      .filter((tx) => withinDays(tx.createdAt, 30))
      .reduce((sum, tx) => sum + tx.amount, 0),
    monthlyAverage: Math.round(
      deposits
        .filter((tx) => withinDays(tx.createdAt, 365))
        .reduce((sum, tx) => sum + tx.amount, 0) / 12,
    ),
    isDemo: false,
  };
}
