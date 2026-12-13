import type { ReactNode } from "react";
import { ArrowDownRight, ArrowUpRight, CircleAlert, CircleCheck, Info, Minus } from "lucide-react";
import type { EntryStatus } from "@/lib/ledger-data";

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-7 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-end sm:justify-between">
      <div className="min-w-0">
        {eyebrow && <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-primary">{eyebrow}</p>}
        <h1 className="text-[27px] font-semibold leading-tight tracking-[-0.045em] sm:text-[32px]">{title}</h1>
        {description && <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Surface({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-2xl border border-border bg-card shadow-sm ${className}`}>{children}</section>;
}

export function SurfaceHeading({ title, subtitle, action }: { title: string; subtitle?: string; action?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-3 border-b border-border/70 px-5 py-4 sm:px-6">
      <div>
        <h2 className="text-sm font-semibold tracking-[-0.02em]">{title}</h2>
        {subtitle && <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      {action}
    </div>
  );
}

const statusInfo: Record<EntryStatus, { label: string; style: string; icon: typeof CircleCheck }> = {
  suggested: { label: "Suggested", style: "bg-warning/10 text-warning", icon: Info },
  confirmed: { label: "Confirmed", style: "bg-success/10 text-success", icon: CircleCheck },
  "wrong-account": { label: "Wrong account", style: "bg-danger/10 text-danger", icon: CircleAlert },
  "amount-mismatch": { label: "Amount mismatch", style: "bg-danger/10 text-danger", icon: CircleAlert },
  unmatched: { label: "Unmatched", style: "bg-warning/10 text-warning", icon: Info },
  duplicate: { label: "Duplicate", style: "bg-muted text-muted-foreground", icon: Minus },
  ignored: { label: "Ignored", style: "bg-muted text-muted-foreground", icon: Minus },
  split: { label: "Split allocation", style: "bg-primary/10 text-primary", icon: ArrowDownRight },
};

export function StatusPill({ status }: { status: EntryStatus }) {
  const value = statusInfo[status];
  const Icon = value?.icon ?? CircleCheck;
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-[10px] font-semibold ${value?.style ?? ""}`}>
      <Icon aria-hidden="true" className="size-3" strokeWidth={2.2} />{value?.label ?? "Status"}
    </span>
  );
}

export function MetricCard({
  label,
  value,
  detail,
  tone = "neutral",
  icon,
  trend,
}: {
  label: string;
  value: string;
  detail: string;
  tone?: "neutral" | "success" | "warning" | "danger";
  icon: ReactNode;
  trend?: "up" | "down";
}) {
  const toneClass = tone === "success" ? "text-success bg-success/10" : tone === "warning" ? "text-warning bg-warning/10" : tone === "danger" ? "text-danger bg-danger/10" : "text-primary bg-primary/10";
  return (
    <Surface className="relative overflow-hidden p-5 sm:p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-muted-foreground">{label}</p>
          <p className="mt-3 text-[24px] font-semibold leading-none tracking-[-0.045em] sm:text-[27px]">{value}</p>
        </div>
        <span className={`grid size-9 shrink-0 place-items-center rounded-xl ${toneClass}`}>{icon}</span>
      </div>
      <div className="mt-4 flex items-center gap-1.5 text-[11px] text-muted-foreground">
        {trend === "up" && <ArrowUpRight aria-hidden="true" className="size-3.5 text-success" />}
        {trend === "down" && <ArrowDownRight aria-hidden="true" className="size-3.5 text-danger" />}
        <span>{detail}</span>
      </div>
    </Surface>
  );
}

export function EmptyState({ title, detail, action }: { title: string; detail: string; action?: ReactNode }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center px-6 py-10 text-center">
      <span className="mb-3 grid size-11 place-items-center rounded-full bg-muted text-muted-foreground"><Info aria-hidden="true" className="size-5" /></span>
      <h3 className="text-sm font-semibold">{title}</h3>
      <p className="mt-1.5 max-w-sm text-xs leading-relaxed text-muted-foreground">{detail}</p>
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}

export function DraftBanner({ children = "All figures are working drafts until reviewed and approved by a CA." }: { children?: ReactNode }) {
  return (
    <div className="mb-5 flex items-start gap-2.5 rounded-xl border border-primary/15 bg-primary/[0.045] px-4 py-3 text-xs leading-relaxed text-primary">
      <Info aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{children}</span>
    </div>
  );
}

export function TinyBar({ value, max, tone = "primary" }: { value: number; max: number; tone?: "primary" | "success" | "warning" }) {
  const width = max > 0 ? Math.min(100, Math.round((value / max) * 100)) : 0;
  const color = tone === "success" ? "bg-success" : tone === "warning" ? "bg-warning" : "bg-primary";
  return <div aria-label={`${width}%`} className="h-1.5 overflow-hidden rounded-full bg-muted"><div className={`h-full rounded-full ${color}`} style={{ width: `${width}%` }} /></div>;
}

export function IconLabel({ children, tone = "muted" }: { children: ReactNode; tone?: "muted" | "success" | "warning" | "danger" }) {
  const color = tone === "success" ? "text-success" : tone === "warning" ? "text-warning" : tone === "danger" ? "text-danger" : "text-muted-foreground";
  return <span className={`inline-flex items-center gap-1.5 text-xs ${color}`}>{children}</span>;
}