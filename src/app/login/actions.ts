"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { DEMO_COOKIE } from "@/lib/auth";
import { isSupabaseConfigured } from "@/lib/env";
import { createServerSupabase } from "@/lib/supabase/server";

export type AuthState = {
  error?: string;
  notice?: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function authenticate(
  _prev: AuthState,
  formData: FormData,
): Promise<AuthState> {
  const intent = formData.get("intent") === "signup" ? "signup" : "signin";
  const email = String(formData.get("email") ?? "")
    .trim()
    .toLowerCase();
  const password = String(formData.get("password") ?? "");

  if (!emailPattern.test(email)) {
    return { error: "Format email belum benar. Coba cek lagi ya." };
  }

  if (password.length < 6) {
    return { error: "Password minimal 6 karakter." };
  }

  if (!isSupabaseConfigured) {
    const store = await cookies();
    store.set(DEMO_COOKIE, "1", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
      secure: process.env.NODE_ENV === "production",
    });
    redirect("/dashboard");
  }

  const supabase = await createServerSupabase();

  if (intent === "signup") {
    const headerList = await headers();
    const origin =
      headerList.get("origin") ??
      `https://${headerList.get("host") ?? "localhost:3000"}`;

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: { emailRedirectTo: `${origin}/auth/callback` },
    });

    if (error) {
      return { error: translateAuthError(error.message, "signup") };
    }

    if (!data.session) {
      return {
        notice:
          "Akun dibuat! Cek emailmu untuk konfirmasi, lalu masuk kembali.",
      };
    }

    redirect("/dashboard");
  }

  const { error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    return { error: translateAuthError(error.message, "signin") };
  }

  redirect("/dashboard");
}

function translateAuthError(message: string, intent: "signin" | "signup") {
  const lower = message.toLowerCase();

  if (lower.includes("invalid login credentials")) {
    return "Email atau password salah. Coba lagi ya.";
  }

  if (lower.includes("already registered") || lower.includes("already exists")) {
    return "Email ini sudah terdaftar. Coba tab Masuk.";
  }

  if (lower.includes("email not confirmed")) {
    return "Email belum dikonfirmasi. Buka inbox kamu, klik link konfirmasinya, lalu masuk lagi.";
  }

  // Batas kirim email konfirmasi (SMTP bawaan Supabase: 2–3 email per jam)
  if (
    lower.includes("email rate limit") ||
    lower.includes("over_email_send_rate_limit") ||
    lower.includes("you can only request this after")
  ) {
    return intent === "signup"
      ? "Batas kirim email konfirmasi Supabase sudah tercapai (maks 2–3 per jam). Matikan “Confirm email” di Authentication → Providers → Email, lalu coba lagi setelah ±1 jam."
      : "Terlalu banyak percobaan masuk. Tunggu sekitar satu jam, lalu coba lagi.";
  }

  if (lower.includes("rate limit") || lower.includes("too many")) {
    return "Terlalu banyak percobaan. Tunggu sekitar satu jam, lalu coba lagi.";
  }

  if (
    lower.includes("unable to validate email") ||
    lower.includes("invalid email") ||
    lower.includes("email address is invalid") ||
    lower.includes("is invalid")
  ) {
    return "Format email ditolak Supabase. Pakai email yang benar, contoh: nama@gmail.com.";
  }

  if (
    lower.includes("password should be at least") ||
    lower.includes("weak password") ||
    lower.includes("password is too short")
  ) {
    return "Password terlalu lemah. Pakai minimal 6 karakter.";
  }

  if (lower.includes("signups not allowed") || lower.includes("signup is disabled")) {
    return "Pendaftaran sedang ditutup di project Supabase ini. Aktifkan di Authentication → Providers → Email.";
  }

  return message;
}
