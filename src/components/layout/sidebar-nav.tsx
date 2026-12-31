"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";

import { cn } from "../../lib/cn.ts";
import { Button } from "../ui/button.tsx";
import type { NavItem } from "./navigation.ts";

export function SidebarNav({
  items,
  institution,
  roleLabel,
}: {
  items: NavItem[];
  institution: string;
  roleLabel: string;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="flex items-center justify-between border-b border-[var(--border-default)] bg-[var(--bg-surface)] p-4 lg:hidden">
        <div>
          <p className="text-sm font-semibold">{institution}</p>
          <p className="text-xs text-[var(--text-secondary)]">{roleLabel}</p>
        </div>
        <Button
          variant="outline"
          size="sm"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Tutup navigasi" : "Buka navigasi"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X aria-hidden="true" size={18} /> : <Menu aria-hidden="true" size={18} />}
        </Button>
      </div>

      <nav
        id="mobile-nav"
        aria-label="Navigasi Utama"
        className={cn(
          "flex flex-col gap-1 border-b border-[var(--border-default)] bg-[var(--bg-surface)] p-4 lg:sticky lg:top-0 lg:h-screen lg:w-60 lg:border-r lg:border-b-0",
          open ? "block" : "hidden lg:block",
        )}
      >
        <div className="mb-4 hidden lg:block">
          <p className="text-sm font-semibold">{institution}</p>
          <p className="text-xs text-[var(--text-secondary)]">{roleLabel}</p>
        </div>
        <ul className="flex flex-col gap-1">
          {items.map((item) => {
            const active = pathname === item.href;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "block rounded-[var(--radius-control)] px-3 py-2 text-sm",
                    active
                      ? "bg-[var(--brand-primary)] text-white"
                      : "text-[var(--text-primary)] hover:bg-[var(--bg-subtle)]",
                  )}
                >
                  <span className="font-medium">{item.label}</span>
                  <span
                    className={cn(
                      "block text-xs",
                      active ? "text-blue-100" : "text-[var(--text-secondary)]",
                    )}
                  >
                    {item.description}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </>
  );
}
