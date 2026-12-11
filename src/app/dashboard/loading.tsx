export default function DashboardLoading() {
  return (
    <div aria-busy="true" className="space-y-3 sm:space-y-4">
      <div className="h-[6.5rem] animate-pulse rounded-xl bg-muted" />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-[6.5rem] animate-pulse rounded-xl bg-muted" />
        ))}
      </div>

      <div className="h-[16rem] animate-pulse rounded-xl bg-muted" />

      <div className="grid gap-3 sm:gap-4 xl:grid-cols-[1.6fr_1fr]">
        <div className="h-[15rem] animate-pulse rounded-xl bg-muted" />
        <div className="h-[15rem] animate-pulse rounded-xl bg-muted" />
      </div>

      <p role="status" className="sr-only">
        Memuat halaman…
      </p>
    </div>
  );
}
