import { formatShortDate, percentOf } from "@/lib/format";
import type { Goal, Transaction } from "@/lib/types";

export type Range = "7D" | "30D" | "3M" | "1Y";

const DAY = 24 * 60 * 60 * 1000;

export const ranges: { id: Range; label: string; days: number }[] = [
  { id: "7D", label: "7D", days: 7 },
  { id: "30D", label: "30D", days: 30 },
  { id: "3M", label: "3M", days: 90 },
  { id: "1Y", label: "1Y", days: 365 },
];

export type SeriesPoint = { label: string; value: number };

export function buildSeries(
  transactions: Transaction[],
  goal: Goal | null,
  range: Range,
): SeriesPoint[] {
  if (!goal) return [];

  const days = ranges.find((item) => item.id === range)?.days ?? 30;
  const cutoff = Date.now() - days * DAY;

  const deposits = transactions
    .filter((tx) => tx.type === "deposit" && (!tx.goalId || tx.goalId === goal.id))
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  const baseline = deposits
    .filter((tx) => new Date(tx.createdAt).getTime() < cutoff)
    .reduce((sum, tx) => sum + tx.amount, 0);

  const points: SeriesPoint[] = [
    {
      label: formatShortDate(new Date(cutoff).toISOString()),
      value: percentOf(baseline, goal.targetAmount),
    },
  ];

  let running = baseline;
  for (const tx of deposits) {
    if (new Date(tx.createdAt).getTime() < cutoff) continue;
    running += tx.amount;
    points.push({
      label: formatShortDate(tx.createdAt),
      value: percentOf(running, goal.targetAmount),
    });
  }

  if (points.length === 1) {
    points.push({
      label: "Hari ini",
      value: percentOf(goal.savedAmount, goal.targetAmount),
    });
  }

  return points;
}
