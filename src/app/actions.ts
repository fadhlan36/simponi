"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_COOKIE } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/env";
import { createServerSupabase } from "@/lib/supabase/server";

export async function signOut() {
  const store = await cookies();

  if (!isSupabaseConfigured) {
    store.delete(DEMO_COOKIE);
    redirect("/login");
  }

  const supabase = await createServerSupabase();
  await supabase.auth.signOut();
  store.delete(DEMO_COOKIE);

  redirect("/login");
}
