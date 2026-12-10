"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { GOAL_SELECT, mapGoalRow, type GoalRow } from "@/lib/goals-data";
import { createServerSupabase } from "@/lib/supabase/server";
import type { Goal } from "@/lib/types";

export type GoalInput = {
  id?: string;
  title: string;
  emoji: string;
  targetAmount: number;
  savedAmount: number;
  deadline: string | null;
};

export type GoalResult = { ok: boolean; error?: string; goal?: Goal };

function validate(input: GoalInput) {
  const title = input.title.trim();

  if (!title) return { error: "Nama target wajib diisi." };
  if (title.length > 60) return { error: "Nama target maksimal 60 karakter." };
  if (!Number.isFinite(input.targetAmount) || input.targetAmount <= 0) {
    return { error: "Target tabungan harus lebih dari 0." };
  }
  if (!Number.isFinite(input.savedAmount) || input.savedAmount < 0) {
    return { error: "Dana terkumpul tidak boleh negatif." };
  }
  if (input.deadline && Number.isNaN(Date.parse(input.deadline))) {
    return { error: "Tanggal target tidak valid." };
  }

  return { title };
}

export async function saveGoal(input: GoalInput): Promise<GoalResult> {
  const session = await getSession();
  if (!session) {
    return { ok: false, error: "Sesi kamu habis. Silakan masuk lagi." };
  }

  const checked = validate(input);
  if (checked.error) return { ok: false, error: checked.error };

  const title = checked.title as string;
  const emoji = input.emoji.trim() || "🎯";
  const targetAmount = Math.round(input.targetAmount);
  const savedAmount = Math.round(input.savedAmount);
  const deadline = input.deadline || null;

  if (session.isDemo) {
    return {
      ok: true,
      goal: {
        id: input.id ?? `demo-${Date.now()}`,
        title,
        emoji,
        targetAmount,
        savedAmount,
        deadline,
        createdAt: new Date().toISOString(),
      },
    };
  }

  const supabase = await createServerSupabase();
  const payload = {
    title,
    emoji,
    target_amount: targetAmount,
    saved_amount: savedAmount,
    deadline,
  };

  if (input.id) {
    const { data, error } = await supabase
      .from("goals")
      .update(payload)
      .eq("id", input.id)
      .select(GOAL_SELECT)
      .maybeSingle();

    if (error || !data) {
      return { ok: false, error: "Gagal menyimpan perubahan. Coba lagi ya." };
    }

    revalidatePath("/dashboard");
    revalidatePath("/dashboard/target");
    return { ok: true, goal: mapGoalRow(data as GoalRow) };
  }

  const { data, error } = await supabase
    .from("goals")
    .insert({ ...payload, user_id: session.user.id })
    .select(GOAL_SELECT)
    .maybeSingle();

  if (error || !data) {
    return { ok: false, error: "Gagal membuat target. Coba lagi ya." };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/target");
  return { ok: true, goal: mapGoalRow(data as GoalRow) };
}

export async function deleteGoal(id: string): Promise<GoalResult> {
  const session = await getSession();
  if (!session) {
    return { ok: false, error: "Sesi kamu habis. Silakan masuk lagi." };
  }

  if (!id) return { ok: false, error: "Target tidak ditemukan." };

  if (session.isDemo) return { ok: true };

  const supabase = await createServerSupabase();
  const { error } = await supabase.from("goals").delete().eq("id", id);

  if (error) {
    return { ok: false, error: "Gagal menghapus target. Coba lagi ya." };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/target");
  return { ok: true };
}
