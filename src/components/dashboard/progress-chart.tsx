"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { IconTrend } from "@/components/icons";
import { formatPercent, formatRupiah, percentOf } from "@/lib/format";
import { buildOverallSeries, ranges, type Range } from "@/lib/series";
import type { Goal, Transaction } from "@/lib/types";

const HEIGHT = 232;
const PAD = { top: 18, right: 14, bottom: 30, left: 42 };
const TICKS = [0, 25, 50, 75, 100];

function useWidth<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [width, setWidth] = useState(560);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new ResizeObserver((entries) => {
      const next = entries[0]?.contentRect.width;
      if (next && next > 0) setWidth(next);
    });
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return { ref, width };
}

export function ProgressChart({
  goals,
  transactions,
}: {
  goals: Goal[];
  transactions: Transaction[];
}) {
  const [range, setRange] = useState<Range>("30D");
  const { ref, width } = useWidth<HTMLDivElement>();

  const totalSaved = goals.reduce((sum, goal) => sum + goal.savedAmount, 0);
  const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const totalPercent = percentOf(totalSaved, totalTarget);

  const points = useMemo(
    () => buildOverallSeries(transactions, goals, range),
    [transactions, goals, range],
  );

  const innerWidth = Math.max(width - PAD.left - PAD.right, 10);
  const innerHeight = HEIGHT - PAD.top - PAD.bottom;

  const x = (index: number) =>
    PAD.left + (points.length <= 1 ? innerWidth / 2 : (index / (points.length - 1)) * innerWidth);
  const y = (value: number) => PAD.top + (1 - value / 100) * innerHeight;

  const linePath = points
    .map((point, index) => `${index === 0 ? "M" : "L"}${x(index).toFixed(1)} ${y(point.value).toFixed(1)}`)
    .join(" ");
  const areaPath =
    points.length > 1
      ? `${linePath} L${x(points.length - 1).toFixed(1)} ${y(0).toFixed(1)} L${x(0).toFixed(1)} ${y(0).toFixed(1)} Z`
      : "";

  const last = points[points.length - 1];
  const labelStep = Math.max(1, Math.ceil(points.length / 5));

  const bubbleWidth = 52;
  const lastX = points.length ? x(points.length - 1) : PAD.left;
  const lastY = last ? y(last.value) : y(0);
  const bubbleX = Math.min(
    Math.max(lastX - bubbleWidth / 2, PAD.left),
    width - PAD.right - bubbleWidth,
  );

  return (
    <section className="min-w-0 rounded-xl border bg-card p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 text-sm font-medium">
            <IconTrend className="size-4 text-muted-foreground" />
            Grafik progres
          </h2>
          <p className="truncate text-xs text-muted-foreground">
            {goals.length > 0
              ? `Semua target · ${formatRupiah(totalSaved)} / ${formatRupiah(totalTarget)}`
              : "Belum ada target"}
          </p>
        </div>

        <div role="group" aria-label="Rentang waktu" className="flex rounded-lg border p-0.5">
          {ranges.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setRange(item.id)}
              aria-pressed={range === item.id}
              className={`rounded-md px-2.5 py-1 text-xs transition-colors ${
                range === item.id
                  ? "bg-primary font-medium text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {goals.length > 0 && points.length > 1 ? (
        <div ref={ref} className="w-full min-w-0">
          <svg
            viewBox={`0 0 ${width} ${HEIGHT}`}
            style={{ width: "100%", height: HEIGHT }}
            className="block overflow-visible"
            role="img"
            aria-label={`Grafik progres semua target dalam ${range}: dari ${formatPercent(points[0].value)} ke ${formatPercent(last.value)}. Tersimpan ${formatRupiah(totalSaved)} dari ${formatRupiah(totalTarget)} (${formatPercent(totalPercent)}).`}
          >
            {TICKS.map((tick) => (
              <g key={tick}>
                <line
                  x1={PAD.left}
                  x2={width - PAD.right}
                  y1={y(tick)}
                  y2={y(tick)}
                  stroke="var(--color-border)"
                  strokeWidth="1"
                  strokeDasharray={tick === 0 ? "0" : "3 5"}
                />
                <text
                  x={PAD.left - 10}
                  y={y(tick) + 3.5}
                  textAnchor="end"
                  className="fill-muted-foreground text-[10px]"
                >
                  {tick}%
                </text>
              </g>
            ))}

            <path d={areaPath} fill="var(--color-primary)" fillOpacity="0.07" />
            <path
              d={linePath}
              fill="none"
              stroke="var(--color-primary)"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {points.map((point, index) => (
              <circle
                key={`${point.label}-${index}`}
                cx={x(index)}
                cy={y(point.value)}
                r={index === points.length - 1 ? 4.5 : 3}
                fill="var(--color-card)"
                stroke="var(--color-primary)"
                strokeWidth="2"
              />
            ))}

            {last ? (
              <g>
                <rect
                  x={bubbleX}
                  y={Math.max(lastY - 28, 2)}
                  width={bubbleWidth}
                  height="20"
                  rx="6"
                  fill="var(--color-primary)"
                />
                <text
                  x={bubbleX + bubbleWidth / 2}
                  y={Math.max(lastY - 14, 16)}
                  textAnchor="middle"
                  className="fill-primary-foreground text-[11px] font-medium"
                >
                  {formatPercent(last.value)}
                </text>
              </g>
            ) : null}

            {points.map((point, index) =>
              index % labelStep === 0 || index === points.length - 1 ? (
                <text
                  key={`label-${index}`}
                  x={x(index)}
                  y={HEIGHT - 8}
                  textAnchor={index === 0 ? "start" : index === points.length - 1 ? "end" : "middle"}
                  className="fill-muted-foreground text-[10px]"
                >
                  {point.label}
                </text>
              ) : null,
            )}
          </svg>
        </div>
      ) : (
        <div className="grid min-h-[190px] place-items-center rounded-lg border border-dashed px-6 py-8 text-center">
          <div>
            <IconTrend className="mx-auto mb-2 size-5 text-muted-foreground" />
            <p className="text-sm font-medium">Belum ada setoran di periode ini</p>
            <p className="mt-1 text-xs text-muted-foreground">
              {goals.length > 0
                ? "Catat setoran pertama lewat panel Tambah transaksi."
                : "Buat target dulu, lalu catat setoran pertamamu di sini."}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
