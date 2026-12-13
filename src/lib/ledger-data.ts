/**
 * Mock data service for ProjectLedger
 * Provides deterministic mock data replaceable by FastAPI backend.
 * Indian format: ₹10,00,000, dates: DD MMM YYYY
 * Roles: Developer | CA | Auditor (read only)
 * All figures drafts until CA approval.
 */

// Indian currency formatting
export const formatINR = (amount: number): string => {
  if (isNaN(amount) || amount === 0) return '₹0';
  return amount < 0 ? `-₹${Math.abs(amount).toLocaleString('en-IN')}` : `₹${Math.abs(amount).toLocaleString('en-IN')}`;
};

// Date formatting: DD MMM YYYY
export const formatDate = (date: Date | string | null | undefined): string => {
  if (!date) return '—';
  const d = typeof date === 'string' ? new Date(date) : date;
  if (isNaN(d.getTime())) return '—';
  const options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short', year: 'numeric' };
  return d.toLocaleDateString('en-GB', options);
};

// ============================================================
// Role type
// ============================================================

export type DemoRole = 'Developer' | 'CA' | 'Auditor';

// ============================================================
// Bank entry status type
// ============================================================

export type EntryStatus = 'suggested' | 'confirmed' | 'wrong-account' | 'amount-mismatch' | 'unmatched' | 'duplicate' | 'ignored' | 'split';

// ============================================================
// Mock Data: Projects and Flats
// ============================================================

// ============================================================
// Activity
// ============================================================

export type ActivityRecord = {
  id: string;
  projectId?: string;
  actor: 'Developer' | 'CA' | 'Auditor';
  action: string;
  detail: string;
  date: string;
};

// ============================================================
// Interface definitions
// ============================================================

export interface Flat {
  id: string;
  number: string;
  buyerName: string;
  agreementValue: number;
  demanded: number;
  received: number;
  outstanding: number;
  status: 'completed' | 'in-progress' | 'pending';
}

export interface Project {
  id: string;
  name: string;
  developer: string;
  state: 'Maharashtra' | 'Gujarat' | 'Delhi' | 'Chennai' | 'Kolkata' | 'Bangalore' | 'Hyderabad';
  registrationNumber: string; // RERA number
  startDate: string;
  completionDate?: string;
  totalFlats: number;
  occupiedFlats: number;
  flats?: Flat[];
  // Calculated fields (must agree across pages)
  totalAgreementValue: number;
  totalDemanded: number;
  totalReceived: number;
  totalOutstanding: number;
  shortfall: number;
  progressPercentage: number;
}

export type BankEntryStatus = 'matched' | 'unmatched' | 'wrong-account' | 'duplicate' | 'suggested' | 'confirmed';

export interface BankEntry {
  id: string;
  transactionId: string;
  date: string;
  amount: number;
  type: 'deposit' | 'withdrawal' | 'transfer';
  description: string;
  status: BankEntryStatus;
  suggestedFlatId?: string;
  confidence: 'high' | 'medium' | 'low';
  owner?: 'developer' | 'ca' | 'tenant';
  comments?: string;
  projectId?: string;
  reference?: string;
}

export interface Transaction {
  id: string;
  date: string;
  payer: string;
  payee: string;
  amount: number;
  type: 'rent' | 'maintenance' | 'deposit' | 'sale' | 'refund' | 'other';
  status: 'matched' | 'unmatched' | 'under-review';
  notes?: string;
}

export type ApprovalStatus = 'pending' | 'approved' | 'rejected';

export interface CAApproval {
  id: string;
  projectId: string;
  quarter: string;
  year: number;
  draftFigures: {
    totalCollections: number;
    totalDeposits: number;
    totalShortfall: number;
  };
  approvedFigures?: {
    totalCollections: number;
    totalDeposits: number;
    totalShortfall: number;
  };
  approvedAt?: string;
  approvedBy?: string;
  comments?: string;
}

export interface ActivityLogEntry {
  id: string;
  timestamp: string;
  user: 'Developer' | 'CA' | 'Auditor';
  action: string;
  details: string;
  ip?: string;
}

// ============================================================
// Mock Data: Projects and Flats
// ============================================================

export const projects = [
  {
    id: 'proj-sunrise',
    name: 'Sunrise Gardens',
    developer: 'Sunrise Realty',
    state: 'Maharashtra',
    registrationNumber: 'Maha/RI/2020/00123',
    startDate: '01-06-2020',
    completionDate: '31-03-2024',
    totalFlats: 40,
    occupiedFlats: 38,
    totalAgreementValue: 219500000,
    totalDemanded: 180000000,
    totalReceived: 152000000,
    totalOutstanding: 67500000,
    shortfall: 67500000,
    progressPercentage: 69,
  },
  {
    id: 'proj-prime',
    name: 'Prime Heights',
    developer: 'Prime Developers',
    state: 'Gujarat',
    registrationNumber: 'Guj/RI/2021/00456',
    startDate: '15-11-2021',
    completionDate: '30-09-2025',
    totalFlats: 40,
    occupiedFlats: 35,
    totalAgreementValue: 197000000,
    totalDemanded: 158000000,
    totalReceived: 125000000,
    totalOutstanding: 72000000,
    shortfall: 72000000,
    progressPercentage: 63,
  },
];

// ============================================================
// Bank Entries - ~200 entries
// ============================================================

export const bankEntries = [
  ...Array.from({ length: 80 }, (_, i) => ({
    id: `b${i + 1}`,
    transactionId: `TXN${String(i + 1).padStart(3, '0')}`,
    date: new Date(2024, 0, 1 + i).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    amount: 500000 + (i * 10000),
    type: 'deposit',
    description: `Flat F${i + 1} - Monthly EMI`,
    status: 'matched',
    suggestedFlatId: i <= 38 ? `s-f${i + 1}` : `p-f${i - 37}`,
    confidence: 'high',
  })),
  ...Array.from({ length: 25 }, (_, i) => ({
    id: `u${i + 1}`,
    transactionId: `TXNU${String(i + 1).padStart(3, '0')}`,
    date: new Date(2024, 1, 1 + i).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    amount: 250000 + (i * 5000),
    type: 'deposit',
    description: 'Unmatched entry - Jan 2024',
    status: 'unmatched',
    confidence: 'medium',
  })),
  ...Array.from({ length: 15 }, (_, i) => ({
    id: `w${i + 1}`,
    transactionId: `TXNW${String(i + 1).padStart(3, '0')}`,
    date: new Date(2024, 2, 1 + i).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    amount: 100000 + (i * 2000),
    type: 'deposit',
    description: 'Wrong account - deposited to other project',
    status: 'wrong-account',
    owner: i % 2 === 0 ? 'tenant' : 'developer',
    confidence: 'high',
  })),
  ...Array.from({ length: 12 }, (_, i) => ({
    id: `d${i + 1}`,
    transactionId: `TXND${String(i + 1).padStart(3, '0')}`,
    date: new Date(2024, 3, 1 + i).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    amount: 75000 + (i * 3000),
    type: 'deposit',
    description: 'Duplicate entry - appears twice',
    status: 'duplicate',
    confidence: 'medium',
  })),
];

// ============================================================
// Transactions for reconciliation
// ============================================================

export const transactions = [
  ...Array.from({ length: 90 }, (_, i) => ({
    id: `t${i + 1}`,
    date: new Date(2024, 0, 1 + (i % 30)).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    payer: i % 3 === 0 ? 'Sunrise Realty' : 'Prime Developers',
    payee: i % 3 === 0 ? 'Mr. Sharma' : (i % 3 === 1 ? 'Ms. Patel' : 'Mr. Khan'),
    amount: 500000 + (i * 2000),
    type: i % 4 === 0 ? 'rent' : (i % 4 === 1 ? 'maintenance' : (i % 4 === 2 ? 'deposit' : 'other')),
    status: 'matched',
    notes: i % 10 === 0 ? 'Verified with bank statement' : undefined,
  })),
  ...Array.from({ length: 20 }, (_, i) => ({
    id: `u${i + 91}`,
    date: new Date(2024, 4, 1 + i).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
    payer: 'Sunrise Realty',
    payee: `Party ${i}`,
    amount: 25000 + (i * 1000),
    type: 'deposit',
    status: 'unmatched',
    notes: 'No matching entry in project records',
  })),
];

// ============================================================
// CA Approvals
// ============================================================

export const caApprovals = [
  {
    id: 'ca-1',
    projectId: 'proj-sunrise',
    quarter: 'Q1',
    year: 2024,
    draftFigures: {
      totalCollections: 152000000,
      totalDeposits: 219500000,
      totalShortfall: 67500000,
    },
    comments: 'Draft for review - pending CA verification',
  },
  {
    id: 'ca-2',
    projectId: 'proj-prime',
    quarter: 'Q1',
    year: 2024,
    draftFigures: {
      totalCollections: 125000000,
      totalDeposits: 197000000,
      totalShortfall: 72000000,
    },
    comments: 'Draft for review - pending CA verification',
  },
];

// ============================================================
// Activity Log
// ============================================================

export const activityLog = [
  {
    id: 'a1',
    date: '20-01-2024 10:30',
    actor: 'Developer',
    action: 'Flat updated',
    detail: 'Flat F05 received payment of ₹50,00,000',
  },
  {
    id: 'a2',
    date: '19-01-2024 14:15',
    actor: 'CA',
    action: 'Entry reviewed',
    detail: 'Reviewed unmatched entry TXNU003',
  },
  {
    id: 'a3',
    date: '18-01-2024 09:45',
    actor: 'Auditor',
    action: 'Document uploaded',
    detail: 'RERA certificate uploaded for Sunrise Gardens',
  },
  {
    id: 'a4',
    date: '17-01-2024 16:20',
    actor: 'Developer',
    action: 'Bank statement imported',
    detail: 'Imported March 2024 bank statement - 45 entries',
  },
  {
    id: 'a5',
    date: '16-01-2024 11:10',
    actor: 'CA',
    action: 'Approval submitted',
    detail: 'Q1 2024 approval submitted for Prime Heights',
  },
];

// Exported types for ledger-context
export type LedgerEntry = BankEntry;
export type LedgerProject = Project;

// Re-exports for ledger-context
export { projects as DEMO_PROJECTS, bankEntries as DEMO_ENTRIES, activityLog as INITIAL_ACTIVITY };


export interface BankEntry {
  id: string;
  transactionId: string;
  date: string;
  amount: number;
  type: 'deposit' | 'withdrawal' | 'transfer';
  description: string;
  status: BankEntryStatus;
  suggestedFlatId?: string;
  confidence: 'high' | 'medium' | 'low';
  owner?: 'developer' | 'ca' | 'tenant';
  comments?: string;
  projectId?: string;
  reference?: string;
}

export interface Transaction {
  id: string;
  date: string;
  payer: string;
  payee: string;
  amount: number;
  type: 'rent' | 'maintenance' | 'deposit' | 'sale' | 'refund' | 'other';
  status: 'matched' | 'unmatched' | 'under-review';
  notes?: string;
}


export interface CAApproval {
  id: string;
  projectId: string;
  quarter: string;
  year: number;
  draftFigures: {
    totalCollections: number;
    totalDeposits: number;
    totalShortfall: number;
  };
  approvedFigures?: {
    totalCollections: number;
    totalDeposits: number;
    totalShortfall: number;
  };
  approvedAt?: string;
  approvedBy?: string;
  comments?: string;
}