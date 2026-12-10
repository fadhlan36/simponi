"use client";

import {
  IconCalendar,
  IconChevronRight,
  IconTarget,
  IconWallet,
} from "@/components/icons";
import { formatRupiah } from "@/lib/format";

type Props = {
  totalSaved: number;
  monthlyDeposit: number;
  goalCount: number;
  activeGoalTitle: string;
  monthlyAverage: number;
};

export function StatCards({
  totalSaved,
  monthlyDeposit,
  goalCount,
  activeGoalTitle,
  monthlyAverage,
}: Props) {
  return (
    <ul className="grid gap-4 px-1 sm:grid-cols-2 xl:grid-cols-3">
      <li className="relative min-w-0 overflow-hidden rounded-[1.6rem] border border-white/70 bg-gradient-to-br from-lavender via-lavender/70 to-cream-deep p-5 shadow-soft">
        <div className="flex items-start gap-3.5">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/85 text-grape shadow-[inset_0_1px_0_#fff]">
            <IconWallet className="size-6" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold text-ink-soft">Total Tabungan</p>
            <p className="tabular font-display text-[1.5rem] leading-tight font-extrabold text-grape-ink sm:text-[1.65rem]">
              {formatRupiah(totalSaved)}
            </p>
            <p className="mt-0.5 text-[11px] font-bold text-mint-ink">
              <span aria-hidden="true">↑</span> +{formatRupiah(monthlyDeposit)}
              <span className="text-ink-muted"> dari 30 hari terakhir</span>
            </p>
          </div>
        </div>
        <span aria-hidden="true" className="absolute -right-8 -bottom-10 size-24 rounded-full bg-white/50" />
        <IconChevronRight className="absolute top-5 right-4 size-4 text-ink-muted/70" />
      </li>

      <li className="relative min-w-0 overflow-hidden rounded-[1.6rem] border border-white/70 bg-gradient-to-br from-lemon via-peach/70 to-peach p-5 shadow-soft">
        <div className="flex items-start gap-3.5">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/85 text-peach-ink shadow-[inset_0_1px_0_#fff]">
            <IconTarget className="size-6" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold text-ink-soft">Target Aktif</p>
            <p className="tabular font-display text-[1.5rem] leading-tight font-extrabold text-peach-ink sm:text-[1.65rem]">
              {goalCount} Target
            </p>
            <p className="mt-0.5 truncate text-[11px] font-bold text-ink-muted">
              {activeGoalTitle}
            </p>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="absolute right-9 bottom-3 text-[26px] opacity-70"
        >
          🎯
        </span>
        <IconChevronRight className="absolute top-5 right-4 size-4 text-peach-ink/50" />
      </li>

      <li className="relative min-w-0 overflow-hidden rounded-[1.6rem] border border-white/70 bg-gradient-to-br from-mint via-mint/60 to-sky/70 p-5 shadow-soft sm:col-span-2 xl:col-span-1">
        <div className="flex items-start gap-3.5">
          <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/85 text-mint-ink shadow-[inset_0_1px_0_#fff]">
            <IconCalendar className="size-6" />
          </span>
          <div className="min-w-0">
            <p className="text-xs font-bold text-ink-soft">Rata-rata Menabung</p>
            <p className="tabular font-display text-[1.5rem] leading-tight font-extrabold text-mint-ink sm:text-[1.65rem]">
              {formatRupiah(monthlyAverage)}
              <span className="text-sm font-extrabold text-ink-soft"> / bulan</span>
            </p>
            <p className="mt-0.5 text-[11px] font-bold text-ink-muted">
              dalam 12 bulan terakhir
            </p>
          </div>
        </div>

        <div aria-hidden="true" className="absolute right-4 bottom-0 flex items-end gap-1 opacity-60">
          {[10, 16, 12, 22, 18, 26, 20].map((height, index) => (
            <span
              key={index}
              style={{ height }}
              className="w-2 rounded-t-full bg-mint-deep/70"
            />
          ))}
        </div>
        <IconChevronRight className="absolute top-5 right-4 size-4 text-mint-ink/50" />
      </li>
    </ul>
  );
}
