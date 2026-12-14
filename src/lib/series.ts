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

export function buildOverallSeries(
  transactions: Transaction[],
  goals: Goal[],
  range: Range,
): SeriesPoint[] {
  const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  if (totalTarget <= 0) return [];

  const totalSaved = goals.reduce((sum, goal) => sum + goal.savedAmount, 0);
  const days = ranges.find((item) => item.id === range)?.days ?? 30;
  const cutoff = Date.now() - days * DAY;
  const goalIds = new Set(goals.map((goal) => goal.id));

  const entries = transactions
    .filter((tx) => tx.goalId && goalIds.has(tx.goalId))
    .filter((tx) => new Date(tx.createdAt).getTime() >= cutoff)
    .sort((a, b) => a.createdAt.localeCompare(b.createdAt));

  const delta = (tx: Transaction) => (tx.type === "deposit" ? tx.amount : -tx.amount);
  const inRange = entries.reduce((sum, tx) => sum + delta(tx), 0);
  const baseline = Math.max(0, totalSaved - inRange);

  const points: SeriesPoint[] = [
    {
      label: formatShortDate(new Date(cutoff).toISOString()),
      value: percentOf(baseline, totalTarget),
    },
  ];

  let running = baseline;
  for (const tx of entries) {
    running += delta(tx);
    points.push({
      label: formatShortDate(tx.createdAt),
      value: percentOf(running, totalTarget),
    });
  }

  if (points.length === 1) {
    points.push({ label: "Hari ini", value: percentOf(totalSaved, totalTarget) });
  }

  return points;
}
