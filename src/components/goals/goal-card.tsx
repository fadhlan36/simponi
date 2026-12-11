"use client";

import type { Goal } from "@/lib/types";
import {
  IconCalendar,
  IconEdit,
  IconTrash,
} from "@/components/icons";
import { formatDate, formatPercent, formatRupiah, percentOf } from "@/lib/format";

type Props = {
  goal: Goal;
  index: number;
  onEdit: (goal: Goal) => void;
  onDelete: (goal: Goal) => void;
};

export function GoalCard({ goal, onEdit, onDelete }: Props) {
  const percent = percentOf(goal.savedAmount, goal.targetAmount);
  const remaining = Math.max(0, goal.targetAmount - goal.savedAmount);
  const done = percent >= 100;

  return (
    <article className="flex flex-col rounded-xl border bg-card p-4">
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="grid size-10 shrink-0 place-items-center rounded-md border bg-background text-lg"
        >
          {goal.emoji}
        </span>

        <div className="min-w-0 flex-1">
          <h2 className="truncate text-sm font-medium">{goal.title}</h2>
          <p className="mt-0.5 flex items-center gap-1 text-xs text-muted-foreground">
            <IconCalendar className="size-3.5" />
            {goal.deadline ? `Target ${formatDate(goal.deadline)}` : "Tanpa tenggat"}
          </p>
        </div>

        <div className="flex shrink-0 gap-0.5">
          <button
            type="button"
            onClick={() => onEdit(goal)}
            aria-label={`Edit target ${goal.title}`}
            className="grid size-7 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <IconEdit className="size-4" />
          </button>
          <button
            type="button"
            onClick={() => onDelete(goal)}
            aria-label={`Hapus target ${goal.title}`}
            className="grid size-7 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <IconTrash className="size-4" />
          </button>
        </div>
      </div>

      <p className="mt-3 flex flex-wrap items-baseline gap-1.5">
        <span className="tabular text-xl font-semibold tracking-tight">
          {formatRupiah(goal.savedAmount)}
        </span>
        <span className="tabular text-xs text-muted-foreground">
          / {formatRupiah(goal.targetAmount)}
        </span>
      </p>

      <div
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted"
        role="progressbar"
        aria-valuenow={Math.round(percent)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Progres ${goal.title}`}
      >
        <div
          className="h-full rounded-full bg-primary"
          style={{ width: `${Math.max(percent, 2)}%` }}
        />
      </div>

      <div className="mt-2 flex items-center justify-between gap-2 text-xs">
        <span className="text-muted-foreground">{formatPercent(percent)}</span>
        {done ? (
          <span className="rounded-md border px-2 py-0.5 text-[11px] text-muted-foreground">
            Tercapai
          </span>
        ) : (
          <span>{formatRupiah(remaining)} lagi</span>
        )}
      </div>
    </article>
  );
}
