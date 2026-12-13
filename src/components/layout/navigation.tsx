"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";
import { Menu, LogOut, Users, Settings, Calendar, BarChart2, Shield, Folder, UserCheck, AlertTriangle } from "lucide-react";

export function Navigation() {
  const [role, setRole] = React.useState<'developer' | 'ca' | 'auditor'>('developer');
  const [showMenu, setShowMenu] = React.useState(false);

  const roleOptions = [
    { value: 'developer' as const, label: 'Developer' },
    { value: 'ca' as const, label: 'Chartered Accountant' },
    { value: 'auditor' as const, label: 'Auditor (Read-only)' },
  ];

  return (
    <div className="bg-background border-b border-border">
      <div className="p-4 flex items-center justify-between">
        <h1 className="text-xl font-bold">ProjectLedger</h1>
        <div className="flex items-center gap-2">
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as any)}
            className="rounded px-3 py-1 text-sm border border-border"
          >
            {roleOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <button onClick={() => setShowMenu(true)} className="p-2 rounded hover:bg-muted/50">
            <Settings className="h-4 w-4" />
          </button>
        </div>
      </div>

      {showMenu && (
        <div className="p-2 bg-muted rounded">
          {roleOptions.map((opt) => (
            <div
              key={opt.value}
              className="cursor-pointer px-2 py-1 rounded text-sm {role === opt.value ? 'bg-primary/20' : ''}"
              onClick={() => setRole(opt.value)}
            >
              {opt.label}
            </div>
          ))}
        </div>
      )}

      <div className="p-4 border-t border-border">
        <h2 className="text-sm font-medium text-muted-foreground">ProjectLedger</h2>
        <p className="text-xs text-muted-foreground">{role} role</p>
      </div>
    </div>
  );
}