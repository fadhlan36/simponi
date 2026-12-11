"use client";

import { useEffect, useState, useTransition } from "react";
import { signOut } from "@/app/actions";
import { updateDisplayName } from "@/app/dashboard/profil/actions";
import {
  IconCheck,
  IconHistory,
  IconLogout,
  IconMail,
  IconTarget,
  IconWallet,
} from "@/components/icons";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatDate, formatRupiah } from "@/lib/format";
import type { ProfilePageData } from "@/lib/profile-data";

function initials(name: string) {
  return (
    name
      .split(" ")
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join("") || "SP"
  );
}

type Props = {
  data: ProfilePageData;
  isDemo: boolean;
};

export function ProfileView({ data, isDemo }: Props) {
  const [name, setName] = useState(data.profile.name);
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      setError("Nama tidak boleh kosong.");
      return;
    }

    setError(null);
    startTransition(async () => {
      const result = await updateDisplayName(name);

      if (!result.ok) {
        setError(result.error ?? "Gagal menyimpan. Coba lagi ya.");
        return;
      }

      setName(result.name ?? name);
      setToast("Nama berhasil diperbarui.");
    });
  }

  const stats = [
    { label: "Target", value: String(data.stats.goals), icon: IconTarget },
    { label: "Terkumpul", value: formatRupiah(data.stats.saved), icon: IconWallet },
    { label: "Transaksi", value: String(data.stats.transactions), icon: IconHistory },
  ];

  return (
    <div className="space-y-3 sm:space-y-4">
      <header className="rounded-xl border bg-card p-5">
        <div className="flex flex-col items-center gap-4 text-center sm:flex-row sm:items-start sm:text-left">
          <span
            aria-hidden="true"
            className="grid size-16 shrink-0 place-items-center rounded-lg bg-primary text-xl font-medium text-primary-foreground"
          >
            {initials(name)}
          </span>

          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">Profil</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight break-words">{name}</h1>
            <p className="mt-1 flex items-center justify-center gap-1.5 text-sm break-all text-muted-foreground sm:justify-start">
              <IconMail className="size-4 shrink-0" />
              {data.profile.email}
            </p>
            <p className="mt-2 inline-flex rounded-md border px-2 py-1 text-xs text-muted-foreground">
              Bergabung sejak {formatDate(data.profile.memberSince)}
            </p>
          </div>
        </div>
      </header>

      <ul className="grid gap-3 sm:grid-cols-3">
        {stats.map(({ label, value, icon: Icon }) => (
          <li key={label} className="flex min-w-0 items-center gap-3 rounded-xl border bg-card p-4">
            <span className="grid size-9 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
              <Icon className="size-4" />
            </span>
            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className="tabular truncate text-lg font-semibold tracking-tight">{value}</p>
            </div>
          </li>
        ))}
      </ul>

      <section className="rounded-xl border bg-card p-4 sm:p-5">
        <h2 className="text-sm font-medium">Data akun</h2>
        <p className="mt-0.5 text-xs text-muted-foreground">
          Nama ini muncul di sapaan dashboard dan pesan Poni.
        </p>

        <form onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
          <div>
            <Label htmlFor="profile-name" className="mb-1.5 text-xs text-muted-foreground">
              Nama tampilan
            </Label>
            <Input
              id="profile-name"
              name="name"
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                setError(null);
              }}
              maxLength={60}
              autoComplete="name"
              className="h-10"
            />
          </div>

          <div>
            <Label htmlFor="profile-email" className="mb-1.5 text-xs text-muted-foreground">
              Email
            </Label>
            <Input id="profile-email" value={data.profile.email} readOnly disabled className="h-10" />
            <p className="mt-1 text-xs text-muted-foreground">
              Email dipakai untuk masuk dan tidak bisa diubah di sini.
            </p>
          </div>

          {error ? (
            <p role="alert" className="rounded-md border bg-muted px-3 py-2 text-xs font-medium">
              {error}
            </p>
          ) : null}

          <Button
            type="submit"
            disabled={isPending || name.trim() === data.profile.name}
          >
            {isPending ? (
              <span className="size-3.5 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
            ) : (
              <IconCheck className="size-4" />
            )}
            Simpan nama
          </Button>

          {isDemo ? (
            <p className="rounded-md border border-dashed px-3 py-2 text-xs text-muted-foreground">
              Mode demo — perubahan hanya berlaku di halaman ini.
            </p>
          ) : null}
        </form>
      </section>

      <section className="flex flex-col gap-3 rounded-xl border bg-card p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="min-w-0">
          <p className="text-sm font-medium">Keluar dari akun</p>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Kamu perlu masuk lagi untuk mengakses tabunganmu.
          </p>
        </div>

        <form action={signOut} className="sm:shrink-0">
          <Button type="submit" variant="outline" className="w-full sm:w-auto">
            <IconLogout className="size-4" />
            Keluar
          </Button>
        </form>
      </section>

      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4 lg:bottom-6"
      >
        {toast ? (
          <p className="animate-pop flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-xs font-medium text-background shadow-lg">
            <IconCheck className="size-3.5" />
            {toast}
          </p>
        ) : null}
      </div>
    </div>
  );
}
