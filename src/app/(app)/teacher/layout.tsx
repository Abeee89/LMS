import { ProtectedShell } from "../protected-shell.tsx";

export default function TeacherLayout({ children }: { children: React.ReactNode }) {
  return <ProtectedShell role="teacher">{children}</ProtectedShell>;
}
