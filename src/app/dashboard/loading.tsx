export default function DashboardLoading() {
  return (
    <div aria-busy="true" className="space-y-4 sm:space-y-5">
      <div className="h-[13.5rem] animate-pulse rounded-[2rem] bg-white/70" />

      <div className="-mt-20 grid gap-4 px-1 sm:-mt-24 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div
            key={item}
            className="h-[7.5rem] animate-pulse rounded-[1.6rem] bg-white/70"
          />
        ))}
      </div>

      <div className="h-[19rem] animate-pulse rounded-[1.75rem] bg-white/60" />

      <div className="grid gap-4 sm:gap-5 xl:grid-cols-[1.45fr_1fr]">
        <div className="h-[18rem] animate-pulse rounded-[1.6rem] bg-white/60" />
        <div className="h-[18rem] animate-pulse rounded-[1.6rem] bg-white/60" />
      </div>

      <p role="status" className="sr-only">
        Memuat halaman…
      </p>
    </div>
  );
}
