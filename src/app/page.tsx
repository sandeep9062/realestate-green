import Link from "next/link";
import {
  ArrowRight,
  Building2,
  BarChart3,
  FileText,
  CreditCard,
  HardHat,
  Users,
  IndianRupee,
  ShieldCheck,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Navbar } from "@/components/sections/navbar";
import { Footer } from "@/components/sections/footer";
import { projects, formatINR } from "@/lib/ledger-data";

export const metadata = {
  title: "ProjectLedger — Real Estate Reconciliation for RERA",
  description:
    "Reconcile project money, track collections and spot shortfalls without spreadsheets.",
};

function pct(value: number, total: number) {
  return total > 0 ? Math.min(100, Math.max(0, Math.round((value / total) * 100))) : 0;
}

const features = [
  { icon: BarChart3, title: "Auto-reconcile bank entries", description: "Match bank transactions to flats and agreements automatically." },
  { icon: FileText, title: "RERA quarterly reports", description: "Generate CA-ready quarterly figures in Indian format (₹, DD MMM YYYY)." },
  { icon: ShieldCheck, title: "Role-based access", description: "Developer, CA and Auditor roles keep figures draft until CA approval." },
  { icon: CreditCard, title: "Shortfall tracking", description: "Spot demanded-vs-received gaps per project and per flat." },
  { icon: HardHat, title: "Construction progress", description: "Track flat occupancy and construction percentage alongside financials." },
  { icon: Users, title: "Multi-project portfolio", description: "Switch between projects from a single workspace with live filters." },
];

const steps = [
  { step: "1", title: "Add your project", description: "Register your RERA project, flats, agreement values and demanded amounts in minutes." },
  { step: "2", title: "Import bank statements", description: "Upload bank entries and let ProjectLedger auto-match them to flats and flag exceptions." },
  { step: "3", title: "Report & reconcile", description: "Review shortfalls, get CA approval, and export RERA-compliant quarterly reports." },
];

export default function HomePage() {
  const project = projects[0];
  if (!project) {
    return <p>Loading project data...</p>;
  }
  const collectedPct = pct(project.totalReceived, project.totalDemanded);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div>
        <section className="relative pt-14 pb-24 sm:pt-20 sm:pb-32 overflow-hidden">
          <div className="blob -top-[200px] -left-[200px] w-[600px] h-[600px] bg-primary/10" />
          <div className="blob top-24 right-[-150px] w-[500px] h-[500px] bg-sky-500/10" />
          <div className="blob -bottom-[150px] left-[-100px] w-[500px] h-[500px] bg-emerald-500/10" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
              <div className="space-y-6 fade-in" style={{ animationDelay: "0.1s" }}>
                <div className="flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1.5 text-xs font-medium text-primary">
                  <ShieldCheck className="h-3.5 w-3.5" /> Built for RERA compliance
                </div>
                <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl leading-tight">
                  Reconcile project money<span className="text-primary"> without spreadsheets.</span>
                </h1>
                <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
                  Track collections, spot shortfalls and prepare RERA quarterly reports for your real estate projects — built for developers, CAs and auditors.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link href="/dashboard" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:-translate-y-0.5">
                    Start free trial <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link href="/login" className="inline-flex items-center justify-center gap-2 rounded-xl border border-input bg-background px-8 py-3.5 text-sm font-semibold shadow-sm transition-all hover:bg-accent hover:-translate-y-0.5">
                    Log in
                  </Link>
                </div>
                <div className="flex items-center gap-6 px-2 py-3.5 rounded-xl border border-border/60 bg-background/80 backdrop-blur text-sm">
                  <div className="flex items-center gap-2 text-foreground font-medium"><IndianRupee className="h-4 w-4" /> ₹21.95Cr tracked</div>
                  <Separator orientation="vertical" className="h-4" />
                  <div className="flex items-center gap-2 text-foreground font-medium"><Building2 className="h-4 w-4" /> 40+ projects</div>
                  <Separator orientation="vertical" className="h-4" />
                  <div className="flex items-center gap-2 text-foreground font-medium"><ShieldCheck className="h-4 w-4" /> CA-approved figures</div>
                </div>
              </div>

              <div className="relative fade-in slide-up" style={{ animationDelay: "0.3s" }}>
                <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full bg-primary/20 blur-[80px] border border-primary/30 animate-pulse-soft" />
                <div className="absolute -bottom-8 -left-8 w-24 h-24 rounded-full bg-sky-500/20 blur-[80px] border border-sky-500/30 animate-pulse-soft" style={{ animationDelay: "1.5s" }} />
                <div className="relative rounded-2xl border border-border/60 bg-card p-6 shadow-2xl">
                  <div className="absolute -inset-px rounded-2xl bg-gradient-to-r from-primary via-secondary to-primary opacity-20 blur-md" />
                  <div className="relative flex flex-col gap-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary/10 text-primary">
                          <Building2 className="h-3 w-3" />
                        </div>
                        <div>
                          <p className="text-xs font-semibold text-foreground">{project.name}</p>
                          <p className="text-[10px] text-muted-foreground">
                            {project.registrationNumber} · {project.state}
                          </p>
                        </div>
                      </div>
                      <Badge variant="outline">Live demo</Badge>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <div className="p-3 rounded-xl bg-muted/50 border border-border/50">
                        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Total agreement</p>
                        <p className="text-sm font-semibold tabular-nums text-foreground">{formatINR(project.totalAgreementValue)}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-muted/50 border border-border/50">
                        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Total received</p>
                        <p className="text-sm font-semibold tabular-nums text-foreground">{formatINR(project.totalReceived)}</p>
                      </div>
                      <div className="p-3 rounded-xl bg-muted/50 border border-border/50">
                        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Construction progress</p>
                        <p className="text-sm font-semibold tabular-nums text-foreground">{project.progressPercentage}%</p>
                      </div>
                    </div>
                    <Separator className="my-3" />
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-wider">Collections vs demanded</p>
                        <p className="text-sm font-semibold tabular-nums text-foreground">{collectedPct}%</p>
                      </div>
                      <svg className="w-32 h-10 text-muted-foreground/40" viewBox="0 0 100 30" fill="none" aria-hidden="true">
                        <polyline points="10,22 25,14 40,20 55,10 70,18 85,12 98,8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section id="features" className="py-24 border-y border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 slide-up">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Everything your project ledger needs</h2>
              <p className="mt-4 text-lg text-muted-foreground">Auto-reconciliation, RERA-ready reports and role-based controls — all in one workspace.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {features.map(({ icon: Icon, title, description }, i) => (
                <Card key={title} className="hover:shadow-xl transition-shadow p-6 fade-in slide-up" style={{ animationDelay: `${0.15 + i * 0.1}s` }}>
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/60 text-primary-foreground mb-4">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{description}</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how-it-works" className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16 slide-up">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">From bank statement to RERA report</h2>
              <p className="mt-4 text-lg text-muted-foreground">Three steps to audit-ready project finances.</p>
            </div>
            <div className="grid md:grid-cols-3 gap-8 items-start">
              {steps.map(({ step, title, description }, i) => (
                <div key={step} className="flex flex-col items-center gap-4 fade-in slide-up" style={{ animationDelay: `${0.2 + i * 0.15}s` }}>
                  <div className="relative flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/30">
                    <span className="text-sm font-semibold">{step}</span>
                  </div>
                  <h3 className="text-lg font-semibold text-foreground">{title}</h3>
                  <p className="text-sm text-muted-foreground text-center leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats */}
        <section className="py-20 bg-muted/40 border-y border-border/60">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div className="fade-in slide-up" style={{ animationDelay: "0.1s" }}>
                <p className="text-3xl font-bold tabular-nums text-foreground">₹21.95Cr</p>
                <p className="mt-1 text-sm text-muted-foreground">Project value tracked</p>
              </div>
              <div className="fade-in slide-up" style={{ animationDelay: "0.2s" }}>
                <p className="text-3xl font-bold tabular-nums text-foreground">₹15.2Cr</p>
                <p className="mt-1 text-sm text-muted-foreground">Collections reconciled</p>
              </div>
              <div className="fade-in slide-up" style={{ animationDelay: "0.3s" }}>
                <p className="text-3xl font-bold tabular-nums text-foreground">40+</p>
                <p className="mt-1 text-sm text-muted-foreground">RERA projects</p>
              </div>
              <div className="fade-in slide-up" style={{ animationDelay: "0.4s" }}>
                <p className="text-3xl font-bold tabular-nums text-foreground">3</p>
                <p className="mt-1 text-sm text-muted-foreground">User roles</p>
              </div>
            </div>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="py-24">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row justify-between items-end gap-4 mb-12 slide-up">
              <div>
                <h2 className="text-3xl font-bold tracking-tight text-foreground">Featured projects</h2>
                <p className="text-sm text-muted-foreground">Live demo data for Sunrise Gardens and Prime Heights.</p>
              </div>
              <Link href="/dashboard" className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground shadow-sm hover:bg-primary/90 transition">
                Open dashboard <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {projects.map((p, i) => {
                const collectedPct = pct(p.totalReceived, p.totalDemanded);
                return (
                  <Card key={p.id} className="hover:shadow-xl transition-shadow overflow-hidden fade-in slide-up" style={{ animationDelay: `${0.15 + i * 0.1}s` }}>
                    <div className="p-6">
                      <div className="flex items-start gap-3 mb-5">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Building2 className="h-5 w-5" />
                        </div>
                        <div className="min-w-0 flex flex-col">
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">Featured project</p>
                          <h3 className="text-lg font-bold text-foreground">{p.name}</h3>
                          <p className="text-xs text-muted-foreground">{p.developer} · {p.state}</p>
                        </div>
                      </div>
                      <div className="space-y-3 mb-6">
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">Agreement value</span>
                          <span className="text-sm font-semibold tabular-nums text-foreground">{formatINR(p.totalAgreementValue)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">Collections received</span>
                          <span className="text-sm font-semibold tabular-nums text-foreground">{formatINR(p.totalReceived)}</span>
                        </div>
                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">Collections vs demanded</span>
                          <span className="text-sm font-semibold tabular-nums text-foreground">{collectedPct}%</span>
                        </div>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-muted/50 overflow-hidden mb-3">
                        <div className="h-full rounded-full bg-primary" style={{ width: `${collectedPct}%` }} />
                      </div>
                      <div className="flex items-center justify-between px-1">
                        <span className="text-[10px] text-muted-foreground">Occupancy</span>
                        <span className="text-[10px] font-semibold text-muted-foreground">{p.occupiedFlats} / {p.totalFlats} flats</span>
                      </div>
                    </div>
                    <CardFooter className="pt-4 pb-6">
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">RERA {p.registrationNumber}</span>
                    </CardFooter>
                  </Card>
                );
              })}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section id="cta" className="py-24 relative overflow-hidden">
          <div className="blob -top-[100px] right-[-150px] w-[400px] h-[400px] bg-primary/5" />
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative">
            <div className="text-center mx-auto max-w-2xl slide-up">
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">Ready to reconcile your project?</h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Sign in to track collections, spot shortfalls and prepare your RERA quarterly report — no spreadsheets required.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
                <Link href="/dashboard" className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-8 py-3.5 text-sm font-semibold text-primary-foreground shadow-lg hover:bg-primary/90 transition">
                  Go to dashboard <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/login" className="inline-flex items-center justify-center rounded-xl border border-input bg-background px-8 py-3.5 text-sm font-semibold shadow-sm hover:bg-accent transition">
                  Log in
                </Link>
              </div>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </div>
  );
}
EOF
echo done
