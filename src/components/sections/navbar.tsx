"use client";

import * as React from "react";
import Link from "next/link";
import { Building2, Menu, X, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

const links = [
  { name: "Features", href: "#features" },
  { name: "How it works", href: "#how-it-works" },
  { name: "Projects", href: "#projects" },
  { name: "Pricing", href: "#pricing" },
];

export function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <div className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/60">
      <div className="border-b border-border/50 bg-background/90 backdrop-blur supports-[backdrop-filter]:bg-background/70">
        <div className="mx-auto max-w-7xl flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-sm">
              <Building2 className="h-5 w-5" />
            </div>
            <span className="font-semibold tracking-tight text-foreground">Project<span className="text-primary">Ledger</span></span>
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            <nav className="flex items-center gap-6 text-sm font-medium">
              {links.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.name}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <Link href="/login" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                Log in
              </Link>
              <Link
                href="/dashboard"
                className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90 hover:-translate-y-0.5"
              >
                Start free trial
              </Link>
            </div>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setOpen((prev) => !prev)}
              className="rounded-full h-8 w-8 p-0"
              aria-label="Toggle navigation menu"
            >
              {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-b border-border/50 bg-background">
          <div className="px-4 py-4 space-y-3">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium rounded-xl transition-colors hover:bg-muted hover:text-primary"
              >
                {link.name}
              </Link>
            ))}
            <div className="px-4 space-y-2 border-t border-border/50 pt-4">
              <Link
                href="/login"
                onClick={() => setOpen(false)}
                className="block px-3 py-2.5 text-sm font-medium rounded-xl text-muted-foreground transition-colors hover:bg-muted hover:text-primary"
              >
                Log in
              </Link>
              <Link
                href="/dashboard"
                onClick={() => setOpen(false)}
                className="block w-full text-center px-4 py-3 text-sm font-semibold rounded-xl bg-primary text-primary-foreground shadow-lg shadow-primary/25 transition-all hover:bg-primary/90"
              >
                Start free trial <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
