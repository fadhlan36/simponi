"use client";

import Link from "next/link";
import { IconArrowRight, IconChevronRight, IconTarget } from "@/components/icons";
import { formatPercent, formatRupiah, percentOf } from "@/lib/format";
import type { Goal } from "@/lib/types";

export function OtherGoals({ goals, activeGoalId }: { goals: Goal[]; activeGoalId: string | null }) {
  const others = goals.filter((goal) => goal.id !== activeGoalId).slice(0, 4);

  return (
    <section className="rounded-xl border bg-card p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-medium">
          <IconTarget className="size-4 text-muted-foreground" />
          Target lainnya
        </h2>
        <Link
          href="/dashboard/target"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          Lihat semua
          <IconArrowRight className="size-3.5" />
        </Link>
      </div>

      {others.length === 0 ? (
        <p className="rounded-lg border border-dashed px-4 py-6 text-center text-xs text-muted-foreground">
          Belum ada target lain.
        </p>
      ) : (
        <ul className="divide-y">
          {others.map((goal) => {
            const percent = percentOf(goal.savedAmount, goal.targetAmount);

            return (
              <li key={goal.id}>
                <Link
                  href="/dashboard/target"
                  className="group flex items-center gap-3 py-3"
                  aria-label={`${goal.title}, ${formatPercent(percent)} tercapai`}
                >
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-md border bg-background text-base"
                  >
                    {goal.emoji}
                  </span>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-medium">{goal.title}</p>
                    <p className="tabular text-xs text-muted-foreground">
                      {formatRupiah(goal.savedAmount)} / {formatRupiah(goal.targetAmount)}
                    </p>
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${Math.max(percent, 2)}%` }}
                        />
                      </div>
                      <span className="tabular w-9 text-right text-[11px] text-muted-foreground">
                        {Math.round(percent)}%
                      </span>
                    </div>
                  </div>

                  <IconChevronRight className="size-4 shrink-0 text-muted-foreground/60 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
