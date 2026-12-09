export default function Loading() {
  return (
    <div className="section-container py-16 space-y-8" aria-busy="true" aria-label="Loading content">
      <div className="h-8 w-48 animate-pulse rounded-md bg-surface-elevated" />
      <div className="h-14 max-w-2xl animate-pulse rounded-lg bg-surface-elevated" />
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {[1, 2, 3].map((n) => (
          <div
            key={n}
            className="card-surface h-80 animate-pulse rounded-xl"
          />
        ))}
      </div>
    </div>
  );
}
