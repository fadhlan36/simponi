export default function TargetLoading() {
  return (
    <div aria-busy="true" className="space-y-3 sm:space-y-4">
      <div className="h-[8rem] animate-pulse rounded-xl bg-muted" />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {[0, 1, 2, 3, 4, 5].map((item) => (
          <div key={item} className="h-[9.5rem] animate-pulse rounded-xl bg-muted" />
        ))}
      </div>

      <p role="status" className="sr-only">
        Memuat target…
      </p>
    </div>
  );
}
