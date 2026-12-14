"use client";

import Link from "next/link";
import { PoniMascot } from "@/components/characters";
import { IconArrowRight, IconChevronRight, IconPlus, IconTarget } from "@/components/icons";
import { formatPercent, formatRupiah, percentOf } from "@/lib/format";
import type { Goal } from "@/lib/types";

export function GoalsOverview({ goals }: { goals: Goal[] }) {
  const totalSaved = goals.reduce((sum, goal) => sum + goal.savedAmount, 0);
  const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);

  return (
    <section className="rounded-xl border bg-card p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <PoniMascot className="w-12 shrink-0 sm:w-14" />
          <div className="min-w-0">
            <h2 className="flex items-center gap-2 text-sm font-medium">
              <IconTarget className="size-4 text-muted-foreground" />
              Target tabungan
            </h2>
            <p className="mt-0.5 truncate text-xs text-muted-foreground">
              {goals.length} target · {formatRupiah(totalSaved)} dari {formatRupiah(totalTarget)}
            </p>
          </div>
        </div>
        <Link
          href="/dashboard/target"
          className="inline-flex shrink-0 items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          Kelola
          <IconArrowRight className="size-3.5" />
        </Link>
      </div>

      {goals.length === 0 ? (
        <Link
          href="/dashboard/target"
          className="flex items-center justify-center gap-1.5 rounded-lg border border-dashed px-4 py-6 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <IconPlus className="size-4" />
          Buat target pertama
        </Link>
      ) : (
        <ul className="-mx-1.5 divide-y">
          {goals.map((goal) => {
            const percent = percentOf(goal.savedAmount, goal.targetAmount);

            return (
              <li key={goal.id}>
                <Link
                  href="/dashboard/target"
                  className="group flex items-center gap-3 rounded-lg px-1.5 py-2.5 transition-colors hover:bg-muted/60"
                >
                  <span
                    aria-hidden="true"
                    className="grid size-9 shrink-0 place-items-center rounded-md border bg-background text-base"
                  >
                    {goal.emoji}
                  </span>

                  <span className="min-w-0 flex-1">
                    <span className="flex items-baseline justify-between gap-2">
                      <span className="truncate text-sm font-medium">{goal.title}</span>
                      <span className="tabular shrink-0 text-[11px] font-medium text-muted-foreground">
                        {formatPercent(percent)}
                      </span>
                    </span>
                    <span className="tabular mt-0.5 block truncate text-xs text-muted-foreground">
                      {formatRupiah(goal.savedAmount)} / {formatRupiah(goal.targetAmount)}
                    </span>
                    <span
                      role="progressbar"
                      aria-valuenow={Math.round(percent)}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`Progres ${goal.title}`}
                      className="mt-1.5 block h-1.5 w-full overflow-hidden rounded-full bg-muted"
                    >
                      <span
                        className="block h-full rounded-full bg-primary"
                        style={{ width: `${Math.max(percent, 2)}%` }}
                      />
                    </span>
                  </span>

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
