"use client";

import Link from "next/link";
import { ChibiGirl } from "@/components/characters";
import { IconArrowRight, IconCalendar, IconPlus, IconSparkle } from "@/components/icons";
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
    <section className="relative overflow-hidden rounded-[1.75rem] border border-grape/10 bg-gradient-to-br from-[#EFE8FF] via-[#F8F0FF] to-[#FFE6F3] p-5 shadow-soft sm:p-6">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-10 right-1/3 size-32 rounded-full bg-white/40 blur-2xl" />
        <div className="absolute bottom-0 left-0 h-16 w-1/2 rounded-tr-[100%] bg-mint/50" />
        <div className="absolute right-0 bottom-0 h-20 w-1/3 rounded-tl-[100%] bg-peach/50" />
        <span className="absolute top-6 left-1/2 text-lg opacity-70">✨</span>
        <span className="absolute top-16 right-1/2 text-sm opacity-60">✦</span>
      </div>

      <div className="relative grid items-center gap-4 sm:grid-cols-[140px_1fr] lg:grid-cols-[170px_1fr_250px]">
        {/* polaroid */}
        <div className="mx-auto w-full max-w-[170px] rotate-[-3deg] rounded-[1.1rem] bg-white p-2.5 pb-6 shadow-float transition-transform hover:rotate-0">
          <div
            className="grid aspect-[4/3] place-items-center rounded-xl bg-gradient-to-br from-lavender to-blush text-4xl sm:text-5xl"
            aria-hidden="true"
          >
            {goal.emoji}
          </div>
          <p className="mt-1.5 text-center text-[10px] font-extrabold tracking-wide text-ink-soft uppercase">
            impian kita
          </p>
        </div>

        {/* progress info */}
        <div className="min-w-0">
          <span
            className={`inline-flex items-center gap-1.5 rounded-pill px-3 py-1 text-[11px] font-extrabold ${
              done ? "bg-mint text-mint-ink" : "bg-mint/80 text-mint-ink"
            }`}
          >
            <span aria-hidden="true" className={`size-1.5 rounded-full ${done ? "bg-mint-ink" : "bg-mint-deep"}`} />
            {done ? "Tercapai" : "Berjalan"}
          </span>

          <h2 className="mt-2 flex items-center gap-1.5 font-display text-lg font-extrabold text-grape-ink sm:text-xl">
            {goal.title}
            <span aria-hidden="true">{goal.emoji}</span>
          </h2>

          <p className="mt-1 flex flex-wrap items-baseline gap-1.5">
            <span className="tabular font-display text-[1.7rem] leading-none font-extrabold text-grape-ink sm:text-[2rem]">
              {formatRupiah(goal.savedAmount)}
            </span>
            <span className="tabular text-sm font-extrabold text-ink-muted">
              / {formatRupiah(goal.targetAmount)}
            </span>
          </p>

          <div className="mt-4 max-w-lg">
            <div
              className="h-2.5 w-full overflow-hidden rounded-pill bg-white/80"
              role="progressbar"
              aria-valuenow={Math.round(percent)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label={`Progres ${goal.title}`}
            >
              <div
                className="h-full rounded-pill bg-gradient-to-r from-mint-deep via-[#8FD7C2] to-grape transition-[width] duration-700 ease-out"
                style={{ width: `${Math.max(percent, 3)}%` }}
              />
            </div>
            <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-3 text-[11.5px] font-extrabold">
              <span className="text-ink-soft">{formatPercent(percent)} tercapai</span>
              <span className="text-mint-ink">
                {done ? "Yeay, target kelewat! 🎉" : `${formatRupiah(remaining)} lagi`}
              </span>
            </div>
          </div>
        </div>

        {/* mascot + deadline */}
        <div className="relative col-span-full flex flex-col items-center gap-3 lg:col-span-1 lg:items-end">
          {goal.deadline ? (
            <div className="flex items-center gap-2.5 rounded-2xl bg-white/90 px-3.5 py-2.5 shadow-soft backdrop-blur">
              <span className="grid size-8 shrink-0 place-items-center rounded-xl bg-lavender text-grape">
                <IconCalendar className="size-4" />
              </span>
              <div>
                <p className="text-[10px] font-extrabold tracking-wide text-ink-muted uppercase">
                  Target Tercapai
                </p>
                <p className="text-xs font-extrabold text-grape-ink">
                  {formatDate(goal.deadline)}
                </p>
                <p className="text-[10px] font-bold text-ink-muted">
                  ≈ {months} bulan lagi
                </p>
              </div>
            </div>
          ) : null}

          <div className="relative flex items-end justify-center">
            <p className="absolute top-4 right-2 z-10 animate-float rounded-2xl rounded-br-sm bg-white px-3 py-1.5 text-[11px] leading-tight font-extrabold text-grape-ink shadow-soft lg:right-6">
              You can
              <br />
              do it!
            </p>
            <span aria-hidden="true" className="absolute top-2 left-0 text-blush-deep">
              <IconSparkle className="size-5 animate-float" />
            </span>
            <ChibiGirl className="w-[144px] animate-float-slow drop-shadow-[0_16px_26px_rgba(109,63,224,0.2)] lg:w-[186px]" />
          </div>
        </div>
      </div>
    </section>
  );
}

function EmptyGoalHero() {
  return (
    <section className="relative overflow-hidden rounded-[1.75rem] border border-grape/10 bg-gradient-to-br from-[#EFE8FF] via-[#F8F0FF] to-[#FFE6F3] p-5 shadow-soft sm:p-7">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-10 right-1/3 size-32 rounded-full bg-white/40 blur-2xl" />
        <div className="absolute bottom-0 left-0 h-16 w-1/2 rounded-tr-[100%] bg-mint/50" />
        <div className="absolute right-0 bottom-0 h-20 w-1/3 rounded-tl-[100%] bg-peach/50" />
        <span className="absolute top-6 right-8 text-lg opacity-70">✨</span>
      </div>

      <div className="relative flex flex-col items-center gap-5 text-center sm:flex-row sm:gap-7 sm:text-left">
        <div className="relative shrink-0">
          <span aria-hidden="true" className="absolute top-3 -left-2 text-peach-deep">
            <IconSparkle className="size-5 animate-float" />
          </span>
          <ChibiGirl className="w-[136px] animate-float-slow drop-shadow-[0_16px_26px_rgba(109,63,224,0.2)] sm:w-[170px]" />
        </div>

        <div className="min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-pill bg-white/85 px-3 py-1 text-[11px] font-extrabold text-grape-ink">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-mint-deep" />
            Siap mulai
          </span>

          <h2 className="mt-2 font-display text-xl font-extrabold text-grape-ink sm:text-2xl">
            Belum ada target tabungan
          </h2>
          <p className="mt-1.5 max-w-md text-sm leading-relaxed font-semibold text-ink-soft">
            Tentukan impian pertamamu — kamera, laptop, atau liburan — lalu catat
            setiap setorannya di sini. Maskot kami siap menyemangati!
          </p>

          <Link
            href="/dashboard/target"
            className="group mt-4 inline-flex items-center gap-2 rounded-pill bg-gradient-to-r from-grape to-lilac px-5 py-2.5 text-xs font-extrabold text-white shadow-[0_14px_26px_-16px_rgba(109,63,224,0.9)] transition hover:brightness-105"
          >
            <IconPlus className="size-4" />
            Buat Target Pertama
            <IconArrowRight className="size-4 transition group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
