"use client";

import type { Goal } from "@/lib/types";
import {
  IconCalendar,
  IconChevronRight,
  IconEdit,
  IconTrash,
} from "@/components/icons";
import { formatDate, formatPercent, formatRupiah, percentOf } from "@/lib/format";

const bars = [
  "from-mint-deep to-[#8FD7C2]",
  "from-grape to-lilac",
  "from-peach-deep to-blush-deep",
  "from-sky-deep to-grape",
];

type Props = {
  goal: Goal;
  index: number;
  onEdit: (goal: Goal) => void;
  onDelete: (goal: Goal) => void;
};

export function GoalCard({ goal, index, onEdit, onDelete }: Props) {
  const percent = percentOf(goal.savedAmount, goal.targetAmount);
  const remaining = Math.max(0, goal.targetAmount - goal.savedAmount);
  const done = percent >= 100;

  return (
    <article className="flex flex-col rounded-[1.6rem] border border-grape/10 bg-white p-4 shadow-soft transition hover:shadow-float">
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="grid size-12 shrink-0 place-items-center rounded-2xl bg-cream-deep text-2xl"
        >
          {goal.emoji}
        </span>

        <div className="min-w-0 flex-1">
          <h2 className="truncate font-display text-base font-extrabold text-grape-ink">
            {goal.title}
          </h2>
          <p className="mt-0.5 flex items-center gap-1 text-[11px] font-bold text-ink-muted">
            <IconCalendar className="size-3.5" />
            {goal.deadline ? `Target ${formatDate(goal.deadline)}` : "Tanpa tenggat"}
          </p>
        </div>

        <div className="flex shrink-0 gap-1">
          <button
            type="button"
            onClick={() => onEdit(goal)}
            aria-label={`Edit target ${goal.title}`}
            className="grid size-8 place-items-center rounded-full text-ink-muted transition hover:bg-lavender hover:text-grape-ink"
          >
            <IconEdit className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(goal)}
            aria-label={`Hapus target ${goal.title}`}
            className="grid size-8 place-items-center rounded-full text-ink-muted transition hover:bg-blush hover:text-rose-ink"
          >
            <IconTrash className="size-4" />
          </button>
        </div>
      </div>

      <p className="mt-3 flex flex-wrap items-baseline gap-1.5">
        <span className="tabular font-display text-xl font-extrabold text-grape-ink">
          {formatRupiah(goal.savedAmount)}
        </span>
        <span className="tabular text-[11px] font-extrabold text-ink-muted">
          / {formatRupiah(goal.targetAmount)}
        </span>
      </p>

      <div
        className="mt-2 h-2 w-full overflow-hidden rounded-pill bg-lavender"
        role="progressbar"
        aria-valuenow={Math.round(percent)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Progres ${goal.title}`}
      >
        <div
          className={`h-full rounded-pill bg-gradient-to-r ${bars[index % bars.length]}`}
          style={{ width: `${Math.max(percent, 2)}%` }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 text-[11px] font-extrabold">
        <span className="text-ink-soft">{formatPercent(percent)}</span>
        {done ? (
          <span className="inline-flex items-center gap-1 rounded-pill bg-mint/80 px-2 py-0.5 text-mint-ink">
            Tercapai
            <IconChevronRight className="size-3" />
          </span>
        ) : (
          <span className="text-mint-ink">{formatRupiah(remaining)} lagi</span>
        )}
      </div>
    </article>
  );
}
