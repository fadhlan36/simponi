"use client";

import Link from "next/link";
import { IconArrowDown, IconArrowRight, IconArrowUp, IconHistory } from "@/components/icons";
import { formatDate, formatRupiah } from "@/lib/format";
import type { Transaction } from "@/lib/types";

export function TransactionHistory({ transactions }: { transactions: Transaction[] }) {
  const recent = transactions.slice(0, 3);

  return (
    <section className="rounded-xl border bg-card p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 text-sm font-medium">
          <IconHistory className="size-4 text-muted-foreground" />
          Riwayat transaksi
        </h2>
        <Link
          href="/dashboard/riwayat"
          className="inline-flex items-center gap-1 text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          Lihat semua
          <IconArrowRight className="size-3.5" />
        </Link>
      </div>

      {recent.length === 0 ? (
        <p className="rounded-lg border border-dashed px-4 py-6 text-center text-xs text-muted-foreground">
          Belum ada transaksi.
        </p>
      ) : (
        <ul className="divide-y">
          {recent.map((tx) => {
            const deposit = tx.type === "deposit";

            return (
              <li key={tx.id} className="flex items-center gap-3 py-3">
                <span
                  aria-hidden="true"
                  className={`grid size-9 shrink-0 place-items-center rounded-md ${
                    deposit
                      ? "bg-accent text-accent-foreground"
                      : "bg-muted text-muted-foreground"
                  }`}
                >
                  {deposit ? <IconArrowUp className="size-4" /> : <IconArrowDown className="size-4" />}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {deposit ? "Setoran" : "Penarikan"}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">
                    {formatDate(tx.createdAt)}
                    {tx.note ? ` · ${tx.note}` : ""}
                  </p>
                </div>

                <p
                  className={`tabular shrink-0 text-sm font-medium ${
                    deposit ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {deposit ? "+" : "−"}
                  {formatRupiah(tx.amount)}
                </p>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
