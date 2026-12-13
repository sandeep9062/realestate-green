import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CalendarDays,
  CheckCircle2,
  IndianRupee,
  Landmark,
  ShieldCheck,
  TrendingDown,
  Wallet,
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Icon } from "lucide-react";
import { Container } from "@/components/ui/layout";
import { projects, formatINR, formatDate } from "@/lib/ledger-data";

export const metadata = {
  title: "ProjectLedger",
  description: "Real Estate Reconciliation SaaS",
};

const pct = (value: number, total: number) =>
  total > 0 ? Math.min(100, Math.max(0, Math.round((value / total) * 100))) : 0;

function ProgressBar({
  value,
  tone = "primary",
}: {
  value: number;
  tone?: "primary" | "green" | "red";
}) {
  const toneClass =
    tone === "green" ? "bg-emerald-500" : tone === "red" ? "bg-red-500" : "bg-primary";
  return (
    <div className="w-full h-2 overflow-hidden rounded-full bg-muted">
      <div
        className={`h-full rounded-full transition-all ${toneClass}`}
        style={{ width: `${value}%` }}
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      />
    </div>
  );
}

export default function HomePage() {
  const project = projects[0]; // Sunrise Gardens
  if (!project) {
    return <p>Loading project data...</p>;
  }
  const totalCollections = project.totalReceived;
  const totalDeposits = project.totalAgreementValue;
  const shortfall = project.shortfall;
  const progress = project.progressPercentage;

  const collectedPct = pct(project.totalReceived, project.totalDemanded);
  const occupancyPct = pct(project.occupiedFlats, project.totalFlats);

  const kpis = [
    {
      label: "Total Collections",
      value: formatINR(totalCollections),
      hint: `${collectedPct}% of demanded amount`,
      icon: Wallet,
      iconClass: "bg-primary/10 text-primary",
      cardClass: "",
      valueClass: "text-foreground",
    },
    {
      label: "Required Deposit",
      value: formatINR(totalDeposits),
      hint: "70% RERA designated account",
      icon: Landmark,
      iconClass: "bg-sky-500/10 text-sky-600 dark:text-sky-400",
      cardClass: "",
      valueClass: "text-foreground",
    },
    {
      label: "Shortfall",
      value: formatINR(shortfall),
      hint: "Needs reconciliation",
      icon: TrendingDown,
      iconClass: "bg-red-500/10 text-red-600 dark:text-red-400",
      cardClass: "border-red-500/30 bg-red-500/5",
      valueClass: "text-red-600 dark:text-red-400",
    },
    {
      label: "Construction Progress",
      value: `${progress}%`,
      hint: "As per latest quarter",
      icon: CheckCircle2,
      iconClass: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400",
      cardClass: "border-emerald-500/30 bg-emerald-500/5",
      valueClass: "text-emerald-600 dark:text-emerald-400",
    },
  ];

  const moneyRows = [
    { label: "Total Agreement", value: project?.totalAgreementValue ?? 0 },
    { label: "Total Demanded", value: project?.totalDemanded ?? 0 },
    { label: "Total Received", value: project?.totalReceived ?? 0 },
    { label: "Outstanding", value: project?.totalOutstanding ?? 0 },
  ];

  return (
    <div className="min-h-screen overflow-y-auto bg-gradient-to-b from-primary/5 via-background to-background">
      <Container className="max-w-5xl px-4 py-10 sm:py-14">
        {/* Hero */}
        <header className="max-w-2xl mx-auto mb-12 text-center">
          <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            <ShieldCheck className="h-3.5 w-3.5" />
            Built for RERA compliance
          </span>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Project<span className="text-primary">Ledger</span>
          </h1>
          <p className="text-base text-muted-foreground sm:text-lg">
            Reconcile project money and prepare RERA quarterly reports, without spreadsheets.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 mt-6 sm:flex-row">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground shadow-sm transition hover:bg-primary/90"
            >
              Open Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-full border border-input bg-background px-6 py-2.5 text-sm font-medium transition hover:bg-accent hover:text-accent-foreground"
            >
              Sign In
            </Link>
          </div>
        </header>

        {/* Key Metrics */}
        <section
          aria-label="Key metrics"
          className="grid grid-cols-1 gap-4 mb-10 sm:grid-cols-2 lg:grid-cols-4"
        >
          {kpis.map(({ label, value, hint, icon: Icon, iconClass, cardClass, valueClass }) => (
            <Card key={label} className={`transition hover:shadow-md ${cardClass}`}>
              <div className="p-5">
                <div
                  className={`mb-4 flex h-10 w-10 items-center justify-center rounded-xl ${iconClass}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-medium text-muted-foreground">{label}</h3>
                <p className={`mt-1 text-2xl font-bold tracking-tight ${valueClass}`}>{value}</p>
                <p className="mt-1 text-xs text-muted-foreground">{hint}</p>
              </div>
            </Card>
          ))}
        </section>

        {/* Featured project */}
        <section aria-label="Featured project" className="grid grid-cols-1 gap-6 lg:grid-cols-5">
          <Card className="lg:col-span-3">
            <div className="p-6">
              <p className="mb-4 text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                Featured Project
              </p>
              <div className="flex items-start gap-4">
                <div className="flex items-center justify-center w-12 h-12 shrink-0 rounded-xl bg-primary/10 text-primary">
                  <Building2 className="w-6 h-6" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-xl font-bold text-foreground">{project.name}</h2>
                  <p className="text-sm text-muted-foreground">
                    {project.developer} · {project.state}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mt-5">
                <span className="px-3 py-1 text-xs font-medium border rounded-full border-border bg-muted/50 text-foreground">
                  RERA No: {project.registrationNumber}
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs text-muted-foreground">
                  <CalendarDays className="h-3.5 w-3.5" />
                  Started {formatDate(project.startDate)}
                </span>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-2 text-sm">
                    <span className="text-muted-foreground">Construction progress</span>
                    <span className="font-semibold text-foreground">{progress}%</span>
                  </div>
                  <ProgressBar value={pct(progress, 100)} tone="green" />
                </div>
                <div>
                  <div className="flex items-center justify-between mb-2 text-sm">
                    <span className="text-muted-foreground">
                      Flats occupied ({project.occupiedFlats} of {project.totalFlats})
                    </span>
                    <span className="font-semibold text-foreground">{occupancyPct}%</span>
                  </div>
                  <ProgressBar value={occupancyPct} />
                </div>
              </div>
            </div>
          </Card>

          <Card className="lg:col-span-2">
            <div className="p-6">
              <p className="flex items-center gap-2 mb-4 text-xs font-semibold tracking-wider uppercase text-muted-foreground">
                <IndianRupee className="h-3.5 w-3.5" />
                Money Summary
              </p>
              <dl className="divide-y divide-border">
                {moneyRows.map((row) => (
                  <div key={row.label} className="flex items-center justify-between py-3">
                    <dt className="text-sm text-muted-foreground">{row.label}</dt>
                    <dd className="text-sm font-semibold tabular-nums text-foreground">
                      {formatINR(row.value)}
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-4">
                <div className="flex items-center justify-between mb-2 text-xs text-muted-foreground">
                  <span>Collected vs demanded</span>
                  <span>{collectedPct}%</span>
                </div>
                <ProgressBar value={collectedPct} />
              </div>
            </div>
          </Card>
        </section>

        {/* Call to action */}
        <section className="p-8 mt-12 text-center border rounded-2xl border-primary/20 bg-primary/5">
          <h2 className="text-xl font-bold text-foreground">Ready to reconcile your project?</h2>
          <p className="max-w-md mx-auto mt-2 text-sm text-muted-foreground">
            Sign in to track collections, spot shortfalls and prepare your RERA quarterly report.
          </p>
          <div className="flex flex-col items-center justify-center gap-3 mt-5 sm:flex-row">
            <Link
              href="/dashboard"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-2.5 text-sm font-medium text-primary-foreground transition hover:bg-primary/90"
            >
              Go to Dashboard
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/login"
              className="inline-flex items-center justify-center rounded-full border border-input bg-background px-6 py-2.5 text-sm font-medium transition hover:bg-accent hover:text-accent-foreground"
            >
              Sign In
            </Link>
          </div>
        </section>
      </Container>
    </div>
  );
}
