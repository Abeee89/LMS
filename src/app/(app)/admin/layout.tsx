import { ProtectedShell } from "../protected-shell.tsx";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return <ProtectedShell role="admin">{children}</ProtectedShell>;
}
