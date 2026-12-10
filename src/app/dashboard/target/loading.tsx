export default function TargetLoading() {
  return (
    <div aria-busy="true" className="space-y-4 sm:space-y-5">
      <div className="h-[8.5rem] animate-pulse rounded-[1.75rem] bg-white/70" />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className="h-[10.5rem] animate-pulse rounded-[1.6rem] bg-white/70"
          />
        ))}
      </div>

      <p role="status" className="sr-only">
        Memuat target…
      </p>
    </div>
  );
}
