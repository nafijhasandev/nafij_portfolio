export default function Loading() {
  return (
    <div className="wrap min-h-[75svh] py-20" role="status">
      <span className="kicker">Loading project…</span>
      <div className="mt-10 grid gap-10 md:grid-cols-2 motion-safe:animate-pulse" aria-hidden="true">
        <div className="space-y-6">
          <div className="h-16 w-4/5 rounded-lg bg-[var(--wash)]" />
          <div className="h-5 rounded-lg bg-[var(--wash)]" />
          <div className="h-5 w-3/5 rounded-lg bg-[var(--wash)]" />
        </div>
        <div className="aspect-video rounded-xl bg-[var(--wash)]" />
      </div>
    </div>
  );
}
