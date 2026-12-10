"use client";

import { useActionState, useState } from "react";
import { authenticate, type AuthState } from "@/app/login/actions";
import {
  IconArrowRight,
  IconCheck,
  IconEye,
  IconEyeOff,
  IconLock,
  IconMail,
  IconSparkle,
} from "@/components/icons";

const initialState: AuthState = {};

type Mode = "signin" | "signup";

type Props = {
  demoMode: boolean;
  demoEmail: string;
  demoPassword: string;
};

export function LoginForm({ demoMode, demoEmail, demoPassword }: Props) {
  const [mode, setMode] = useState<Mode>("signin");

  return (
    <div>
      <div
        role="tablist"
        aria-label="Pilih mode"
        className="mb-6 flex rounded-pill bg-lavender/70 p-1.5"
      >
        {(
          [
            { id: "signin", label: "Masuk" },
            { id: "signup", label: "Daftar" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={mode === tab.id}
            onClick={() => setMode(tab.id)}
            className={`flex-1 rounded-pill py-2.5 text-sm font-extrabold transition ${
              mode === tab.id
                ? "bg-white text-grape-ink shadow-[0_6px_16px_-10px_rgba(76,47,151,0.5)]"
                : "text-ink-soft hover:text-grape-ink"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <AuthForm
        key={mode}
        mode={mode}
        demoMode={demoMode}
        demoEmail={demoEmail}
        demoPassword={demoPassword}
      />

      <p className="mt-6 flex items-center justify-center gap-1.5 text-center text-xs font-semibold text-ink-muted">
        <IconSparkle className="size-4 text-grape/70" />
        {mode === "signin"
          ? "Belum punya akun? Pilih tab Daftar."
          : "Sudah punya akun? Pilih tab Masuk."}
      </p>
    </div>
  );
}

function AuthForm({ mode, demoMode, demoEmail, demoPassword }: Props & { mode: Mode }) {
  const [state, formAction, isPending] = useActionState(authenticate, initialState);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <form action={formAction} className="space-y-4" noValidate>
      <input type="hidden" name="intent" value={mode} />

      <div className="space-y-1.5">
        <label htmlFor="email" className="block text-xs font-extrabold tracking-wide text-ink-soft uppercase">
          Email
        </label>
        <div className="group relative">
          <IconMail className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-grape/60" />
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={demoMode ? demoEmail : ""}
            placeholder="kamu@email.com"
            aria-describedby={state.error ? "auth-error" : undefined}
            className="w-full rounded-2xl border-2 border-transparent bg-cream-deep/70 py-3.5 pr-4 pl-12 text-sm font-semibold text-ink placeholder:font-medium placeholder:text-ink-muted/70 focus:border-grape/40 focus:bg-white focus:outline-none"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="password" className="block text-xs font-extrabold tracking-wide text-ink-soft uppercase">
          Password
        </label>
        <div className="relative">
          <IconLock className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-grape/60" />
          <input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            required
            minLength={6}
            defaultValue={demoMode ? demoPassword : ""}
            placeholder="Minimal 6 karakter"
            aria-describedby={state.error ? "auth-error" : undefined}
            className="w-full rounded-2xl border-2 border-transparent bg-cream-deep/70 py-3.5 pr-12 pl-12 text-sm font-semibold text-ink placeholder:font-medium placeholder:text-ink-muted/70 focus:border-grape/40 focus:bg-white focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
            aria-pressed={showPassword}
            className="absolute top-1/2 right-2 grid size-9 -translate-y-1/2 place-items-center rounded-xl text-ink-muted transition hover:bg-lavender hover:text-grape-ink"
          >
            {showPassword ? <IconEyeOff className="size-5" /> : <IconEye className="size-5" />}
          </button>
        </div>
      </div>

      <div aria-live="polite" className="min-h-0">
        {state.error ? (
          <p
            id="auth-error"
            role="alert"
            className="animate-pop rounded-2xl bg-blush/70 px-4 py-3 text-sm font-bold text-rose-ink"
          >
            {state.error}
          </p>
        ) : null}
        {state.notice ? (
          <p
            role="status"
            className="animate-pop flex items-start gap-2 rounded-2xl bg-mint/70 px-4 py-3 text-sm font-bold text-mint-ink"
          >
            <IconCheck className="mt-0.5 size-4 shrink-0" />
            {state.notice}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="group flex w-full items-center justify-center gap-2 rounded-pill bg-gradient-to-r from-grape to-lilac py-3.5 text-sm font-extrabold text-white shadow-[0_16px_30px_-16px_rgba(109,63,224,0.9)] transition hover:brightness-[1.04] active:scale-[0.99] disabled:cursor-progress disabled:opacity-80"
      >
        {isPending ? (
          <>
            <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
            Memproses…
          </>
        ) : (
          <>
            {mode === "signin" ? "Masuk ke Simponi" : "Buat Akun Baru"}
            <IconArrowRight className="size-4 transition group-hover:translate-x-0.5" />
          </>
        )}
      </button>

      {demoMode ? (
        <p className="rounded-2xl border border-dashed border-grape/30 bg-lavender/40 px-4 py-2.5 text-center text-xs font-bold text-grape-ink">
          Mode demo aktif — kredensial sudah terisi, tinggal klik masuk.
        </p>
      ) : null}
    </form>
  );
}
