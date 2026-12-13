import { Link } from "@tanstack/react-router";

export function RoutePlaceholder({ title }: { title: string }) {
  return (
    <main className="grid min-h-screen place-items-center bg-background px-5 text-foreground">
      <section className="max-w-md rounded-2xl border border-border bg-card p-8 text-center shadow-sm">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">ProjectLedger demo</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">This screen is not complete yet. The shared demo workspace is being prepared.</p>
        <Link className="mt-6 inline-flex rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground" to="/">Return to dashboard</Link>
      </section>
    </main>
  );
}