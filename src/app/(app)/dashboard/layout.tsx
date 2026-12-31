import { ProtectedShell } from "../protected-shell.tsx";

export default function StudentLayout({ children }: { children: React.ReactNode }) {
  return <ProtectedShell role="student">{children}</ProtectedShell>;
}
