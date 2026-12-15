"use client";

import { signOut } from "@/app/actions";
import { PiggyMascot } from "@/components/characters";
import { IconBell, IconChevronDown, IconLogout } from "@/components/icons";
import type { Profile } from "@/lib/types";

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

export function Topbar({ profile, isDemo }: { profile: Profile; isDemo: boolean }) {
  return (
    <header className="flex items-start justify-between gap-3 rounded-xl border bg-card p-4 sm:p-5">
      <div className="min-w-0">
        <div className="mb-2 flex items-center gap-2 lg:hidden">
          <PiggyMascot className="w-8 shrink-0" />
          <span className="font-semibold">Simponi</span>
        </div>
        <h1 className="text-xl font-semibold tracking-tight break-words sm:text-2xl">
          Halo, {profile.name}
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">Terus konsisten menabung ya.</p>
      </div>

      <div className="relative flex shrink-0 items-center gap-2">
        {isDemo ? (
          <span className="hidden rounded-md border px-2 py-1 text-xs text-muted-foreground sm:inline-flex">
            Mode demo
          </span>
        ) : null}

        <details className="group">
          <summary
            className="relative grid size-9 cursor-pointer list-none place-items-center rounded-lg border text-muted-foreground transition-colors hover:bg-muted hover:text-foreground [&::-webkit-details-marker]:hidden"
            aria-label="Notifikasi"
          >
            <IconBell className="size-4" />
            <span className="absolute top-2 right-2 size-1.5 rounded-full bg-primary" />
          </summary>
          <div className="absolute top-11 right-0 z-30 w-64 max-w-[calc(100vw-2rem)] animate-pop rounded-lg border bg-popover p-3 shadow-md">
            <p className="text-sm font-medium">Pengingat</p>
            <p className="mt-2 rounded-md bg-muted px-3 py-2 text-xs leading-relaxed text-muted-foreground">
              Catat setoran terakhirmu supaya progres target tetap akurat.
            </p>
          </div>
        </details>

        <details className="group">
          <summary
            className="flex cursor-pointer list-none items-center gap-2 rounded-lg border py-1 pr-2 pl-1 transition-colors hover:bg-muted [&::-webkit-details-marker]:hidden"
            aria-label="Menu akun"
          >
            <span className="grid size-7 place-items-center rounded-md bg-primary text-xs font-medium text-primary-foreground">
              {initials(profile.name)}
            </span>
            <IconChevronDown className="size-4 text-muted-foreground transition-transform group-open:rotate-180" />
          </summary>

          <div className="absolute top-11 right-0 z-30 w-56 max-w-[calc(100vw-2rem)] animate-pop rounded-lg border bg-popover p-2 shadow-md">
            <p className="truncate px-2 py-1 text-sm font-medium">{profile.name}</p>
            <p className="mb-2 truncate px-2 text-xs text-muted-foreground">{profile.email}</p>
            <form action={signOut}>
              <button
                type="submit"
                className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
              >
                <IconLogout className="size-4" />
                Keluar
              </button>
            </form>
          </div>
        </details>
      </div>
    </header>
  );
}
