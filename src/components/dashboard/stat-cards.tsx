"use client";

import {
  IconCalendar,
  IconTarget,
  IconWallet,
} from "@/components/icons";
import { formatRupiah } from "@/lib/format";

type Props = {
  totalSaved: number;
  monthlyDeposit: number;
  goalCount: number;
  activeGoalTitle: string;
  monthlyAverage: number;
};

export function StatCards({
  totalSaved,
  monthlyDeposit,
  goalCount,
  activeGoalTitle,
  monthlyAverage,
}: Props) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
      <Stat
        icon={<IconWallet className="size-4" />}
        label="Total tabungan"
        value={formatRupiah(totalSaved)}
        hint={`+${formatRupiah(monthlyDeposit)} dalam 30 hari terakhir`}
      />
      <Stat
        icon={<IconTarget className="size-4" />}
        label="Target aktif"
        value={`${goalCount} target`}
        hint={activeGoalTitle}
      />
      <Stat
        icon={<IconCalendar className="size-4" />}
        label="Rata-rata menabung"
        value={`${formatRupiah(monthlyAverage)}/bulan`}
        hint="12 bulan terakhir"
      />
    </div>
  );
}

function Stat({
  icon,
  label,
  value,
  hint,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  hint: string;
}) {
  return (
    <div className="min-w-0 rounded-xl border bg-card p-4">
      <div className="flex items-center gap-2">
        <span className="grid size-7 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground">
          {icon}
        </span>
        <p className="truncate text-xs font-medium text-muted-foreground">{label}</p>
      </div>
      <p className="tabular mt-3 truncate text-2xl font-semibold tracking-tight">{value}</p>
      <p className="mt-1 truncate text-xs text-muted-foreground">{hint}</p>
    </div>
  );
}
