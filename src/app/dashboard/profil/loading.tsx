export default function ProfileLoading() {
  return (
    <div aria-busy="true" className="space-y-3 sm:space-y-4">
      <div className="h-[9rem] animate-pulse rounded-xl bg-muted" />

      <div className="grid gap-3 sm:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div key={item} className="h-[4.75rem] animate-pulse rounded-xl bg-muted" />
        ))}
      </div>

      <div className="h-[14rem] animate-pulse rounded-xl bg-muted" />

      <p role="status" className="sr-only">
        Memuat profil…
      </p>
    </div>
  );
}
