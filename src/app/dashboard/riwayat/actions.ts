"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { createServerSupabase } from "@/lib/supabase/server";

export type DeleteTransactionResult = { ok: boolean; error?: string };

export async function deleteTransaction(id: string): Promise<DeleteTransactionResult> {
  const session = await getSession();
  if (!session) {
    return { ok: false, error: "Sesi kamu habis. Silakan masuk lagi." };
  }

  if (!id) return { ok: false, error: "Transaksi tidak ditemukan." };
  if (session.isDemo) return { ok: true };

  const supabase = await createServerSupabase();

  const { data: transaction } = await supabase
    .from("transactions")
    .select("goal_id, type, amount")
    .eq("id", id)
    .maybeSingle();

  if (!transaction) {
    return { ok: false, error: "Transaksi tidak ditemukan." };
  }

  const { error } = await supabase.from("transactions").delete().eq("id", id);
  if (error) {
    return { ok: false, error: "Gagal menghapus transaksi. Coba lagi ya." };
  }

  // saldo target ikut dikoreksi supaya tetap konsisten
  if (transaction.goal_id) {
    const { data: goal } = await supabase
      .from("goals")
      .select("saved_amount")
      .eq("id", transaction.goal_id)
      .maybeSingle();

    if (goal) {
      const amount = Number(transaction.amount);
      const delta = transaction.type === "deposit" ? -amount : amount;
      const nextSaved = Math.max(0, Number(goal.saved_amount) + delta);

      await supabase
        .from("goals")
        .update({ saved_amount: nextSaved })
        .eq("id", transaction.goal_id);
    }
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/riwayat");
  revalidatePath("/dashboard/target");
  return { ok: true };
}
