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

function nameFromEmail(email: string) {
  const raw = email.split("@")[0] || "Sahabat Simponi";
  return raw.charAt(0).toUpperCase() + raw.slice(1);
}

type Claims = { sub?: string; email?: string };

/**
 * Di-cache per request supaya layout dan page tidak menembak auth dua kali.
 *
 * Verifikasi memakai getClaims(): kalau project memakai asymmetric JWT key,
 * tanda tangan diverifikasi lokal (≈1ms) tanpa round trip ke Supabase.
 * Fallback ke getUser() hanya saat token kedaluwarsa atau key masih symmetric.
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

  const { data: claimsData } = await supabase.auth.getClaims();
  const claims = claimsData?.claims as Claims | undefined;

  if (claims?.sub) {
    const email = claims.email ?? "";
    return {
      user: {
        id: claims.sub,
        email,
        name: nameFromEmail(email),
        avatarUrl: null,
      },
      isDemo: false,
    };
  }

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return null;

  return {
    user: {
      id: user.id,
      email: user.email ?? "",
      name: nameFromEmail(user.email ?? ""),
      avatarUrl: null,
    },
    isDemo: false,
  };
});

export async function requireSession(): Promise<Session> {
  const session = await getSession();
  if (!session) redirect("/login");
  return session;
}
