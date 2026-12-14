"use client";

import { useId, useState, useTransition } from "react";
import { IconArrowDown, IconArrowUp, IconClose, IconPlus } from "@/components/icons";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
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
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        <IconPlus className="size-4" />
        Tambah transaksi
      </button>
    );
  }

  return (
    <section className="rounded-xl border bg-card p-4">
      <div className="mb-3 flex items-start justify-between gap-2">
        <div className="min-w-0">
          <h2 className="flex items-center gap-2 text-sm font-medium">
            <IconPlus className="size-4 text-muted-foreground" />
            Tambah transaksi
          </h2>
          <p className="truncate text-xs text-muted-foreground">
            {selected
              ? `${type === "deposit" ? "Masuk ke" : "Diambil dari"} ${selected.title}`
              : "Belum ada target"}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setOpen(false)}
          aria-label="Tutup panel tambah transaksi"
          className="grid size-7 shrink-0 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <IconClose className="size-4" />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-muted p-1">
          <button
            type="button"
            onClick={() => setType("deposit")}
            aria-pressed={type === "deposit"}
            className={`flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs transition-colors ${
              type === "deposit"
                ? "bg-card font-medium shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <IconArrowUp className="size-3.5" />
            Setor
          </button>
          <button
            type="button"
            onClick={() => setType("withdraw")}
            aria-pressed={type === "withdraw"}
            className={`flex items-center justify-center gap-1.5 rounded-md py-1.5 text-xs transition-colors ${
              type === "withdraw"
                ? "bg-card font-medium shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <IconArrowDown className="size-3.5" />
            Tarik
          </button>
        </div>

        {goals.length > 1 ? (
          <div>
            <p className="mb-1 text-xs text-muted-foreground">Target</p>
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
                  className={`flex max-w-full items-center gap-1.5 rounded-md border px-2 py-1 text-xs transition-colors ${
                    selected?.id === goal.id
                      ? "border-primary bg-accent font-medium text-accent-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <span aria-hidden="true">{goal.emoji}</span>
                  <span className="max-w-[8rem] truncate">{goal.title}</span>
                </button>
              ))}
            </div>
          </div>
        ) : null}

        <div>
          <Label htmlFor={amountId} className="mb-1 text-xs text-muted-foreground">
            Nominal
          </Label>
          <div className="flex items-center gap-2 rounded-lg border bg-background px-3 focus-within:ring-2 focus-within:ring-ring/30">
            <span className="text-sm text-muted-foreground">Rp</span>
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
              className="tabular h-10 w-full min-w-0 bg-transparent text-base font-medium outline-none placeholder:text-muted-foreground/60"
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
                className="rounded-md border px-2 py-1 text-[11px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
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
            className="rounded-md border border-input bg-muted px-3 py-2 text-xs font-medium"
          >
            {error}
          </p>
        ) : null}

        <div>
          <Label htmlFor={noteId} className="mb-1 text-xs text-muted-foreground">
            Catatan (opsional)
          </Label>
          <Input
            id={noteId}
            name="note"
            value={note}
            maxLength={80}
            onChange={(event) => setNote(event.target.value)}
            placeholder="Contoh: Nabung bulan ini"
            className="h-10"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-primary py-2.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-progress disabled:opacity-60"
        >
          {isPending ? (
            <span className="size-4 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
          ) : (
            <IconPlus className="size-4" />
          )}
          Simpan
        </button>
      </form>
    </section>
  );
}
