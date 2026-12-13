import { Link, useRouterState } from "@tanstack/react-router";
import {
  Activity,
  ArrowLeftRight,
  Building2,
  CheckCheck,
  ChevronDown,
  CircleHelp,
  FileCheck2,
  FileSpreadsheet,
  LayoutDashboard,
  ListChecks,
  Settings2,
  ShieldCheck,
  Upload,
  Users,
} from "lucide-react";
import { useLedger } from "@/lib/ledger-context";
import type { DemoRole } from "@/lib/ledger-data";

const navigation = [
  { label: "Dashboard", to: "/", icon: LayoutDashboard, group: "Workspace" },
  { label: "Project overview", to: "/project", icon: Building2, group: "Workspace" },
  { label: "Reconciliation", to: "/reconciliation", icon: ArrowLeftRight, group: "Workspace", count: "" },
  { label: "Exceptions", to: "/exceptions", icon: ListChecks, group: "Workspace" },
  { label: "Import data", to: "/import", icon: Upload, group: "Project records" },
  { label: "Units", to: "/units", icon: Users, group: "Project records" },
  { label: "Documents", to: "/documents", icon: FileCheck2, group: "Project records" },
  { label: "Quarterly report", to: "/reports", icon: FileSpreadsheet, group: "Project records" },
  { label: "Activity log", to: "/activity", icon: Activity, group: "Administration" },
  { label: "Settings", to: "/settings", icon: Settings2, group: "Administration" },
] as const;

const roles: DemoRole[] = ["Developer", "CA", "Auditor"];

function NavItems({ pathname, mobile = false }: { pathname: string; mobile?: boolean }) {
  return (
    <nav aria-label="Main navigation" className={mobile ? "flex min-w-max gap-1 px-3 py-2" : "space-y-1"}>
      {navigation.map((item, index) => {
        const previous = navigation[index - 1];
        const Icon = item.icon;
        const active = pathname === item.to;
        return (
          <div className={!mobile && previous?.group !== item.group ? (index === 0 ? "" : "pt-5") : ""} key={item.to}>
            {!mobile && previous?.group !== item.group && (
              <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-sidebar-foreground/50">{item.group}</p>
            )}
            <Link
              to={item.to}
              aria-current={active ? "page" : undefined}
              className={[
                "flex items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium transition-colors",
                mobile ? "shrink-0" : "",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-sm"
                  : "text-sidebar-foreground/75 hover:bg-sidebar-accent/65 hover:text-sidebar-foreground",
              ].join(" ")}
            >
              <Icon aria-hidden="true" className="size-[17px] shrink-0" strokeWidth={1.8} />
              <span>{item.label}</span>
            </Link>
          </div>
        );
      })}
    </nav>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const { role, setRole, projects, selectedProjectId, setSelectedProjectId } = useLedger();
  const project = projects.find((item) => item.id === selectedProjectId) ?? projects[0];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-sidebar-border bg-sidebar lg:flex">
        <div className="flex h-[76px] items-center gap-3 border-b border-sidebar-border px-6">
          <div className="grid size-9 place-items-center rounded-xl bg-sidebar-primary text-sidebar-primary-foreground">
            <Building2 aria-hidden="true" className="size-[18px]" />
          </div>
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold tracking-[-0.03em] text-sidebar-foreground">ProjectLedger</p>
            <p className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.17em] text-sidebar-foreground/50">RERA workspace</p>
          </div>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto px-3 py-5">
          <NavItems pathname={pathname} />
        </div>
        <div className="border-t border-sidebar-border p-4">
          <div className="rounded-xl border border-sidebar-border bg-sidebar-accent/45 p-3">
            <div className="flex items-center gap-2 text-sidebar-foreground">
              <ShieldCheck aria-hidden="true" className="size-4 text-success" />
              <span className="text-xs font-semibold">Demo workspace</span>
            </div>
            <p className="mt-1.5 text-[11px] leading-relaxed text-sidebar-foreground/55">Sample figures only. No live bank or RERA data.</p>
          </div>
          <Link className="mt-3 flex items-center gap-2 px-1 text-[11px] text-sidebar-foreground/55 hover:text-sidebar-foreground" to="/login">
            <CircleHelp aria-hidden="true" className="size-3.5" /> Demo sign in
          </Link>
        </div>
      </aside>

      <div className="lg:pl-[248px]">
        <header className="sticky top-0 z-20 border-b border-border/80 bg-background/95 backdrop-blur">
          <div className="flex h-[72px] items-center justify-between gap-4 px-4 sm:px-7">
            <div className="min-w-0">
              <p className="hidden text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:block">Portfolio workspace</p>
              <label className="relative mt-0.5 flex max-w-[290px] items-center sm:mt-1">
                <Building2 aria-hidden="true" className="pointer-events-none absolute left-3 size-4 text-muted-foreground" />
                <select
                  aria-label="Active project"
                  className="h-9 w-full appearance-none rounded-lg border border-border bg-card pl-9 pr-8 text-[13px] font-semibold text-foreground outline-none transition focus:ring-2 focus:ring-ring"
                  value={selectedProjectId}
                  onChange={(event) => setSelectedProjectId(event.currentTarget.value)}
                >
                  {projects.map((item) => <option key={item.id} value={item.id}>{item.name}</option>)}
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-3 size-3.5 text-muted-foreground" />
              </label>
            </div>
            <div className="flex shrink-0 items-center gap-2 sm:gap-3">
              <div className="hidden items-center gap-1.5 rounded-full border border-success/20 bg-success/10 px-2.5 py-1.5 text-[11px] font-medium text-success sm:flex">
                <span className="size-1.5 rounded-full bg-success" /> Demo data
              </div>
              <label className="relative">
                <span className="sr-only">Demo role</span>
                <select
                  aria-label="Demo role"
                  className="h-9 appearance-none rounded-lg border border-border bg-card pl-3 pr-8 text-xs font-semibold text-foreground outline-none focus:ring-2 focus:ring-ring"
                  value={role}
                  onChange={(event) => setRole(event.currentTarget.value as DemoRole)}
                >
                  {roles.map((item) => <option key={item} value={item}>{item}</option>)}
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute right-2.5 top-1/2 size-3 -translate-y-1/2 text-muted-foreground" />
              </label>
              <div aria-label={`${role} demo profile`} className="hidden size-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary sm:flex">
                {role === "Auditor" ? "AU" : role === "CA" ? "CA" : "DH"}
              </div>
            </div>
          </div>
          <div className="overflow-x-auto border-t border-border/60 bg-muted/30 lg:hidden">
            <NavItems pathname={pathname} mobile />
          </div>
        </header>
        <main className="mx-auto min-h-[calc(100vh-73px)] max-w-[1500px] px-4 pb-12 pt-7 sm:px-7 sm:pt-9">
          {project && <p className="sr-only">Active project: {project.name}</p>}
          {children}
        </main>
      </div>
    </div>
  );
}