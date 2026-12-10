"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { createServerSupabase } from "@/lib/supabase/server";
import type { TransactionType } from "@/lib/types";

export type CreateTransactionInput = {
  goalId: string | null;
  type: TransactionType;
  amount: number;
  note: string;
};

export type ActionResult = { ok: boolean; error?: string };

export async function createTransaction(
  input: CreateTransactionInput,
): Promise<ActionResult> {
  const session = await getSession();
  if (!session) {
    return { ok: false, error: "Sesi kamu habis. Silakan masuk lagi." };
  }

  if (!Number.isFinite(input.amount) || input.amount <= 0) {
    return { ok: false, error: "Nominal tidak valid." };
  }

  if (session.isDemo) {
    return { ok: true };
  }

  const supabase = await createServerSupabase();
  const { error } = await supabase.rpc("record_transaction", {
    p_goal_id: input.goalId,
    p_type: input.type,
    p_amount: input.amount,
    p_note: input.note.length > 0 ? input.note : null,
  });

  if (error) {
    return { ok: false, error: "Gagal menyimpan transaksi. Coba lagi ya." };
  }

  revalidatePath("/dashboard");
  return { ok: true };
}
