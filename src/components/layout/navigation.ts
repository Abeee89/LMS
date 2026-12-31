import Link from "next/link";

import type { UserRole } from "../../lib/rbac.ts";

export interface NavItem {
  href: string;
  label: string;
  description: string;
}

const NAV: Record<UserRole, NavItem[]> = {
  admin: [
    { href: "/admin/dashboard", label: "Dasbor Admin", description: "Ringkasan sistem" },
    { href: "/admin/users", label: "Pengguna", description: "Manajemen akun & peran" },
  ],
  teacher: [
    { href: "/teacher/dashboard", label: "Dasbor Guru", description: "Ringkasan kelas" },
    { href: "/teacher/classes", label: "Kelas & Kode", description: "Kelola kelas & kode" },
  ],
  student: [
    { href: "/dashboard", label: "Beranda", description: "Dasbor siswa" },
  ],
};

export function getNavItems(role: UserRole): NavItem[] {
  return NAV[role];
}

export function dashboardPathFor(role: UserRole): string {
  return NAV[role][0]!.href;
}

export { Link };
