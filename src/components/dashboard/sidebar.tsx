"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChibiGirl, PiggyMascot } from "@/components/characters";
import {
  IconGear,
  IconHistory,
  IconHome,
  IconTarget,
  IconUser,
} from "@/components/icons";

const navItems = [
  { href: "/dashboard", label: "Beranda", icon: IconHome },
  { href: "/dashboard/target", label: "Target Saya", icon: IconTarget },
  { href: "/dashboard/riwayat", label: "Riwayat", icon: IconHistory },
  { href: "/dashboard/profil", label: "Profil", icon: IconUser },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-4 hidden h-[calc(100dvh-2rem)] w-[264px] shrink-0 flex-col overflow-hidden rounded-[2rem] border border-grape/10 bg-white/85 shadow-soft backdrop-blur lg:flex">
      <div className="flex flex-col items-center gap-1 px-6 pt-7 pb-5">
        <PiggyMascot className="w-20 animate-float" />
        <p className="font-display text-[30px] leading-none font-extrabold text-grape-ink">
          Simponi
        </p>
        <p className="mt-1 text-[10px] font-extrabold tracking-[0.2em] text-ink-muted uppercase">
          teman nabungmu
        </p>
      </div>

      <nav aria-label="Menu utama" className="px-4">
        <ul className="space-y-1.5">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`group relative flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
                    active
                      ? "bg-lavender text-grape-ink"
                      : "text-ink-soft hover:bg-lavender/50 hover:text-grape-ink"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute top-1/2 left-0 h-6 w-1 -translate-y-1/2 rounded-r-full bg-grape transition-opacity ${
                      active ? "opacity-100" : "opacity-0"
                    }`}
                  />
                  <Icon className={`size-5 ${active ? "text-grape" : "text-ink-muted"}`} />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto px-4 pb-2">
        <div className="relative overflow-hidden rounded-[1.5rem] bg-gradient-to-b from-lavender via-cream-deep to-blush/70 px-4 pt-4 text-center">
          <p className="mb-1 flex items-center justify-center gap-1.5 font-display text-sm font-extrabold text-grape-ink">
            <span aria-hidden="true">🌟</span> Pesan Poni
          </p>
          <ChibiGirl className="mx-auto -mb-2 w-[142px] drop-shadow-[0_12px_20px_rgba(109,63,224,0.18)]" />
          <p className="font-display text-base leading-tight font-extrabold text-grape-ink">
            Poni percaya kamu bisa!
          </p>
          <p className="mt-1 pb-4 text-[11.5px] leading-relaxed font-bold text-ink-soft">
            Sedikit demi sedikit,
            <br />
            impianmu semakin dekat.
          </p>
        </div>
      </div>

      <div className="px-4 pt-1 pb-4">
        <Link
          href="/dashboard/pengaturan"
          className={`flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
            pathname === "/dashboard/pengaturan"
              ? "bg-lavender text-grape-ink"
              : "text-ink-soft hover:bg-lavender/50 hover:text-grape-ink"
          }`}
        >
          <IconGear className="size-5 text-ink-muted" />
          Pengaturan
        </Link>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-14 left-0 h-24 w-full rounded-t-[50%] bg-lavender/60"
      />
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Menu utama"
      className="fixed inset-x-3 bottom-3 z-40 rounded-[1.5rem] border border-grape/10 bg-white/95 px-2 py-2 shadow-float backdrop-blur lg:hidden"
    >
      <ul className="flex items-center justify-around">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-w-[64px] flex-col items-center gap-1 rounded-2xl px-2 py-1.5 text-[10.5px] font-extrabold transition ${
                  active ? "bg-lavender text-grape-ink" : "text-ink-muted"
                }`}
              >
                <Icon className={`size-5 ${active ? "text-grape" : ""}`} />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
