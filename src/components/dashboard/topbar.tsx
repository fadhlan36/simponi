"use client";

import { signOut } from "@/app/actions";
import { HeaderScene, PiggyMascot } from "@/components/characters";
import { IconBell, IconChevronDown, IconLogout, IconSparkle } from "@/components/icons";
import type { Profile } from "@/lib/types";

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");
}

export function Topbar({ profile, isDemo }: { profile: Profile; isDemo: boolean }) {
  return (
    <header className="relative overflow-hidden rounded-[2rem] border border-grape/10">
      <HeaderScene className="absolute inset-0 h-full w-full" />
      <div className="relative flex flex-wrap items-start gap-x-3 gap-y-3 px-5 pt-5 pb-24 sm:px-7 sm:pt-7">
        <div className="flex min-w-0 flex-1 items-center gap-2 lg:hidden">
          <PiggyMascot className="w-9 shrink-0" />
          <span className="truncate font-display text-lg font-extrabold text-grape-ink">
            Simponi
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2 sm:gap-2.5 lg:order-2 lg:ml-auto">
          {isDemo ? (
            <span className="hidden rounded-pill bg-white/80 px-3 py-1.5 text-[11px] font-extrabold text-grape-ink shadow-soft backdrop-blur sm:inline-flex">
              Mode Demo
            </span>
          ) : null}

          <details className="group relative">
            <summary
              className="grid size-11 cursor-pointer list-none place-items-center rounded-full bg-white/85 text-grape-ink shadow-soft backdrop-blur transition hover:bg-white [&::-webkit-details-marker]:hidden"
              aria-label="Notifikasi"
            >
              <IconBell className="size-5" />
              <span className="absolute top-2.5 right-2.5 size-2 rounded-full bg-rose-ink ring-2 ring-white" />
            </summary>
            <div className="absolute top-13 right-0 z-30 w-64 animate-pop rounded-2xl border border-grape/10 bg-white p-3.5 shadow-float">
              <p className="mb-2 font-display text-sm font-extrabold text-grape-ink">Pengingat</p>
              <p className="rounded-xl bg-lavender/60 px-3 py-2.5 text-xs leading-relaxed font-bold text-ink-soft">
                Target <span className="text-grape-ink">Tabungan Kamera</span> sudah 44,1%.
                Sedikit lagi, semangat! ✨
              </p>
            </div>
          </details>

          <details className="group relative">
            <summary
              className="flex cursor-pointer list-none items-center gap-2 rounded-pill bg-white/85 py-1.5 pr-2.5 pl-1.5 shadow-soft backdrop-blur transition hover:bg-white [&::-webkit-details-marker]:hidden"
              aria-label="Menu akun"
            >
              <span className="grid size-9 place-items-center rounded-full bg-gradient-to-br from-grape to-lilac text-xs font-extrabold text-white">
                {initials(profile.name) || "TB"}
              </span>
              <IconChevronDown className="size-4 text-ink-soft transition group-open:rotate-180" />
            </summary>
            <div className="absolute top-14 right-0 z-30 w-56 animate-pop rounded-2xl border border-grape/10 bg-white p-3 shadow-float">
              <p className="truncate px-2 font-display text-sm font-extrabold text-grape-ink">
                {profile.name}
              </p>
              <p className="mb-2 truncate px-2 text-[11px] font-bold text-ink-muted">
                {profile.email}
              </p>
              <form action={signOut}>
                <button
                  type="submit"
                  className="flex w-full items-center gap-2 rounded-xl px-2 py-2 text-xs font-extrabold text-rose-ink transition hover:bg-blush/60"
                >
                  <IconLogout className="size-4" />
                  Keluar
                </button>
              </form>
            </div>
          </details>
        </div>

        <div className="w-full min-w-0 lg:order-1 lg:w-auto lg:flex-1">
          <h1 className="font-display text-[1.7rem] leading-tight font-extrabold break-words text-grape-ink sm:text-[2.1rem]">
            Halo, {profile.name}!{" "}
            <span aria-hidden="true" className="animate-wiggle inline-block">
              👋
            </span>
          </h1>
          <p className="mt-1.5 flex items-center gap-1.5 text-sm font-bold text-ink-soft">
            Terus konsisten menabung ya!
            <IconSparkle className="size-4 shrink-0 text-peach-deep" />
          </p>
        </div>
      </div>
    </header>
  );
}
