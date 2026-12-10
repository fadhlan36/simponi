"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { IconSparkle } from "@/components/icons";
import { formatPercent, formatRupiah } from "@/lib/format";
import { buildSeries, ranges, type Range } from "@/lib/series";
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
  goal,
  transactions,
}: {
  goal: Goal | null;
  transactions: Transaction[];
}) {
  const [range, setRange] = useState<Range>("30D");
  const { ref, width } = useWidth<HTMLDivElement>();

  const points = useMemo(
    () => buildSeries(transactions, goal, range),
    [transactions, goal, range],
  );

  const innerWidth = Math.max(width - PAD.left - PAD.right, 10);
  const innerHeight = HEIGHT - PAD.top - PAD.bottom;

  const x = (index: number) =>
    PAD.left + (points.length <= 1 ? innerWidth / 2 : (index / (points.length - 1)) * innerWidth);
  const y = (value: number) => PAD.top + (1 - value / 100) * innerHeight;

  const linePath = points.map((point, index) => `${index === 0 ? "M" : "L"}${x(index).toFixed(1)} ${y(point.value).toFixed(1)}`).join(" ");
  const areaPath =
    points.length > 1
      ? `${linePath} L${x(points.length - 1).toFixed(1)} ${y(0).toFixed(1)} L${x(0).toFixed(1)} ${y(0).toFixed(1)} Z`
      : "";

  const last = points[points.length - 1];

  const labelStep = Math.max(1, Math.ceil(points.length / 5));

  const bubbleWidth = 56;
  const lastX = points.length ? x(points.length - 1) : PAD.left;
  const lastY = last ? y(last.value) : y(0);
  const bubbleX = Math.min(Math.max(lastX - bubbleWidth / 2, PAD.left), width - PAD.right - bubbleWidth);

  return (
    <section className="min-w-0 rounded-[1.6rem] border border-grape/10 bg-white p-4 shadow-soft sm:p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-grape-ink sm:text-lg">
            <span aria-hidden="true" className="text-grape">
              <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
              </svg>
            </span>
            Grafik Progress
          </h2>
          {goal ? (
            <p className="truncate text-[11px] font-bold text-ink-muted">
              {goal.emoji} {goal.title}
            </p>
          ) : null}
        </div>

        <div role="group" aria-label="Rentang waktu" className="flex rounded-pill bg-lavender/70 p-1">
          {ranges.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setRange(item.id)}
              aria-pressed={range === item.id}
              className={`rounded-pill px-3 py-1 text-[11px] font-extrabold transition sm:px-3.5 ${
                range === item.id
                  ? "bg-grape text-white shadow-[0_6px_14px_-8px_rgba(109,63,224,0.9)]"
                  : "text-ink-soft hover:text-grape-ink"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {goal && points.length > 1 ? (
        <div ref={ref} className="w-full min-w-0">
          <svg
            viewBox={`0 0 ${width} ${HEIGHT}`}
            style={{ width: "100%", height: HEIGHT }}
            className="block overflow-visible"
            role="img"
            aria-label={`Grafik progres ${goal.title} dalam ${range}: dari ${formatPercent(points[0].value)} ke ${formatPercent(last.value)}. Tersimpan ${formatRupiah(goal.savedAmount)} dari ${formatRupiah(goal.targetAmount)}.`}
          >
            <defs>
              <linearGradient id="chart-area" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#B79CFC" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#B79CFC" stopOpacity="0.02" />
              </linearGradient>
              <linearGradient id="chart-line" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#B79CFC" />
                <stop offset="100%" stopColor="#7C4DEF" />
              </linearGradient>
            </defs>

            {TICKS.map((tick) => (
              <g key={tick}>
                <line
                  x1={PAD.left}
                  x2={width - PAD.right}
                  y1={y(tick)}
                  y2={y(tick)}
                  stroke="#E7DFFC"
                  strokeWidth="1"
                  strokeDasharray={tick === 0 ? "0" : "4 6"}
                />
                <text x={PAD.left - 10} y={y(tick) + 3.5} textAnchor="end" className="fill-ink-muted text-[10px] font-bold">
                  {tick}%
                </text>
              </g>
            ))}

            <path d={areaPath} fill="url(#chart-area)" />
            <path
              d={linePath}
              fill="none"
              stroke="url(#chart-line)"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />

            {points.map((point, index) => (
              <circle
                key={`${point.label}-${index}`}
                cx={x(index)}
                cy={y(point.value)}
                r={index === points.length - 1 ? 5 : 3.2}
                fill="#FFFFFF"
                stroke={index === points.length - 1 ? "#7C4DEF" : "#B79CFC"}
                strokeWidth="2.2"
              />
            ))}

            {last ? (
              <g>
                <rect
                  x={bubbleX}
                  y={Math.max(lastY - 30, 2)}
                  width={bubbleWidth}
                  height="21"
                  rx="10.5"
                  fill="#7C4DEF"
                />
                <text
                  x={bubbleX + bubbleWidth / 2}
                  y={Math.max(lastY - 16, 16)}
                  textAnchor="middle"
                  className="fill-white text-[11px] font-extrabold"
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
                  className="fill-ink-muted text-[10px] font-bold"
                >
                  {point.label}
                </text>
              ) : null,
            )}
          </svg>
        </div>
      ) : (
        <div className="grid min-h-[190px] place-items-center rounded-2xl bg-cream-deep/50 px-6 py-8 text-center">
          <div>
            <IconSparkle className="mx-auto mb-2 size-6 text-lilac" />
            <p className="text-sm font-extrabold text-grape-ink">Belum ada setoran di periode ini</p>
            <p className="mt-1 text-xs font-bold text-ink-muted">
              {goal
                ? "Catat setoran pertama lewat panel Tambah Transaksi."
                : "Buat target dulu, lalu catat setoran pertamamu di sini."}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
