"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PiggyMascot, PoniMascot } from "@/components/characters";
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
    <aside className="sticky top-4 hidden h-[calc(100dvh-2rem)] w-[248px] shrink-0 flex-col rounded-xl border bg-card lg:flex">
      <div className="flex items-center gap-2.5 border-b px-5 py-5">
        <PiggyMascot className="w-9 shrink-0" />
        <div className="min-w-0">
          <p className="font-semibold leading-none">Simponi</p>
          <p className="mt-1 text-xs text-muted-foreground">Teman nabungmu</p>
        </div>
      </div>

      <nav aria-label="Menu utama" className="p-3">
        <ul className="space-y-0.5">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;

            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
                    active
                      ? "bg-accent font-medium text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="size-4 shrink-0" />
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mt-auto p-3">
        <div className="rounded-lg border bg-background p-4 text-center">
          <PoniMascot className="mx-auto w-[104px]" />
          <p className="mt-2 text-sm font-medium">Poni percaya kamu bisa</p>
          <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
            Sedikit demi sedikit, impianmu semakin dekat.
          </p>
        </div>
      </div>

      <div className="border-t p-3">
        <Link
          href="/dashboard/pengaturan"
          aria-current={pathname === "/dashboard/pengaturan" ? "page" : undefined}
          className={`flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm transition-colors ${
            pathname === "/dashboard/pengaturan"
              ? "bg-accent font-medium text-accent-foreground"
              : "text-muted-foreground hover:bg-muted hover:text-foreground"
          }`}
        >
          <IconGear className="size-4 shrink-0" />
          Pengaturan
        </Link>
      </div>
    </aside>
  );
}

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Menu utama"
      className="fixed inset-x-3 bottom-3 z-40 rounded-xl border bg-card px-2 py-2 shadow-sm lg:hidden"
    >
      <ul className="flex items-center justify-around">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;

          return (
            <li key={href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-w-[64px] flex-col items-center gap-1 rounded-lg px-2 py-1.5 text-[11px] transition-colors ${
                  active
                    ? "bg-accent font-medium text-accent-foreground"
                    : "text-muted-foreground"
                }`}
              >
                <Icon className="size-4" />
                {label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
