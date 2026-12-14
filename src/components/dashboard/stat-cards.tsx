"use client";

import { IconCalendar, IconTarget, IconWallet } from "@/components/icons";
import { formatRupiah } from "@/lib/format";

type Props = {
  totalSaved: number;
  goalCount: number;
  monthlyAverage: number;
};

export function StatCards({ totalSaved, goalCount, monthlyAverage }: Props) {
  return (
    <section aria-label="Ringkasan tabungan">
      <dl className="grid grid-cols-3 gap-2 sm:gap-3">
        <Stat
          icon={<IconWallet className="size-3.5 sm:size-4" />}
          label="Total tabungan"
          value={formatRupiah(totalSaved)}
        />
        <Stat
          icon={<IconTarget className="size-3.5 sm:size-4" />}
          label="Target aktif"
          value={`${goalCount} target`}
        />
        <Stat
          icon={<IconCalendar className="size-3.5 sm:size-4" />}
          label="Rata-rata/bulan"
          value={formatRupiah(monthlyAverage)}
        />
      </dl>
    </section>
  );
}

function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-0 rounded-xl border bg-card px-2.5 py-2.5 sm:px-4 sm:py-3">
      <dt className="text-[11px] font-medium text-muted-foreground">
        <span className="mb-1.5 grid size-6 place-items-center rounded-md bg-accent text-accent-foreground sm:size-7">
          {icon}
        </span>
        <span className="block truncate">{label}</span>
      </dt>
      <dd className="tabular mt-0.5 truncate text-[13px] font-semibold tracking-tight sm:text-lg">
        {value}
      </dd>
    </div>
  );
}
