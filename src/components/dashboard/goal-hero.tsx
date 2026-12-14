"use client";

import Link from "next/link";
import { PoniMascot } from "@/components/characters";
import { IconArrowRight, IconCalendar, IconPlus } from "@/components/icons";
import {
  formatDate,
  formatPercent,
  formatRupiah,
  monthsUntil,
  percentOf,
} from "@/lib/format";
import type { Goal } from "@/lib/types";

export function GoalHero({ goal }: { goal: Goal | null }) {
  if (!goal) return <EmptyGoalHero />;

  const percent = percentOf(goal.savedAmount, goal.targetAmount);
  const remaining = Math.max(0, goal.targetAmount - goal.savedAmount);
  const done = percent >= 100;
  const months = goal.deadline ? monthsUntil(goal.deadline) : null;

  return (
    <section className="rounded-xl border bg-card p-5">
      <div className="grid items-center gap-5 sm:grid-cols-[132px_1fr] lg:grid-cols-[132px_1fr_auto]">
        <div className="w-full max-w-[132px]">
          <div className="grid aspect-square place-items-center rounded-lg border bg-muted text-4xl">
            {goal.emoji}
          </div>
          <p className="mt-2 text-center text-[11px] tracking-wide text-muted-foreground uppercase">
            Target
          </p>
        </div>

        <div className="min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 text-xs text-muted-foreground">
                  <span
                    aria-hidden="true"
                    className={`size-1.5 rounded-full ${done ? "bg-primary" : "bg-primary/60"}`}
                  />
                  {done ? "Tercapai" : "Berjalan"}
                </span>
                <h2 className="truncate text-sm font-medium text-muted-foreground">
                  {goal.title}
                </h2>
              </div>

              {goal.deadline ? (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <IconCalendar className="size-3.5" />
                  {formatDate(goal.deadline)} · ± {months} bulan lagi
                </p>
              ) : null}
            </div>

            <PoniMascot className="w-[68px] shrink-0 lg:hidden" />
          </div>

          <p className="mt-2 flex flex-wrap items-baseline gap-1.5">
            <span className="tabular text-2xl font-semibold tracking-tight sm:text-3xl">
              {formatRupiah(goal.savedAmount)}
            </span>
            <span className="tabular text-sm text-muted-foreground">
              / {formatRupiah(goal.targetAmount)}
            </span>
          </p>

          <div className="mt-4 max-w-xl">
            <div
              className="h-2 w-full overflow-hidden rounded-full bg-muted"
              role="progressbar"
              aria-valuenow={Math.round(percent)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Progres ${goal.title}`}
            >
              <div
                className="h-full rounded-full bg-primary transition-[width] duration-500"
                style={{ width: `${Math.max(percent, 2)}%` }}
              />
            </div>
            <div className="mt-2 flex flex-wrap items-center justify-between gap-x-3 text-xs">
              <span className="text-muted-foreground">{formatPercent(percent)} tercapai</span>
              <span>{done ? "Target tercapai" : `${formatRupiah(remaining)} lagi`}</span>
            </div>
          </div>
        </div>

        <PoniMascot className="hidden w-[150px] justify-self-end lg:block lg:w-[176px]" />
      </div>
    </section>
  );
}

function EmptyGoalHero() {
  return (
    <section className="rounded-xl border border-dashed bg-card p-5 sm:p-6">
      <div className="flex flex-col items-center gap-5 text-center sm:flex-row sm:text-left">
        <PoniMascot className="w-[120px] shrink-0 sm:w-[150px]" />

        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">Mulai dari sini</p>
          <h2 className="mt-1 text-lg font-semibold tracking-tight">Belum ada target tabungan</h2>
          <p className="mt-1 max-w-md text-sm leading-relaxed text-muted-foreground">
            Tentukan impian pertamamu — kamera, laptop, atau liburan — lalu catat setiap
            setorannya di sini.
          </p>

          <Link
            href="/dashboard/target"
            className="mt-4 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <IconPlus className="size-4" />
            Buat target pertama
            <IconArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
