"use client";

import { useEffect, useId, useRef, useState, useTransition } from "react";
import type { GoalInput, GoalResult } from "@/app/dashboard/target/actions";
import { IconClose, IconSparkle } from "@/components/icons";
import { formatNumber } from "@/lib/format";
import type { Goal } from "@/lib/types";

const emojis = [
  "📷", "🎧", "🌴", "💻", "📱", "🎮",
  "🏠", "🚗", "💍", "🎓", "✈️", "⌚",
  "🐱", "🎸", "🛵", "🎁",
];

type Props = {
  goal?: Goal | null;
  onClose: () => void;
  onSave: (input: GoalInput) => Promise<GoalResult>;
};

export function GoalFormDialog({ goal, onClose, onSave }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const targetId = useId();
  const savedId = useId();
  const deadlineId = useId();

  const [title, setTitle] = useState(goal?.title ?? "");
  const [emoji, setEmoji] = useState(goal?.emoji ?? "📷");
  const [targetDigits, setTargetDigits] = useState(
    goal?.targetAmount ? String(goal.targetAmount) : "",
  );
  const [savedDigits, setSavedDigits] = useState(
    goal?.savedAmount ? String(goal.savedAmount) : "",
  );
  const [deadline, setDeadline] = useState(goal?.deadline?.slice(0, 10) ?? "");
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    ref.current?.showModal();
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!title.trim()) {
      setError("Nama target wajib diisi.");
      return;
    }

    const targetAmount = Number(targetDigits || 0);
    if (!targetAmount) {
      setError("Target tabungan harus lebih dari 0.");
      return;
    }

    const savedAmount = Number(savedDigits || 0);
    if (savedAmount > 0 && !goal && targetAmount < savedAmount) {
      setError("Dana terkumpul tidak boleh melebihi target.");
      return;
    }

    setError(null);
    startTransition(async () => {
      const result = await onSave({
        id: goal?.id,
        title: title.trim(),
        emoji,
        targetAmount,
        savedAmount,
        deadline: deadline || null,
      });

      if (!result.ok) {
        setError(result.error ?? "Gagal menyimpan. Coba lagi ya.");
        return;
      }

      ref.current?.close();
    });
  }

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === ref.current) ref.current?.close();
      }}
      aria-labelledby={titleId}
      className="m-auto w-[min(94vw,28rem)]"
    >
      <div className="animate-pop max-h-[88dvh] overflow-y-auto rounded-[1.75rem] border border-grape/10 bg-white p-5 shadow-float sm:p-6">
        <div className="mb-4 flex items-start justify-between gap-3">
          <div>
            <h2 id={titleId} className="font-display text-xl font-extrabold text-grape-ink">
              {goal ? "Edit Target" : "Target Baru"}
            </h2>
            <p className="mt-0.5 text-xs font-semibold text-ink-soft">
              {goal ? "Perbarui detail impianmu." : "Tentukan impian yang mau kamu kejar."}
            </p>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Tutup dialog"
            className="grid size-9 shrink-0 place-items-center rounded-full text-ink-muted transition hover:bg-lavender hover:text-grape-ink"
          >
            <IconClose className="size-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <label
              htmlFor={titleId + "-input"}
              className="mb-1 block text-[11px] font-extrabold text-ink-soft"
            >
              Nama target
            </label>
            <input
              id={titleId + "-input"}
              name="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={60}
              placeholder="Contoh: Tabungan Kamera"
              className="w-full rounded-2xl border-2 border-transparent bg-cream-deep/70 px-3.5 py-2.5 text-sm font-semibold text-ink placeholder:font-medium placeholder:text-ink-muted/70 focus:border-grape/40 focus:bg-white focus:outline-none"
            />
          </div>

          <fieldset>
            <legend className="mb-1.5 block text-[11px] font-extrabold text-ink-soft">
              Ikon
            </legend>
            <div className="flex flex-wrap gap-1.5">
              {emojis.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setEmoji(item)}
                  aria-label={`Pilih ikon ${item}`}
                  aria-pressed={emoji === item}
                  className={`grid size-9 place-items-center rounded-xl text-lg transition ${
                    emoji === item
                      ? "bg-lavender ring-2 ring-grape"
                      : "bg-cream-deep/60 hover:bg-lavender/60"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label
                htmlFor={targetId}
                className="mb-1 block text-[11px] font-extrabold text-ink-soft"
              >
                Target tabungan
              </label>
              <div className="flex items-center gap-1.5 rounded-2xl border-2 border-transparent bg-cream-deep/70 px-3 py-2.5 focus-within:border-grape/40 focus-within:bg-white">
                <span className="text-xs font-extrabold text-ink-muted">Rp</span>
                <input
                  id={targetId}
                  name="target"
                  inputMode="numeric"
                  value={targetDigits ? formatNumber(Number(targetDigits)) : ""}
                  onChange={(event) => {
                    setTargetDigits(event.target.value.replace(/\D/g, "").slice(0, 12));
                    setError(null);
                  }}
                  placeholder="0"
                  className="tabular w-full min-w-0 bg-transparent text-sm font-extrabold text-grape-ink placeholder:text-ink-muted/60 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor={savedId}
                className="mb-1 block text-[11px] font-extrabold text-ink-soft"
              >
                Dana terkumpul
              </label>
              <div className="flex items-center gap-1.5 rounded-2xl border-2 border-transparent bg-cream-deep/70 px-3 py-2.5 focus-within:border-grape/40 focus-within:bg-white">
                <span className="text-xs font-extrabold text-ink-muted">Rp</span>
                <input
                  id={savedId}
                  name="saved"
                  inputMode="numeric"
                  value={savedDigits ? formatNumber(Number(savedDigits)) : ""}
                  onChange={(event) => {
                    setSavedDigits(event.target.value.replace(/\D/g, "").slice(0, 12));
                    setError(null);
                  }}
                  placeholder="0"
                  className="tabular w-full min-w-0 bg-transparent text-sm font-extrabold text-grape-ink placeholder:text-ink-muted/60 focus:outline-none"
                />
              </div>
            </div>
          </div>
          <p className="-mt-2 text-[10.5px] font-bold text-ink-muted">
            Isi “Dana terkumpul” kalau target ini sudah punya tabungan sebelumnya.
          </p>

          <div>
            <label
              htmlFor={deadlineId}
              className="mb-1 block text-[11px] font-extrabold text-ink-soft"
            >
              Tenggat <span className="font-bold text-ink-muted/80">(opsional)</span>
            </label>
            <input
              id={deadlineId}
              name="deadline"
              type="date"
              value={deadline}
              onChange={(event) => setDeadline(event.target.value)}
              className="w-full rounded-2xl border-2 border-transparent bg-cream-deep/70 px-3.5 py-2.5 text-sm font-semibold text-ink focus:border-grape/40 focus:bg-white focus:outline-none"
            />
          </div>

          {error ? (
            <p
              role="alert"
              className="animate-pop rounded-xl bg-blush/80 px-3 py-2 text-[11.5px] font-extrabold text-rose-ink"
            >
              {error}
            </p>
          ) : null}

          <div className="flex gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => ref.current?.close()}
              className="flex-1 rounded-pill bg-lavender/70 py-2.5 text-sm font-extrabold text-grape-ink transition hover:bg-lavender"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isPending}
              className="flex flex-[1.4] items-center justify-center gap-1.5 rounded-pill bg-gradient-to-r from-grape to-lilac py-2.5 text-sm font-extrabold text-white shadow-[0_14px_26px_-16px_rgba(109,63,224,0.9)] transition hover:brightness-105 disabled:cursor-progress disabled:opacity-80"
            >
              {isPending ? (
                <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
              ) : (
                <IconSparkle className="size-4" />
              )}
              {goal ? "Simpan Perubahan" : "Buat Target"}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
}
