"use client";

import * as React from "react";
import { Button } from "@/components/ui/button";

export interface SidebarNavItem {
  title: string;
  href: string;
  role: 'developer' | 'ca' | 'auditor';
}

export const sidebarNavItems: SidebarNavItem[] = [
  { title: 'Dashboard', href: '/', role: 'developer' },
  { title: 'Portfolio', href: '/portfolio', role: 'developer' },
  { title: 'Project Overview', href: '/project', role: 'developer' },
  { title: 'Import', href: '/import', role: 'developer' },
  { title: 'Reconciliation', href: '/reconciliation', role: 'developer' },
  { title: 'Exceptions', href: '/exceptions', role: 'developer' },
  { title: 'Units', href: '/units', role: 'developer' },
  { title: 'Documents', href: '/documents', role: 'developer' },
  { title: 'Quarterly Report', href: '/report', role: 'developer' },
  { title: 'Activity Log', href: '/activity', role: 'developer' },
  { title: 'Settings', href: '/settings', role: 'developer' },
];

export function Sidebar() {
  const [role, setRole] = React.useState<'developer' | 'ca' | 'auditor'>('developer');

  return (
    <div className="h-screen w-64 bg-background border-r border-border">
      <div className="h-full p-4 flex flex-col gap-2">
        {sidebarNavItems
          .filter((item) => item.role === role)
          .map((item) => (
            <Button
              key={item.title}
              variant="outline"
              className="w-full text-left text-sm font-medium rounded px-3 py-2 hover:bg-muted/50"
              onClick={() => {
                setRole(item.role);
                window.location.href = item.href;
              }}
            >
              {item.title}
            </Button>
          ))}
        <Button
          key="dashboard"
          variant="outline"
          className="w-full text-left text-sm font-medium rounded px-3 py-2 hover:bg-muted/50"
          onClick={() => {
            setRole('developer');
            window.location.href = '/';
          }}
        >
          Dashboard
        </Button>
      </div>
    </div>
  );
}