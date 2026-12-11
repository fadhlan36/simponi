export default function HistoryLoading() {
  return (
    <div aria-busy="true" className="space-y-3 sm:space-y-4">
      <div className="h-[7.5rem] animate-pulse rounded-xl bg-muted" />
      <div className="h-[4rem] animate-pulse rounded-xl bg-muted" />

      <div className="rounded-xl border bg-card p-4">
        <div className="mb-3 h-3 w-24 animate-pulse rounded-full bg-muted" />
        {[0, 1, 2, 3, 4].map((item) => (
          <div key={item} className="flex items-center gap-3 py-3">
            <div className="size-9 animate-pulse rounded-md bg-muted" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-1/2 animate-pulse rounded-full bg-muted" />
              <div className="h-2.5 w-1/3 animate-pulse rounded-full bg-muted" />
            </div>
            <div className="h-3 w-20 animate-pulse rounded-full bg-muted" />
          </div>
        ))}
      </div>

      <p role="status" className="sr-only">
        Memuat riwayat…
      </p>
    </div>
  );
}
