import { createContext, useContext, useMemo, useState, type ReactNode } from "react";
import {
  DEMO_ENTRIES,
  DEMO_PROJECTS,
  INITIAL_ACTIVITY,
  type ActivityRecord,
  type DemoRole,
  type LedgerEntry,
  type LedgerProject,
} from "./ledger-data";

type LedgerContextValue = {
  role: DemoRole;
  setRole: (role: DemoRole) => void;
  selectedProjectId: string;
  setSelectedProjectId: (projectId: string) => void;
  entries: LedgerEntry[];
  projects: LedgerProject[];
  activity: ActivityRecord[];
  updateEntry: (entryId: string, update: Partial<LedgerEntry>, action: string) => void;
  bulkConfirm: (entryIds: string[]) => void;
  updateDepositPercent: (projectId: string, percent: number) => void;
  logAction: (projectId: string, action: string, detail: string) => void;
};

const LedgerContext = createContext<LedgerContextValue | null>(null);

export function LedgerProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<DemoRole>("Developer");
  const [selectedProjectId, setSelectedProjectId] = useState(DEMO_PROJECTS[0]?.id ?? "");
  const [entries, setEntries] = useState<LedgerEntry[]>(() => [...DEMO_ENTRIES] as LedgerEntry[]);
  const [projects, setProjects] = useState<LedgerProject[]>(() => [...DEMO_PROJECTS] as LedgerProject[]);
  const [activity, setActivity] = useState<ActivityRecord[]>(() => [...INITIAL_ACTIVITY] as ActivityRecord[]);

  const logAction = (projectId: string, action: string, detail: string) => {
    const record: ActivityRecord = {
      id: `activity-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      projectId,
      actor: role === "CA" ? "CA" : role === "Auditor" ? "Auditor" : "Developer",
      action,
      detail,
      date: new Date().toISOString(),
    };
    setActivity((current) => [record, ...current]);
  };

  const updateEntry = (entryId: string, update: Partial<LedgerEntry>, action: string) => {
    const target = entries.find((entry) => entry.id === entryId);
    if (!target) return;
    setEntries((current) => current.map((entry) => entry.id === entryId ? { ...entry, ...update } : entry));
    logAction(target.projectId ?? "", action, `${target.reference ?? ""} · ${target.description}`);
  };

  const bulkConfirm = (entryIds: string[]) => {
    const chosen = new Set(entryIds);
    setEntries((current: LedgerEntry[]) => current.map((entry) => chosen.has(entry.id) && entry.status === "suggested"
      ? { ...entry, status: "confirmed" } as LedgerEntry
      : entry));
    if (entryIds.length > 0) logAction(selectedProjectId, "Confirmed suggested matches", `${entryIds.length} bank entries`);
  };

  const updateDepositPercent = (projectId: string, percent: number) => {
    setProjects((current) => current.map((project) => project.id === projectId ? { ...project, depositPercent: percent } : project));
    logAction(projectId, "Updated deposit requirement", `${percent}% of collections`);
  };

  const value = useMemo(() => ({
    role,
    setRole,
    selectedProjectId,
    setSelectedProjectId,
    entries,
    projects,
    activity,
    updateEntry,
    bulkConfirm,
    updateDepositPercent,
    logAction,
  }), [role, selectedProjectId, entries, projects, activity]);

  return <LedgerContext.Provider value={value}>{children}</LedgerContext.Provider>;
}

export function useLedger() {
  const context = useContext(LedgerContext);
  if (!context) throw new Error("useLedger must be used within LedgerProvider");
  return context;
}