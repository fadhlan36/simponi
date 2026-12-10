"use client";

import Link from "next/link";
import { IconArrowDown, IconArrowRight, IconArrowUp, IconHistory } from "@/components/icons";
import { formatDate, formatRupiah } from "@/lib/format";
import type { Transaction } from "@/lib/types";

export function TransactionHistory({ transactions }: { transactions: Transaction[] }) {
  const recent = transactions.slice(0, 3);

  return (
    <section className="rounded-[1.6rem] border border-grape/10 bg-white p-4 shadow-soft sm:p-5">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-display text-base font-extrabold text-grape-ink sm:text-lg">
          <span aria-hidden="true" className="text-grape">
            <IconHistory className="size-5" />
          </span>
          Riwayat Transaksi
        </h2>
        <Link
          href="/dashboard/riwayat"
          className="group inline-flex items-center gap-1 text-[11.5px] font-extrabold text-grape hover:text-grape-deep"
        >
          Lihat Semua
          <IconArrowRight className="size-3.5 transition group-hover:translate-x-0.5" />
        </Link>
      </div>

      {recent.length === 0 ? (
        <p className="rounded-2xl bg-cream-deep/50 px-4 py-6 text-center text-xs font-bold text-ink-muted">
          Belum ada transaksi. Yuk mulai menabung hari ini!
        </p>
      ) : (
        <ul className="divide-y divide-lavender">
          {recent.map((tx) => {
            const deposit = tx.type === "deposit";
            return (
              <li key={tx.id} className="flex items-center gap-3 py-3">
                <span
                  aria-hidden="true"
                  className={`grid size-11 shrink-0 place-items-center rounded-full ${
                    deposit ? "bg-mint text-mint-ink" : "bg-blush text-rose-ink"
                  }`}
                >
                  {deposit ? <IconArrowUp className="size-5" /> : <IconArrowDown className="size-5" />}
                </span>

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-extrabold text-grape-ink">
                    {deposit ? "Menambahkan tabungan" : "Menarik tabungan"}
                  </p>
                  <p className="truncate text-[11px] font-bold text-ink-muted">
                    {formatDate(tx.createdAt)}
                    {tx.note ? (
                      <>
                        <span aria-hidden="true"> • </span>
                        Catatan: {tx.note}
                      </>
                    ) : null}
                  </p>
                </div>

                <p
                  className={`tabular shrink-0 text-sm font-extrabold sm:text-base ${
                    deposit ? "text-mint-ink" : "text-rose-ink"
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
