"use server";

import { revalidatePath } from "next/cache";
import { getSession } from "@/lib/auth";
import { createServerSupabase } from "@/lib/supabase/server";

export type UpdateProfileResult = { ok: boolean; error?: string; name?: string };

export async function updateDisplayName(name: string): Promise<UpdateProfileResult> {
  const session = await getSession();
  if (!session) {
    return { ok: false, error: "Sesi kamu habis. Silakan masuk lagi." };
  }

  const trimmed = name.trim();

  if (!trimmed) return { ok: false, error: "Nama tidak boleh kosong." };
  if (trimmed.length > 60) return { ok: false, error: "Nama maksimal 60 karakter." };

  if (session.isDemo) return { ok: true, name: trimmed };

  const supabase = await createServerSupabase();
  const { error } = await supabase
    .from("profiles")
    .update({ full_name: trimmed })
    .eq("id", session.user.id);

  if (error) {
    return { ok: false, error: "Gagal menyimpan nama. Coba lagi ya." };
  }

  revalidatePath("/dashboard");
  revalidatePath("/dashboard/profil");
  return { ok: true, name: trimmed };
}
