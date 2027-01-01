import Link from "next/link";

import { withServerDb } from "../../../../../db/server.ts";
import {
  getTeacherClassDetail,
  listClassMembers,
} from "../../../../../modules/analytics/queries.ts";
import { Alert } from "../../../../../components/ui/alert.tsx";
import { Badge } from "../../../../../components/ui/badge.tsx";
import { StateFeedback } from "../../../../../components/shared/state-feedback.tsx";
import { ClassCodeCard } from "../../../../../components/classroom/class-code-card.tsx";
import {
  ClassRoster,
  type RosterMember,
} from "../../../../../components/classroom/class-roster.tsx";
import { UpdateClassForm } from "../../../../../components/classroom/update-class-form.tsx";
import { getServerSession } from "../../../../../modules/auth/session.ts";
import { uuidSchema } from "../../../../../modules/classroom/validation.ts";

export default async function TeacherClassDetailPage({
  params,
}: {
  params: Promise<{ classId: string }>;
}) {
  const { classId } = await params;

  let detail: Awaited<ReturnType<typeof getTeacherClassDetail>> = null;
  let activeMembers: RosterMember[] = [];
  let removedMembers: RosterMember[] = [];
  let failed = false;

  if (!uuidSchema.safeParse(classId).success) {
    failed = false;
  } else {
    try {
      const session = await getServerSession();
      if (!session || session.user.role !== "teacher") {
        failed = true;
      } else {
        detail = await withServerDb(async (db) => {
          const result = await getTeacherClassDetail(db, classId, session.user.id);
          if (result) {
            activeMembers = await listClassMembers(db, result.id, "active");
            removedMembers = await listClassMembers(db, result.id, "removed");
          }
          return result;
        });
      }
    } catch {
      failed = true;
    }
  }

  if (failed) {
    return (
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold">Detail Kelas</h1>
        <Alert variant="danger" role="alert">
          Data kelas gagal dimuat. Silakan coba beberapa saat lagi.
        </Alert>
        <Link
          href="/teacher/classes"
          className="text-sm font-medium text-[var(--brand-primary)] underline"
        >
          Kembali ke Daftar Kelas
        </Link>
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold">Detail Kelas</h1>
        <StateFeedback
          title="Kelas tidak ditemukan"
          description="Kelas yang Anda cari tidak tersedia atau bukan milik Anda."
          action={
            <Link
              href="/teacher/classes"
              className="text-sm font-medium text-[var(--brand-primary)] underline"
            >
              Kembali ke Daftar Kelas
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">{detail.name}</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            {detail.subjectName} · Tahun Ajaran {detail.academicYear}
          </p>
        </div>
        <Badge variant={detail.isActive ? "safe" : "hazard"}>
          {detail.isActive ? "Aktif" : "Diarsipkan"}
        </Badge>
      </div>

      <ClassCodeCard classId={detail.id} initialCodes={detail.activeCodes} />

      <ClassRoster
        classId={detail.id}
        initialActive={activeMembers}
        initialRemoved={removedMembers}
      />

      <UpdateClassForm
        classId={detail.id}
        initialName={detail.name}
        initialIsActive={detail.isActive}
      />

      <Link
        href="/teacher/classes"
        className="text-sm font-medium text-[var(--brand-primary)] underline"
      >
        Kembali ke Daftar Kelas
      </Link>
    </div>
  );
}
