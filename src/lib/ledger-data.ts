export type DemoRole = "Developer" | "CA" | "Auditor";
export type EntryStatus =
  | "suggested"
  | "confirmed"
  | "wrong-account"
  | "amount-mismatch"
  | "unmatched"
  | "duplicate"
  | "ignored"
  | "split";

export type LedgerProject = {
  id: string;
  name: string;
  developer: string;
  location: string;
  state: string;
  reraNumber: string;
  reportDue: string;
  depositPercent: number;
  prefix: string;
};

export type Flat = {
  id: string;
  projectId: string;
  buyer: string;
  agreementValue: number;
  demanded: number;
};

export type LedgerEntry = {
  id: string;
  projectId: string;
  date: string;
  description: string;
  reference: string;
  amount: number;
  direction: "credit" | "debit";
  account: "separate" | "operating";
  category: "buyer" | "vendor" | "other";
  status: EntryStatus;
  suggestedUnitId?: string;
  allocations?: { unitId: string; amount: number }[];
  confidence?: number;
  owner: string;
  comment: string;
  isDuplicate: boolean;
};

export type ActivityRecord = {
  id: string;
  projectId: string;
  actor: string;
  action: string;
  detail: string;
  date: string;
};

export const DEMO_PROJECTS: LedgerProject[] = [
  {
    id: "cedar-grove",
    name: "Cedar Grove · Phase II",
    developer: "Aarav Habitat LLP",
    location: "Pune, Maharashtra",
    state: "Maharashtra",
    reraNumber: "P52100048216",
    reportDue: "2027-01-15",
    depositPercent: 70,
    prefix: "CG",
  },
  {
    id: "meridian",
    name: "The Meridian",
    developer: "Northstar Urban Homes",
    location: "Bengaluru, Karnataka",
    state: "Karnataka",
    reraNumber: "PRM/KA/RERA/1251/446/PR/220823/005211",
    reportDue: "2027-01-22",
    depositPercent: 70,
    prefix: "MR",
  },
];

const buyerNames = [
  "Ananya Desai", "Rohan Mehta", "Ishita Rao", "Kabir Shah", "Mira Nair",
  "Dev Malhotra", "Aditi Kulkarni", "Arjun Iyer", "Sana Khan", "Vihaan Joshi",
  "Neha Kapoor", "Reyansh Patil", "Tara Menon", "Ira Sethi", "Advait Rao",
  "Meera Das", "Aarav Bhat", "Diya Reddy", "Kian Bose", "Myra Jain",
];

const vendorNames = [
  "Apex Elevators Pvt Ltd", "Veda Electricals", "TerraBuild Materials", "Northline Plumbing",
  "Aarohan Consultants", "Skyline Site Services", "Metro Safety Systems", "GreenGrid Energy",
];

export const DEMO_FLATS: Flat[] = DEMO_PROJECTS.flatMap((project, projectIndex) =>
  Array.from({ length: 40 }, (_unused, flatIndex) => {
    const floor = Math.floor(flatIndex / 4) + 1;
    const stack = (flatIndex % 4) + 1;
    const agreementValue = 7_450_000 + flatIndex * 42_500 + projectIndex * 1_180_000;
    return {
      id: `${project.prefix}-${floor}${String(stack).padStart(2, "0")}`,
      projectId: project.id,
      buyer: buyerNames[(flatIndex + projectIndex * 5) % buyerNames.length] ?? "Buyer",
      agreementValue,
      demanded: Math.round(agreementValue * 0.62),
    };
  }),
);

function dateFor(projectIndex: number, entryIndex: number) {
  const day = ((entryIndex * 7 + projectIndex * 13) % 91) + 1;
  return new Date(Date.UTC(2026, 6, 1 + day)).toISOString().slice(0, 10);
}

function projectEntries(project: LedgerProject, projectIndex: number): LedgerEntry[] {
  const flats = DEMO_FLATS.filter((flat) => flat.projectId === project.id);
  const entries: LedgerEntry[] = [];
  const add = (
    entryIndex: number,
    values: Omit<LedgerEntry, "id" | "projectId" | "date" | "owner" | "comment" | "isDuplicate">,
    overrides: Partial<Pick<LedgerEntry, "date" | "owner" | "comment" | "isDuplicate">> = {},
  ) => {
    entries.push({
      id: `${project.id}-TX-${String(entryIndex + 1).padStart(3, "0")}`,
      projectId: project.id,
      date: overrides.date ?? dateFor(projectIndex, entryIndex),
      owner: overrides.owner ?? ["Priya Nair", "Rahul Shah", "Maya Iyer"][entryIndex % 3] ?? "Team",
      comment: overrides.comment ?? "",
      isDuplicate: overrides.isDuplicate ?? false,
      ...values,
    });
  };

  flats.forEach((flat, index) => {
    const amount = Math.round(flat.agreementValue * (0.205 + (index % 5) * 0.004));
    const status: EntryStatus = index === 6 || index === 27 ? "amount-mismatch" : index % 4 === 0 ? "suggested" : "confirmed";
    add(index, {
      description: `Buyer collection · ${flat.buyer}`,
      reference: `NEFT${projectIndex + 2}6${String(4100200 + index * 137).slice(-8)}`,
      amount,
      direction: "credit",
      account: "separate",
      category: "buyer",
      status,
      suggestedUnitId: flat.id,
      confidence: status === "suggested" ? 0.82 + (index % 17) / 100 : 1,
    });
  });

  for (let index = 0; index < 15; index += 1) {
    const flat = flats[index];
    if (!flat) continue;
    add(40 + index, {
      description: `Installment · ${flat.buyer}`,
      reference: `IMPS${projectIndex + 3}6${String(5101200 + index * 199).slice(-8)}`,
      amount: Math.round(flat.agreementValue * (0.028 + (index % 3) * 0.004)),
      direction: "credit",
      account: "separate",
      category: "buyer",
      status: index % 3 === 0 ? "suggested" : "confirmed",
      suggestedUnitId: flat.id,
      confidence: 0.8 + (index % 14) / 100,
    });
  }

  for (let index = 0; index < 10; index += 1) {
    const flat = flats[index + 15];
    if (!flat) continue;
    add(55 + index, {
      description: `Milestone payment · ${flat.buyer}`,
      reference: `RTGS${projectIndex + 1}6${String(6102200 + index * 211).slice(-8)}`,
      amount: Math.round(flat.agreementValue * (0.018 + (index % 4) * 0.003)),
      direction: "credit",
      account: "separate",
      category: "buyer",
      status: index < 4 ? "suggested" : "confirmed",
      suggestedUnitId: flat.id,
      confidence: 0.79 + (index % 15) / 100,
    });
  }

  for (let index = 0; index < 5; index += 1) {
    const flat = flats[index + 25];
    if (!flat) continue;
    add(65 + index, {
      description: `Buyer deposit to operating account · ${flat.buyer}`,
      reference: `NEFT${projectIndex + 4}6${String(7103100 + index * 223).slice(-8)}`,
      amount: Math.round(flat.agreementValue * 0.025),
      direction: "credit",
      account: "operating",
      category: "buyer",
      status: "wrong-account",
      suggestedUnitId: flat.id,
      confidence: 0.98,
    });
  }

  for (let index = 0; index < 5; index += 1) {
    const original = entries[index * 3];
    if (!original) continue;
    add(70 + index, {
      description: `Possible duplicate · ${original.description}`,
      reference: original.reference,
      amount: original.amount,
      direction: "credit",
      account: "separate",
      category: "buyer",
      status: "duplicate",
      ...(original.suggestedUnitId ? { suggestedUnitId: original.suggestedUnitId } : {}),
      confidence: 0.99,
    }, { isDuplicate: true });
  }

  for (let index = 0; index < 5; index += 1) {
    add(75 + index, {
      description: ["UPI transfer · details pending", "NEFT credit · sender unavailable", "Bank transfer · ref. missing", "Cash deposit · narration unclear", "IMPS credit · verify source"][index] ?? "Unmatched bank entry",
      reference: `UNM${projectIndex + 1}6${String(8104400 + index * 241).slice(-8)}`,
      amount: 125_000 + index * 37_500,
      direction: "credit",
      account: index % 2 === 0 ? "separate" : "operating",
      category: "other",
      status: "unmatched",
      confidence: 0.31 + index * 0.05,
    });
  }

  for (let index = 0; index < 20; index += 1) {
    const vendor = vendorNames[(index + projectIndex * 2) % vendorNames.length] ?? "Project vendor";
    const account = index % 4 === 0 ? "operating" : "separate";
    add(80 + index, {
      description: `Vendor payment · ${vendor}`,
      reference: `UTR${projectIndex + 2}6${String(9105500 + index * 263).slice(-8)}`,
      amount: 185_000 + ((index * 47_000) % 515_000),
      direction: "debit",
      account,
      category: "vendor",
      status: "confirmed",
      confidence: 1,
    });
  }

  return entries;
}

export const DEMO_ENTRIES: LedgerEntry[] = DEMO_PROJECTS.flatMap(projectEntries);

export const INITIAL_ACTIVITY: ActivityRecord[] = [
  { id: "activity-1", projectId: "cedar-grove", actor: "Priya Nair", action: "Imported bank statement", detail: "HDFC current account · Jul–Sep 2026", date: "2026-10-04T10:42:00Z" },
  { id: "activity-2", projectId: "cedar-grove", actor: "Rahul Shah", action: "Confirmed 18 matches", detail: "Buyer collections · bank statement", date: "2026-10-04T09:18:00Z" },
  { id: "activity-3", projectId: "meridian", actor: "Maya Iyer", action: "Uploaded certificate", detail: "Form 1 · Q2 FY 2026–27", date: "2026-10-03T14:06:00Z" },
];

export type ProjectMetrics = {
  collections: number;
  required: number;
  actualBalance: number;
  shortfall: number;
  unmatched: number;
  pending: number;
  confirmed: number;
  criticalExceptions: number;
};

export function entriesForProject(projectId: string, entries: LedgerEntry[]) {
  return entries.filter((entry) => entry.projectId === projectId);
}

export function metricsForProject(project: LedgerProject, entries: LedgerEntry[]): ProjectMetrics {
  const rows = entriesForProject(project.id, entries);
  const collections = rows.reduce((total, entry) => {
    if (entry.category === "buyer" && entry.direction === "credit" && !entry.isDuplicate) return total + entry.amount;
    return total;
  }, 0);
  const actualBalance = rows.reduce((balance, entry) => {
    if (entry.account !== "separate" || entry.isDuplicate) return balance;
    return balance + (entry.direction === "credit" ? entry.amount : -entry.amount);
  }, 0);
  const required = Math.round((collections * project.depositPercent) / 100);
  const criticalExceptions = rows.filter((entry) => entry.status === "wrong-account" || entry.status === "amount-mismatch").length;

  return {
    collections,
    required,
    actualBalance,
    shortfall: Math.max(0, required - actualBalance),
    unmatched: rows.filter((entry) => entry.status === "unmatched").length,
    pending: rows.filter((entry) => entry.status === "suggested" || entry.status === "unmatched").length,
    confirmed: rows.filter((entry) => entry.status === "confirmed").length,
    criticalExceptions,
  };
}

export function unitsForProject(projectId: string, entries: LedgerEntry[]) {
  const flats = DEMO_FLATS.filter((flat) => flat.projectId === projectId);
  return flats.map((flat) => {
    const received = entriesForProject(projectId, entries).reduce((total, entry) => {
      if (entry.category !== "buyer" || entry.direction !== "credit" || entry.isDuplicate) return total;
      if (entry.allocations) {
        return total + entry.allocations.reduce((allocationTotal, allocation) =>
          allocation.unitId === flat.id ? allocationTotal + allocation.amount : allocationTotal, 0);
      }
      return entry.suggestedUnitId === flat.id ? total + entry.amount : total;
    }, 0);
    return { ...flat, received, outstanding: Math.max(0, flat.demanded - received) };
  });
}

export function canApproveReport(role: DemoRole, criticalExceptions: number) {
  return role === "CA" && criticalExceptions === 0;
}

export function formatINR(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date: string) {
  return new Intl.DateTimeFormat("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export function monthLabel(date: string) {
  return new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "UTC" }).format(new Date(date));
}