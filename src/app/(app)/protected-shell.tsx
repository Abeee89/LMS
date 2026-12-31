import { redirect } from "next/navigation";

import { SidebarNav } from "../../components/layout/sidebar-nav.tsx";
import { getNavItems } from "../../components/layout/navigation.ts";
import { getServerSession } from "../../modules/auth/session.ts";
import { requireRoleSession } from "../../modules/auth/guards.ts";
import type { UserRole } from "../../lib/rbac.ts";

const ROLE_LABEL: Record<UserRole, string> = {
  admin: "Admin",
  teacher: "Guru",
  student: "Siswa",
};

export async function ProtectedShell({
  role,
  children,
}: {
  role: UserRole;
  children: React.ReactNode;
}) {
  let session;
  try {
    session = await getServerSession();
  } catch {
    session = null;
  }

  if (!session) {
    redirect("/login");
  }

  let current;
  try {
    current = requireRoleSession(session, [role]);
  } catch {
    redirect("/forbidden");
  }

  const items = getNavItems(role);

  return (
    <div className="flex min-h-screen flex-col lg:flex-row">
      <SidebarNav
        items={items}
        institution="SMK Nasional Berbah — Fase E"
        roleLabel={`Ruang ${ROLE_LABEL[role]}`}
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-4 border-b border-[var(--border-default)] bg-[var(--bg-surface)] px-4 py-3 sm:px-6">
          <p className="text-sm font-medium text-[var(--text-secondary)]">
            Dasar Teknik Ketenagalistrikan
          </p>
          <p className="text-sm text-[var(--text-secondary)]">
            {current.user.name} · {ROLE_LABEL[role]}
          </p>
        </header>
        <main className="flex-1 p-4 sm:p-6" id="main-content">
          {children}
        </main>
      </div>
    </div>
  );
}
