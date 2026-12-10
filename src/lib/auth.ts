import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { cache } from "react";
import { demoDashboardData } from "@/lib/demo-data";
import { isSupabaseConfigured } from "@/lib/env";
import { createServerSupabase } from "@/lib/supabase/server";

export const DEMO_COOKIE = "simponi_demo";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
};

export type Session = {
  user: SessionUser;
  isDemo: boolean;
};

/**
 * Di-cache per request: layout dan page sama-sama membutuhkan sesi,
 * tanpa cache keduanya menembak Supabase Auth dua kali.
 */
export const getSession = cache(async (): Promise<Session | null> => {
  if (!isSupabaseConfigured) {
    const store = await cookies();
    if (store.get(DEMO_COOKIE)?.value !== "1") return null;

    const profile = demoDashboardData.profile;
    return {
      user: {
        id: profile.id,
        name: profile.name,
        email: profile.email,
        avatarUrl: profile.avatarUrl,
      },
      isDemo: true,
    };
  }

  const supabase = await createServerSupabase();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  const { data: profile } = await supabase
    .from("profiles")
    .select("full_name, avatar_url")
    .eq("id", user.id)
    .maybeSingle();

  const rawName =
    profile?.full_name || user.email?.split("@")[0] || "Sahabat Simponi";

  return {
    user: {
      id: user.id,
      name: rawName.charAt(0).toUpperCase() + rawName.slice(1),
      email: user.email ?? "",
      avatarUrl: profile?.avatar_url ?? null,
    },
    isDemo: false,
  };
});

export async function requireSession(): Promise<Session> {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}
