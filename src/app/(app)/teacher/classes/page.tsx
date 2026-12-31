import Link from "next/link";

import { withServerDb } from "../../../../db/server.ts";
import { getTeacherClasses } from "../../../../modules/analytics/queries.ts";
import { Alert } from "../../../../components/ui/alert.tsx";
import { Badge } from "../../../../components/ui/badge.tsx";
import { StateFeedback } from "../../../../components/shared/state-feedback.tsx";
import { getServerSession } from "../../../../modules/auth/session.ts";

export default async function TeacherClassesPage() {
  let classes: Awaited<ReturnType<typeof getTeacherClasses>> = [];
  let failed = false;
  try {
    const session = await getServerSession();
    if (!session || session.user.role !== "teacher") {
      failed = true;
    } else {
      classes = await withServerDb((db) => getTeacherClasses(db, session.user.id));
    }
  } catch {
    failed = true;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Kelas &amp; Kode</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Daftar kelas yang Anda ampu beserta kode pendaftaran aktif.
        </p>
      </div>

      {failed ? (
        <Alert variant="danger" role="alert">
          Data kelas gagal dimuat. Silakan coba beberapa saat lagi.
        </Alert>
      ) : classes.length === 0 ? (
        <StateFeedback
          title="Belum ada kelas"
          description="Kelas yang Anda buat akan tampil di halaman ini."
        />
      ) : (
        <ul className="flex flex-col gap-3">
          {classes.map((item) => (
            <li key={item.id}>
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-4">
                <div>
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {item.academicYear} · {item.activeStudentCount} siswa aktif
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  {item.activeCode ? (
                    <Badge variant="info">
                      <span className="mono">{item.activeCode}</span>
                    </Badge>
                  ) : (
                    <Badge>Belum ada kode</Badge>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <Link
        href="/teacher/dashboard"
        className="text-sm font-medium text-[var(--brand-primary)] underline"
      >
        Kembali ke Dasbor Guru
      </Link>
    </div>
  );
}
