import type { Session } from "@/lib/auth";
import { demoDashboardData } from "@/lib/demo-data";
import { createServerSupabase } from "@/lib/supabase/server";

export type ProfilePageData = {
  profile: {
    id: string;
    name: string;
    email: string;
    avatarUrl: string | null;
    memberSince: string;
  };
  stats: {
    goals: number;
    saved: number;
    transactions: number;
  };
};

export async function getProfilePageData(session: Session): Promise<ProfilePageData> {
  if (session.isDemo) {
    const { profile, goals, transactions } = demoDashboardData;

    return {
      profile: {
        id: profile.id,
        name: profile.name,
        email: profile.email,
        avatarUrl: profile.avatarUrl,
        memberSince: new Date(Date.now() - 120 * 24 * 60 * 60 * 1000).toISOString(),
      },
      stats: {
        goals: goals.length,
        saved: goals.reduce((sum, goal) => sum + goal.savedAmount, 0),
        transactions: transactions.length,
      },
    };
  }

  const supabase = await createServerSupabase();

  const [{ data: profileRow }, { data: goalRows }, { count }] = await Promise.all([
    supabase
      .from("profiles")
      .select("full_name, avatar_url, created_at")
      .eq("id", session.user.id)
      .maybeSingle(),
    supabase.from("goals").select("saved_amount"),
    supabase
      .from("transactions")
      .select("id", { count: "exact", head: true }),
  ]);

  const goals = goalRows ?? [];

  return {
    profile: {
      id: session.user.id,
      name: profileRow?.full_name || session.user.name,
      email: session.user.email,
      avatarUrl: profileRow?.avatar_url ?? null,
      memberSince: profileRow?.created_at ?? new Date().toISOString(),
    },
    stats: {
      goals: goals.length,
      saved: goals.reduce((sum, row) => sum + Number(row.saved_amount), 0),
      transactions: count ?? 0,
    },
  };
}
