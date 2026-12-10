"use client";

import { useId, useState, useTransition } from "react";
import { PiggyMascot } from "@/components/characters";
import { IconArrowDown, IconArrowUp, IconClose, IconPlus } from "@/components/icons";
import { formatNumber, formatRupiah } from "@/lib/format";
import type { Goal, TransactionType } from "@/lib/types";

export type NewTransaction = {
  goalId: string;
  type: TransactionType;
  amount: number;
  note: string;
};

type Props = {
  goals: Goal[];
  initialGoalId: string | null;
  onSave: (payload: NewTransaction) => Promise<{ ok: boolean; error?: string }>;
};

const quickAmounts = [100_000, 250_000, 500_000];

export function AddTransaction({ goals, initialGoalId, onSave }: Props) {
  const amountId = useId();
  const noteId = useId();
  const [open, setOpen] = useState(true);
  const [type, setType] = useState<TransactionType>("deposit");
  const [selectedId, setSelectedId] = useState(initialGoalId ?? goals[0]?.id ?? "");
  const [digits, setDigits] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const selected = goals.find((goal) => goal.id === selectedId) ?? goals[0] ?? null;
  const amount = Number(digits || 0);

  function handleSubmit() {
    const value = Number(digits || 0);

    if (!selected) {
      setError("Pilih target tabungan dulu.");
      return;
    }
    if (!value) {
      setError("Nominalnya diisi dulu ya.");
      return;
    }
    if (type === "withdraw" && value > selected.savedAmount) {
      setError(`Saldo ${selected.title} hanya ${formatRupiah(selected.savedAmount)}.`);
      return;
    }

    setError(null);
    startTransition(async () => {
      const result = await onSave({
        goalId: selected.id,
        type,
        amount: value,
        note: note.trim(),
      });

      if (!result.ok) {
        setError(result.error ?? "Gagal menyimpan. Coba lagi ya.");
        return;
      }

      setDigits("");
      setNote("");
    });
  }

  if (!open) {
    return (
      <section className="rounded-[1.6rem] border border-grape/10 bg-white p-4 shadow-soft">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="flex w-full items-center justify-center gap-2 rounded-pill bg-gradient-to-r from-grape to-lilac py-3 text-sm font-extrabold text-white shadow-[0_14px_26px_-16px_rgba(109,63,224,0.9)] transition hover:brightness-105 active:scale-[0.99]"
        >
          <IconPlus className="size-4" />
          Tambah Transaksi
        </button>
      </section>
    );
  }

  return (
    <section className="relative overflow-hidden rounded-[1.6rem] border border-grape/10 bg-gradient-to-br from-[#F2EAFF] via-[#F8F1FF] to-[#FDF6FF] p-4 shadow-soft sm:p-5">
      <div aria-hidden="true" className="pointer-events-none absolute -right-6 -bottom-8 size-24 rounded-full bg-blush/50" />

      <div className="relative mb-3 flex items-start justify-between gap-2">
        <div className="flex items-center gap-2">
          <PiggyMascot className="w-11 shrink-0" />
          <div>
            <h2 className="font-display text-base font-extrabold text-grape-ink">Tambah Transaksi</h2>
            <p className="text-[11px] font-bold text-ink-muted">
              {selected
                ? `${type === "deposit" ? "Masuk ke" : "Diambil dari"} ${selected.title}`
                : "Belum ada target"}
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Tutup panel tambah transaksi"
          className="grid size-8 place-items-center rounded-full text-ink-muted transition hover:bg-white hover:text-grape-ink"
        >
          <IconClose className="size-4" />
        </button>
      </div>

      <form action={handleSubmit} className="relative space-y-3">
        <div className="flex rounded-pill bg-white/70 p-1">
          <button
            type="button"
            onClick={() => setType("deposit")}
            aria-pressed={type === "deposit"}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-pill py-2 text-xs font-extrabold transition ${
              type === "deposit"
                ? "bg-grape text-white shadow-[0_8px_16px_-10px_rgba(109,63,224,0.9)]"
                : "text-ink-soft hover:text-grape-ink"
            }`}
          >
            <IconArrowUp className="size-3.5" />
            Setor
          </button>
          <button
            type="button"
            onClick={() => setType("withdraw")}
            aria-pressed={type === "withdraw"}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-pill py-2 text-xs font-extrabold transition ${
              type === "withdraw"
                ? "bg-grape text-white shadow-[0_8px_16px_-10px_rgba(109,63,224,0.9)]"
                : "text-ink-soft hover:text-grape-ink"
            }`}
          >
            <IconArrowDown className="size-3.5" />
            Tarik
          </button>
        </div>

        {goals.length > 1 ? (
          <div>
            <p className="mb-1 text-[11px] font-extrabold text-ink-soft">Target</p>
            <div role="group" aria-label="Pilih target tabungan" className="flex flex-wrap gap-1.5">
              {goals.map((goal) => (
                <button
                  key={goal.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(goal.id);
                    setError(null);
                  }}
                  aria-pressed={selected?.id === goal.id}
                  className={`flex max-w-full items-center gap-1.5 rounded-pill px-2.5 py-1.5 text-[11px] font-extrabold transition ${
                    selected?.id === goal.id
                      ? "bg-grape text-white shadow-[0_8px_16px_-12px_rgba(109,63,224,0.9)]"
                      : "bg-white/80 text-grape-ink hover:bg-white"
                  }`}
                >
                  <span aria-hidden="true">{goal.emoji}</span>
                  <span className="max-w-[9rem] truncate">{goal.title}</span>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div>
          <label htmlFor={amountId} className="mb-1 block text-[11px] font-extrabold text-ink-soft">
            Nominal
          </label>
          <div className="flex items-center gap-2 rounded-2xl border-2 border-transparent bg-white px-3.5 py-2.5 focus-within:border-grape/40">
            <span className="text-sm font-extrabold text-ink-muted">Rp</span>
            <input
              id={amountId}
              name="amount"
              inputMode="numeric"
              autoComplete="off"
              value={digits ? formatNumber(amount) : ""}
              onChange={(event) => {
                const next = event.target.value.replace(/\D/g, "").slice(0, 12);
                setDigits(next);
                setError(null);
              }}
              placeholder="0"
              aria-invalid={Boolean(error)}
              aria-describedby={error ? `${amountId}-error` : undefined}
              className="tabular w-full min-w-0 bg-transparent text-base font-extrabold text-grape-ink placeholder:font-bold placeholder:text-ink-muted/60 focus:outline-none"
            />
          </div>
          <div className="mt-1.5 flex gap-1.5">
            {quickAmounts.map((value) => (
              <button
                key={value}
                type="button"
                onClick={() => {
                  setDigits(String(value));
                  setError(null);
                }}
                className="rounded-pill bg-white/80 px-2.5 py-1 text-[10.5px] font-extrabold text-grape-ink transition hover:bg-white"
              >
                {value / 1000}rb
              </button>
            ))}
          </div>
        </div>

        {error ? (
          <p
            id={`${amountId}-error`}
            role="alert"
            className="animate-pop rounded-xl bg-blush/80 px-3 py-2 text-[11.5px] font-extrabold text-rose-ink"
          >
            {error}
          </p>
        ) : null}

        <div>
          <label htmlFor={noteId} className="mb-1 block text-[11px] font-extrabold text-ink-soft">
            Catatan <span className="font-bold text-ink-muted/80">(opsional)</span>
          </label>
          <input
            id={noteId}
            name="note"
            value={note}
            maxLength={80}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Contoh: Nabung bulan ini"
            className="w-full rounded-2xl border-2 border-transparent bg-white px-3.5 py-2.5 text-xs font-semibold text-ink placeholder:font-medium placeholder:text-ink-muted/70 focus:border-grape/40 focus:outline-none"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="flex w-full items-center justify-center gap-1.5 rounded-pill bg-gradient-to-r from-grape to-lilac py-3 text-sm font-extrabold text-white shadow-[0_14px_26px_-16px_rgba(109,63,224,0.9)] transition hover:brightness-105 active:scale-[0.99] disabled:cursor-progress disabled:opacity-80"
        >
          {isPending ? (
            <>
              <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              Menyimpan…
            </>
          ) : (
            <>
              <IconPlus className="size-4" />
              Simpan
            </>
          )}
        </button>
      </form>
    </section>
  );
}
