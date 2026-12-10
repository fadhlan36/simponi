"use client";

import Link from "next/link";
import { IconArrowRight, IconChevronRight, IconTarget } from "@/components/icons";
import { formatPercent, formatRupiah, percentOf } from "@/lib/format";
import type { Goal } from "@/lib/types";

const barColors = [
  "bg-gradient-to-r from-mint-deep to-[#8FD7C2]",
  "bg-gradient-to-r from-grape to-lilac",
  "bg-gradient-to-r from-peach-deep to-blush-deep",
  "bg-gradient-to-r from-sky-deep to-grape",
];

export function OtherGoals({ goals, activeGoalId }: { goals: Goal[]; activeGoalId: string | null }) {
  const others = goals.filter((goal) => goal.id !== activeGoalId).slice(0, 4);

  return (
    <section className="rounded-[1.6rem] border border-grape/10 bg-white p-4 shadow-soft sm:p-5">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-grape-ink sm:text-lg">
          <span aria-hidden="true" className="text-grape">
            <IconTarget className="size-5" />
          </span>
          Target Lainnya
        </h2>
        <Link
          href="/dashboard/target"
          className="group inline-flex items-center gap-1 text-[11.5px] font-extrabold text-grape hover:text-grape-deep"
        >
          Lihat Semua
          <IconArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
        </Link>
      </div>

      {others.length === 0 ? (
        <p className="rounded-2xl bg-cream-deep/50 px-4 py-6 text-center text-xs font-bold text-ink-muted">
          Belum ada target lain. Tambahkan target baru biar makin semangat!
        </p>
      ) : (
        <ul className="divide-y divide-lavender">
          {others.map((goal, index) => {
            const percent = percentOf(goal.savedAmount, goal.targetAmount);
            return (
              <li key={goal.id}>
                <Link
                  href={`/dashboard/target`}
                  className="group flex items-center gap-3 py-3 transition"
                  aria-label={`${goal.title}, ${formatPercent(percent)} tercapai`}
                >
                  <span
                    aria-hidden="true"
                    className="grid size-11 shrink-0 place-items-center rounded-2xl bg-cream-deep text-xl"
                  >
                    {goal.emoji}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-extrabold text-grape-ink">{goal.title}</p>
                    <p className="tabular text-[11px] font-bold text-ink-muted">
                      {formatRupiah(goal.savedAmount)}{" "}
                      <span className="text-ink-muted/70">/ {formatRupiah(goal.targetAmount)}</span>
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-pill bg-lavender">
                        <div
                          className={`h-full rounded-pill ${barColors[index % barColors.length]}`}
                          style={{ width: `${Math.max(percent, 2)}%` }}
                        />
                      </div>
                      <span className="tabular w-9 text-right text-[11px] font-extrabold text-ink-soft">
                        {Math.round(percent)}%
                      </span>
                    </div>
                  </div>
                  <IconChevronRight className="size-4 shrink-0 text-ink-muted/60 transition group-hover:translate-x-0.5 group-hover:text-grape" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
