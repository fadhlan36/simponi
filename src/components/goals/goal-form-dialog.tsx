"use client";

import { useId, useState, useTransition } from "react";
import type { GoalInput, GoalResult } from "@/app/dashboard/target/actions";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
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

      onClose();
    });
  }

  return (
    <Dialog open onOpenChange={(next) => !next && onClose()}>
      <DialogContent className="max-h-[90dvh] overflow-y-auto sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-base font-medium">
            {goal ? "Edit target" : "Target baru"}
          </DialogTitle>
          <DialogDescription>
            {goal ? "Perbarui detail impianmu." : "Tentukan impian yang mau kamu kejar."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div>
            <Label htmlFor={titleId} className="mb-1.5 text-xs text-muted-foreground">
              Nama target
            </Label>
            <Input
              id={titleId}
              name="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={60}
              placeholder="Contoh: Tabungan Kamera"
              className="h-10"
            />
          </div>

          <fieldset>
            <legend className="mb-1.5 text-xs text-muted-foreground">Ikon</legend>
            <div className="flex flex-wrap gap-1.5">
              {emojis.map((item) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => setEmoji(item)}
                  aria-label={`Pilih ikon ${item}`}
                  aria-pressed={emoji === item}
                  className={`grid size-8 place-items-center rounded-md border text-base transition-colors ${
                    emoji === item
                      ? "border-primary bg-accent"
                      : "hover:bg-muted"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </fieldset>

          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <Label htmlFor={targetId} className="mb-1.5 text-xs text-muted-foreground">
                Target tabungan
              </Label>
              <div className="flex items-center gap-1.5 rounded-lg border bg-background px-3 focus-within:ring-2 focus-within:ring-ring/30">
                <span className="text-xs text-muted-foreground">Rp</span>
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
                  className="tabular h-10 w-full min-w-0 bg-transparent text-sm font-medium outline-none placeholder:text-muted-foreground/60"
                />
              </div>
            </div>

            <div>
              <Label htmlFor={savedId} className="mb-1.5 text-xs text-muted-foreground">
                Dana terkumpul
              </Label>
              <div className="flex items-center gap-1.5 rounded-lg border bg-background px-3 focus-within:ring-2 focus-within:ring-ring/30">
                <span className="text-xs text-muted-foreground">Rp</span>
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
                  className="tabular h-10 w-full min-w-0 bg-transparent text-sm font-medium outline-none placeholder:text-muted-foreground/60"
                />
              </div>
            </div>
          </div>
          <p className="-mt-2 text-xs text-muted-foreground">
            Isi “Dana terkumpul” kalau target ini sudah punya tabungan sebelumnya.
          </p>

          <div>
            <Label htmlFor={deadlineId} className="mb-1.5 text-xs text-muted-foreground">
              Tenggat (opsional)
            </Label>
            <Input
              id={deadlineId}
              name="deadline"
              type="date"
              value={deadline}
              onChange={(event) => setDeadline(event.target.value)}
              className="h-10"
            />
          </div>

          {error ? (
            <p role="alert" className="rounded-md border bg-muted px-3 py-2 text-xs font-medium">
              {error}
            </p>
          ) : null}

          <DialogFooter className="-mx-4 -mb-4">
            <Button type="button" variant="outline" onClick={onClose}>
              Batal
            </Button>
            <Button type="submit" disabled={isPending}>
              {isPending ? (
                <span className="size-3.5 animate-spin rounded-full border-2 border-primary-foreground/30 border-t-primary-foreground" />
              ) : null}
              {goal ? "Simpan perubahan" : "Buat target"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
