"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import { deleteTransaction } from "@/app/dashboard/riwayat/actions";
import {
  IconArrowDown,
  IconArrowUp,
  IconCheck,
  IconHistory,
  IconTrash,
} from "@/components/icons";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { formatDate, formatRupiah, formatTime, localDayKey } from "@/lib/format";
import type { HistoryItem } from "@/lib/transactions-data";

const DAY = 24 * 60 * 60 * 1000;
const PAGE_SIZE = 20;

type TypeFilter = "all" | "deposit" | "withdraw";
type Period = "month" | "3m" | "year" | "all";

type Props = {
  items: HistoryItem[];
  goals: { id: string; title: string; emoji: string }[];
  now: number;
};

const typeOptions: { id: TypeFilter; label: string }[] = [
  { id: "all", label: "Semua" },
  { id: "deposit", label: "Setor" },
  { id: "withdraw", label: "Tarik" },
];

const periodOptions: { id: Period; label: string }[] = [
  { id: "month", label: "Bulan ini" },
  { id: "3m", label: "3 bulan" },
  { id: "year", label: "1 tahun" },
  { id: "all", label: "Semua" },
];

const selectClass =
  "h-9 rounded-lg border bg-card px-2.5 text-xs text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 focus-visible:outline-none";

export function HistoryView({ items, goals, now }: Props) {
  const [rows, setRows] = useState(items);
  const [typeFilter, setTypeFilter] = useState<TypeFilter>("all");
  const [goalFilter, setGoalFilter] = useState("all");
  const [period, setPeriod] = useState<Period>("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [deleting, setDeleting] = useState<HistoryItem | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [isDeleting, startDelete] = useTransition();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  const cutoff = useMemo(() => {
    if (period === "month") {
      const date = new Date(now);
      return new Date(date.getFullYear(), date.getMonth(), 1).getTime();
    }
    if (period === "3m") return now - 90 * DAY;
    if (period === "year") return now - 365 * DAY;
    return 0;
  }, [period, now]);

  const filtered = useMemo(
    () =>
      rows.filter((item) => {
        if (typeFilter !== "all" && item.type !== typeFilter) return false;
        if (goalFilter !== "all" && item.goalId !== goalFilter) return false;
        return new Date(item.createdAt).getTime() >= cutoff;
      }),
    [rows, typeFilter, goalFilter, cutoff],
  );

  const totals = useMemo(() => {
    let deposit = 0;
    let withdraw = 0;

    for (const item of filtered) {
      if (item.type === "deposit") deposit += item.amount;
      else withdraw += item.amount;
    }

    return { deposit, withdraw };
  }, [filtered]);

  const todayKey = localDayKey(new Date(now).toISOString());
  const yesterdayKey = localDayKey(new Date(now - DAY).toISOString());

  const groups = useMemo(() => {
    const map = new Map<
      string,
      { key: string; label: string; count: number; items: HistoryItem[] }
    >();

    for (const item of filtered.slice(0, visible)) {
      const key = localDayKey(item.createdAt);
      const current = map.get(key);

      if (current) {
        current.items.push(item);
        current.count += 1;
        continue;
      }

      const label =
        key === todayKey
          ? "Hari ini"
          : key === yesterdayKey
            ? "Kemarin"
            : formatDate(item.createdAt);

      map.set(key, { key, label, count: 1, items: [item] });
    }

    return [...map.values()];
  }, [filtered, visible, todayKey, yesterdayKey]);

  function openDelete(item: HistoryItem) {
    setDeleteError(null);
    setDeleting(item);
  }

  function confirmDelete() {
    if (!deleting || isDeleting) return;
    const target = deleting;

    startDelete(async () => {
      const result = await deleteTransaction(target.id);

      if (!result.ok) {
        setDeleteError(result.error ?? "Gagal menghapus. Coba lagi ya.");
        return;
      }

      setRows((previous) => previous.filter((item) => item.id !== target.id));
      setDeleting(null);
      setToast("Transaksi dihapus, saldo target sudah disesuaikan.");
    });
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      <header className="rounded-xl border bg-card p-5">
        <p className="text-xs font-medium text-muted-foreground">Simponi</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight">Riwayat</h1>
        <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-muted-foreground">
          <span>{filtered.length} transaksi</span>
          <span aria-hidden="true">·</span>
          <span className="text-foreground">{formatRupiah(totals.deposit)} masuk</span>
          <span aria-hidden="true">·</span>
          <span>{formatRupiah(totals.withdraw)} keluar</span>
        </p>
      </header>

      <section className="rounded-xl border bg-card p-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <div
            role="group"
            aria-label="Jenis transaksi"
            className="flex rounded-lg bg-muted p-0.5"
          >
            {typeOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => {
                  setTypeFilter(option.id);
                  setVisible(PAGE_SIZE);
                }}
                aria-pressed={typeFilter === option.id}
                className={`flex-1 rounded-md px-3 py-1.5 text-xs transition-colors ${
                  typeFilter === option.id
                    ? "bg-card font-medium shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {option.label}
              </button>
            ))}
          </div>

          <div className="flex flex-1 gap-2">
            <label className="sr-only" htmlFor="history-goal">
              Filter target
            </label>
            <select
              id="history-goal"
              value={goalFilter}
              onChange={(event) => {
                setGoalFilter(event.target.value);
                setVisible(PAGE_SIZE);
              }}
              className={`${selectClass} min-w-0 flex-1`}
            >
              <option value="all">Semua target</option>
              {goals.map((goal) => (
                <option key={goal.id} value={goal.id}>
                  {goal.emoji} {goal.title}
                </option>
              ))}
            </select>

            <label className="sr-only" htmlFor="history-period">
              Filter periode
            </label>
            <select
              id="history-period"
              value={period}
              onChange={(event) => {
                setPeriod(event.target.value as Period);
                setVisible(PAGE_SIZE);
              }}
              className={selectClass}
            >
              {periodOptions.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      </section>

      {groups.length === 0 ? (
        <section className="rounded-xl border border-dashed bg-card px-6 py-10 text-center">
          <IconHistory className="mx-auto size-6 text-muted-foreground" />
          <p className="mt-2 text-sm font-medium">Belum ada transaksi</p>
          <p className="mx-auto mt-1 max-w-sm text-xs text-muted-foreground">
            {rows.length > 0
              ? "Tidak ada transaksi yang cocok dengan filter ini."
              : "Catat setoran pertamamu dari halaman Beranda."}
          </p>
        </section>
      ) : (
        <section className="rounded-xl border bg-card p-4">
          {groups.map((group) => (
            <div key={group.key} className="mb-4 last:mb-0">
              <div className="flex items-center justify-between border-b pb-1.5">
                <p className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                  {group.label}
                </p>
                <p className="text-[11px] text-muted-foreground">{group.count} transaksi</p>
              </div>

              <ul className="divide-y">
                {group.items.map((item) => {
                  const deposit = item.type === "deposit";

                  return (
                    <li key={item.id} className="flex items-center gap-3 py-3">
                      <span
                        aria-hidden="true"
                        className={`grid size-9 shrink-0 place-items-center rounded-md ${
                          deposit
                            ? "bg-accent text-accent-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {deposit ? (
                          <IconArrowUp className="size-4" />
                        ) : (
                          <IconArrowDown className="size-4" />
                        )}
                      </span>

                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-medium">
                          <span aria-hidden="true">{item.goalEmoji}</span> {item.goalTitle}
                        </p>
                        <p
                          className="truncate text-xs text-muted-foreground"
                          title={item.note ?? undefined}
                        >
                          {deposit ? "Setoran" : "Penarikan"} · {formatTime(item.createdAt)}
                          {item.note ? ` · ${item.note}` : ""}
                        </p>
                      </div>

                      <p
                        className={`tabular shrink-0 text-sm font-medium ${
                          deposit ? "text-primary" : "text-muted-foreground"
                        }`}
                      >
                        {deposit ? "+" : "−"}
                        {formatRupiah(item.amount)}
                      </p>

                      <button
                        type="button"
                        onClick={() => openDelete(item)}
                        aria-label={`Hapus transaksi ${deposit ? "setoran" : "penarikan"} ${formatRupiah(item.amount)} di ${item.goalTitle}`}
                        className="grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                      >
                        <IconTrash className="size-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}

          {filtered.length > visible ? (
            <button
              type="button"
              onClick={() => setVisible((previous) => previous + PAGE_SIZE)}
              className="mt-2 w-full rounded-lg border py-2 text-xs transition-colors hover:bg-muted"
            >
              Tampilkan {Math.min(PAGE_SIZE, filtered.length - visible)} transaksi lagi
            </button>
          ) : null}
        </section>
      )}

      <ConfirmDialog
        open={deleting !== null}
        title="Hapus transaksi ini?"
        description={
          deleting
            ? `${deleting.type === "deposit" ? "Setoran" : "Penarikan"} ${formatRupiah(deleting.amount)} pada ${formatDate(deleting.createdAt)} akan dihapus, dan saldo target ikut disesuaikan.`
            : ""
        }
        confirmLabel={isDeleting ? "Menghapus…" : "Hapus"}
        pending={isDeleting}
        error={deleteError}
        onCancel={() => {
          if (isDeleting) return;
          setDeleting(null);
          setDeleteError(null);
        }}
        onConfirm={confirmDelete}
      />

      <div
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4 lg:bottom-6"
      >
        {toast ? (
          <p className="animate-pop flex items-center gap-2 rounded-lg bg-foreground px-4 py-2.5 text-xs font-medium text-background shadow-lg">
            <IconCheck className="size-3.5" />
            {toast}
          </p>
        ) : null}
      </div>
    </div>
  );
}
