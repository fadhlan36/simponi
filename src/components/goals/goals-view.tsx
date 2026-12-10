"use client";

import { useEffect, useState, useTransition } from "react";
import {
  deleteGoal,
  saveGoal,
  type GoalInput,
  type GoalResult,
} from "@/app/dashboard/target/actions";
import { ChibiGirl } from "@/components/characters";
import { ConfirmDialog } from "@/components/goals/confirm-dialog";
import { GoalCard } from "@/components/goals/goal-card";
import { GoalFormDialog } from "@/components/goals/goal-form-dialog";
import { IconCheck, IconPlus } from "@/components/icons";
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
    setToast(input.id ? "Target diperbarui." : "Target baru dibuat!");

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
    <div className="space-y-4 sm:space-y-5">
      <header className="relative overflow-hidden rounded-[1.75rem] border border-grape/10 bg-gradient-to-br from-[#EFE8FF] via-[#F8F0FF] to-[#FFE6F3] p-5 shadow-soft sm:p-6">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-8 right-10 size-24 rounded-full bg-white/50 blur-2xl" />
          <span className="absolute top-5 right-6 text-lg opacity-70">✨</span>
        </div>

        <div className="relative flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[10px] font-extrabold tracking-[0.2em] text-ink-muted uppercase">
              Simponi
            </p>
            <h1 className="mt-1 font-display text-2xl font-extrabold text-grape-ink sm:text-3xl">
              Target Saya
            </h1>
            <p className="mt-1 text-sm font-semibold text-ink-soft">
              {goals.length > 0
                ? `${goals.length} target · ${formatRupiah(totalSaved)} terkumpul dari ${formatRupiah(totalTarget)}`
                : "Belum ada target. Yuk mulai satu impian!"}
            </p>
          </div>

          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1.5 rounded-pill bg-gradient-to-r from-grape to-lilac px-5 py-2.5 text-xs font-extrabold text-white shadow-[0_14px_26px_-16px_rgba(109,63,224,0.9)] transition hover:brightness-105 active:scale-[0.99]"
          >
            <IconPlus className="size-4" />
            Target Baru
          </button>
        </div>

        {isDemo ? (
          <p className="relative mt-4 rounded-2xl border border-dashed border-grape/30 bg-white/60 px-3.5 py-2 text-[11px] font-bold text-grape-ink">
            Mode demo — perubahan di sini tidak tersimpan permanen.
          </p>
        ) : null}
      </header>

      {goals.length === 0 ? (
        <section className="rounded-[1.75rem] border border-dashed border-grape/25 bg-white/70 px-6 py-10 text-center">
          <ChibiGirl className="mx-auto w-[132px] animate-float-slow" />
          <h2 className="mt-3 font-display text-lg font-extrabold text-grape-ink">
            Belum ada target tabungan
          </h2>
          <p className="mx-auto mt-1.5 max-w-sm text-sm font-semibold text-ink-soft">
            Tentukan impianmu — kamera, laptop, atau liburan — lalu Poni bantu jaga
            progresnya.
          </p>
          <button
            type="button"
            onClick={openCreate}
            className="mt-5 inline-flex items-center gap-1.5 rounded-pill bg-gradient-to-r from-grape to-lilac px-5 py-2.5 text-xs font-extrabold text-white shadow-[0_14px_26px_-16px_rgba(109,63,224,0.9)] transition hover:brightness-105"
          >
            <IconPlus className="size-4" />
            Buat Target Pertama
          </button>
        </section>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {goals.map((goal, index) => (
            <li key={goal.id} className="min-w-0">
              <GoalCard
                goal={goal}
                index={index}
                onEdit={openEdit}
                onDelete={openDelete}
              />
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
          <p className="animate-pop flex items-center gap-2 rounded-pill bg-grape-ink px-4 py-2.5 text-xs font-extrabold text-white shadow-float">
            <span className="grid size-5 place-items-center rounded-full bg-mint-deep">
              <IconCheck className="size-3" />
            </span>
            {toast}
          </p>
        ) : null}
      </div>
    </div>
  );
}
