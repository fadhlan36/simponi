"use client";

import { useEffect, useState, useTransition } from "react";
import {
  deleteGoal,
  saveGoal,
  type GoalInput,
  type GoalResult,
} from "@/app/dashboard/target/actions";
import { PoniMascot } from "@/components/characters";
import { GoalCard } from "@/components/goals/goal-card";
import { GoalFormDialog } from "@/components/goals/goal-form-dialog";
import { IconCheck, IconPlus } from "@/components/icons";
import { ConfirmDialog } from "@/components/ui/confirm-dialog";
import { formatRupiah } from "@/lib/format";
import type { Goal } from "@/lib/types";

type Props = {
  initialGoals: Goal[];
  isDemo: boolean;
};

export function GoalsView({ initialGoals, isDemo }: Props) {
  const [goals, setGoals] = useState(initialGoals);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState<Goal | null>(null);
  const [deleting, setDeleting] = useState<Goal | null>(null);
  const [deleteError, setDeleteError] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [isDeleting, startDelete] = useTransition();

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const totalSaved = goals.reduce((sum, goal) => sum + goal.savedAmount, 0);

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(goal: Goal) {
    setEditing(goal);
    setFormOpen(true);
  }

  function openDelete(goal: Goal) {
    setDeleteError(null);
    setDeleting(goal);
  }

  async function handleSave(input: GoalInput): Promise<GoalResult> {
    const result = await saveGoal(input);
    if (!result.ok || !result.goal) return result;

    const savedGoal = result.goal;
    setGoals((previous) =>
      input.id
        ? previous.map((goal) => (goal.id === input.id ? savedGoal : goal))
        : [...previous, savedGoal],
    );
    setToast(input.id ? "Target diperbarui." : "Target baru dibuat.");

    return result;
  }

  function handleConfirmDelete() {
    if (!deleting || isDeleting) return;
    const target = deleting;

    startDelete(async () => {
      const result = await deleteGoal(target.id);
      if (!result.ok) {
        setDeleteError(result.error ?? "Gagal menghapus target. Coba lagi ya.");
        return;
      }

      setGoals((previous) => previous.filter((goal) => goal.id !== target.id));
      setDeleting(null);
      setToast(`Target “${target.title}” dihapus.`);
    });
  }

  return (
    <div className="space-y-3 sm:space-y-4">
      <header className="rounded-xl border bg-card p-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-xs font-medium text-muted-foreground">Simponi</p>
            <h1 className="mt-1 text-2xl font-semibold tracking-tight">Target saya</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              {goals.length > 0
                ? `${goals.length} target · ${formatRupiah(totalSaved)} terkumpul dari ${formatRupiah(totalTarget)}`
                : "Belum ada target."}
            </p>
          </div>

          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <IconPlus className="size-4" />
            Target baru
          </button>
        </div>

        {isDemo ? (
          <p className="mt-4 rounded-lg border border-dashed px-3 py-2 text-xs text-muted-foreground">
            Mode demo — perubahan di sini tidak tersimpan permanen.
          </p>
        ) : null}
      </header>

      {goals.length === 0 ? (
        <section className="rounded-xl border border-dashed bg-card px-6 py-10 text-center">
          <PoniMascot className="mx-auto w-[120px]" />
          <h2 className="mt-3 text-base font-medium">Belum ada target tabungan</h2>
          <p className="mx-auto mt-1 max-w-sm text-sm text-muted-foreground">
            Tentukan impianmu — kamera, laptop, atau liburan — lalu Poni bantu jaga
            progresnya.
          </p>
          <button
            type="button"
            onClick={openCreate}
            className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            <IconPlus className="size-4" />
            Buat target pertama
          </button>
        </section>
      ) : (
        <ul className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          {goals.map((goal, index) => (
            <li key={goal.id} className="min-w-0">
              <GoalCard goal={goal} index={index} onEdit={openEdit} onDelete={openDelete} />
            </li>
          ))}
        </ul>
      )}

      {formOpen ? (
        <GoalFormDialog
          goal={editing}
          onClose={() => setFormOpen(false)}
          onSave={handleSave}
        />
      ) : null}

      <ConfirmDialog
        open={deleting !== null}
        title="Hapus target ini?"
        description={
          deleting
            ? `“${deleting.title}” akan dihapus permanen. Transaksi lamanya tetap tersimpan di riwayat, tapi tidak lagi terhubung ke target.`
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
        onConfirm={handleConfirmDelete}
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
