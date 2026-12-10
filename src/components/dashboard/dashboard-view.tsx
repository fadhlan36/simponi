"use client";

import { useEffect, useMemo, useState } from "react";
import { createTransaction, type ActionResult } from "@/app/dashboard/actions";
import { AddTransaction, type NewTransaction } from "@/components/dashboard/add-transaction";
import { GoalHero } from "@/components/dashboard/goal-hero";
import { OtherGoals } from "@/components/dashboard/other-goals";
import { ProgressChart } from "@/components/dashboard/progress-chart";
import { StatCards } from "@/components/dashboard/stat-cards";
import { Topbar } from "@/components/dashboard/topbar";
import { TransactionHistory } from "@/components/dashboard/transaction-history";
import { IconCheck } from "@/components/icons";
import { formatRupiah } from "@/lib/format";
import type { DashboardData, Transaction } from "@/lib/types";

export function DashboardView({ data }: { data: DashboardData }) {
  const [goals, setGoals] = useState(data.goals);
  const [transactions, setTransactions] = useState(data.transactions);
  const [monthly, setMonthly] = useState({
    deposit: data.monthlyDeposit,
    average: data.monthlyAverage,
  });
  const [toast, setToast] = useState<string | null>(null);

  const activeGoalId = data.activeGoalId;
  const activeGoal = useMemo(
    () => goals.find((goal) => goal.id === activeGoalId) ?? goals[0] ?? null,
    [goals, activeGoalId],
  );

  const totalSaved = goals.reduce((sum, goal) => sum + goal.savedAmount, 0);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3600);
    return () => clearTimeout(timer);
  }, [toast]);

  async function handleSave(payload: NewTransaction): Promise<ActionResult> {
    if (!activeGoal) {
      return { ok: false, error: "Tambahkan target dulu sebelum menabung." };
    }

    const result = await createTransaction({
      goalId: activeGoal.id,
      type: payload.type,
      amount: payload.amount,
      note: payload.note,
    });

    if (!result.ok) return result;

    const entry: Transaction = {
      id: `tx-${Date.now()}`,
      goalId: activeGoal.id,
      type: payload.type,
      amount: payload.amount,
      note: payload.note.length ? payload.note : null,
      createdAt: new Date().toISOString(),
    };

    setTransactions((previous) => [entry, ...previous]);
    setGoals((previous) =>
      previous.map((goal) =>
        goal.id === activeGoal.id
          ? {
              ...goal,
              savedAmount: Math.max(
                0,
                goal.savedAmount + (payload.type === "deposit" ? payload.amount : -payload.amount),
              ),
            }
          : goal,
      ),
    );

    if (payload.type === "deposit") {
      setMonthly((previous) => ({
        deposit: previous.deposit + payload.amount,
        average: previous.average + Math.round(payload.amount / 12),
      }));
    }

    setToast(
      payload.type === "deposit"
        ? `Yeay! Poni senang, ${formatRupiah(payload.amount)} berhasil ditabung.`
        : `${formatRupiah(payload.amount)} ditarik dari tabungan.`,
    );

    return { ok: true };
  }

  return (
    <div className="space-y-4 sm:space-y-5">
      <Topbar profile={data.profile} isDemo={data.isDemo} />

      <div className="relative z-10 -mt-20 sm:-mt-24">
        <StatCards
          totalSaved={totalSaved}
          monthlyDeposit={monthly.deposit}
          goalCount={goals.length}
          activeGoalTitle={activeGoal?.title ?? "Belum ada target"}
          monthlyAverage={monthly.average}
        />
      </div>

      <GoalHero goal={activeGoal} />

      <div className="grid items-start gap-4 sm:gap-5 xl:grid-cols-[1.45fr_1fr]">
        <div className="min-w-0 space-y-4 sm:space-y-5">
          <ProgressChart goal={activeGoal} transactions={transactions} />
          <TransactionHistory transactions={transactions} />
        </div>

        <div className="min-w-0 space-y-4 sm:space-y-5">
          <OtherGoals goals={goals} activeGoalId={activeGoalId} />
          {activeGoal ? (
            <AddTransaction
              goalTitle={activeGoal.title}
              savedAmount={activeGoal.savedAmount}
              onSave={handleSave}
            />
          ) : null}
        </div>
      </div>

      <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-20 z-50 flex justify-center px-4 lg:bottom-6">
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
