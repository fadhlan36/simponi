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
} from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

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
      <div role="tablist" aria-label="Pilih mode" className="mb-6 grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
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
            className={`rounded-md py-2 text-sm transition-colors ${
              mode === tab.id
                ? "bg-card font-medium shadow-sm"
                : "text-muted-foreground hover:text-foreground"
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
        <Label htmlFor="email" className="text-xs text-muted-foreground">
          Email
        </Label>
        <div className="relative">
          <IconMail className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            defaultValue={demoMode ? demoEmail : ""}
            placeholder="kamu@email.com"
            aria-describedby={state.error ? "auth-error" : undefined}
            className="h-10 pl-9"
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="password" className="text-xs text-muted-foreground">
          Password
        </Label>
        <div className="relative">
          <IconLock className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            autoComplete={mode === "signup" ? "new-password" : "current-password"}
            required
            minLength={6}
            defaultValue={demoMode ? demoPassword : ""}
            placeholder="Minimal 6 karakter"
            aria-describedby={state.error ? "auth-error" : undefined}
            className="h-10 pr-10 pl-9"
          />
          <button
            type="button"
            onClick={() => setShowPassword((value) => !value)}
            aria-label={showPassword ? "Sembunyikan password" : "Tampilkan password"}
            aria-pressed={showPassword}
            className="absolute top-1/2 right-1.5 grid size-7 -translate-y-1/2 place-items-center rounded text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {showPassword ? <IconEyeOff className="size-4" /> : <IconEye className="size-4" />}
          </button>
        </div>
      </div>

      <div aria-live="polite">
        {state.error ? (
          <p
            id="auth-error"
            role="alert"
            className="rounded-md border bg-muted px-3 py-2 text-xs font-medium"
          >
            {state.error}
          </p>
        ) : null}
        {state.notice ? (
          <p
            role="status"
            className="flex items-start gap-2 rounded-md border bg-accent px-3 py-2 text-xs font-medium text-accent-foreground"
          >
            <IconCheck className="mt-0.5 size-3.5 shrink-0" />
            {state.notice}
          </p>
        ) : null}
      </div>

      <Button type="submit" disabled={isPending} className="h-10 w-full">
        {isPending ? (
          <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
        ) : (
          <>
            {mode === "signin" ? "Masuk" : "Buat akun"}
            <IconArrowRight className="size-4" />
          </>
        )}
      </Button>

      {demoMode ? (
        <p className="rounded-md border border-dashed px-3 py-2 text-center text-xs text-muted-foreground">
          Mode demo aktif — kredensial sudah terisi, tinggal klik masuk.
        </p>
      ) : null}

      <p className="text-center text-xs text-muted-foreground">
        {mode === "signin"
          ? "Belum punya akun? Pilih tab Daftar."
          : "Sudah punya akun? Pilih tab Masuk."}
      </p>
    </form>
  );
}
