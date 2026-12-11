export default function HistoryLoading() {
  return (
    <div aria-busy="true" className="space-y-4 sm:space-y-5">
      <div className="h-[8.5rem] animate-pulse rounded-[1.75rem] bg-white/70" />
      <div className="h-[4.5rem] animate-pulse rounded-[1.6rem] bg-white/70" />

      <div className="rounded-[1.6rem] border border-grape/10 bg-white p-4 shadow-soft sm:p-5">
        <div className="mb-3 h-3 w-28 animate-pulse rounded-full bg-cream-deep" />
        {[0, 1, 2, 3, 4].map((item) => (
          <div key={item} className="flex items-center gap-3 py-3">
            <div className="size-10 animate-pulse rounded-full bg-cream-deep" />
            <div className="flex-1 space-y-2">
              <div className="h-3 w-1/2 animate-pulse rounded-full bg-cream-deep" />
              <div className="h-2.5 w-1/3 animate-pulse rounded-full bg-cream-deep/70" />
            </div>
            <div className="h-3 w-20 animate-pulse rounded-full bg-cream-deep" />
          </div>
        ))}
      </div>

      <p role="status" className="sr-only">
        Memuat riwayat…
      </p>
    </div>
  );
}
