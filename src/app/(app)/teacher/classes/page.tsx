import Link from "next/link";

import { withServerDb } from "../../../../db/server.ts";
import {
  getTeacherClasses,
  listSubjects,
  type SubjectOption,
  type TeacherClassSummary,
} from "../../../../modules/analytics/queries.ts";
import { Alert } from "../../../../components/ui/alert.tsx";
import { Badge } from "../../../../components/ui/badge.tsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card.tsx";
import { StateFeedback } from "../../../../components/shared/state-feedback.tsx";
import { CreateClassForm } from "../../../../components/classroom/create-class-form.tsx";
import { getServerSession } from "../../../../modules/auth/session.ts";

function defaultAcademicYear(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth();
  return month >= 6 ? `${year}/${year + 1}` : `${year - 1}/${year}`;
}

export default async function TeacherClassesPage() {
  let classes: TeacherClassSummary[] = [];
  let subjects: SubjectOption[] = [];
  let failed = false;
  try {
    const session = await getServerSession();
    if (!session || session.user.role !== "teacher") {
      failed = true;
    } else {
      const data = await withServerDb(async (db) => {
        const [classRows, subjectRows] = await Promise.all([
          getTeacherClasses(db, session.user.id),
          listSubjects(db),
        ]);
        return { classRows, subjectRows };
      });
      classes = data.classRows;
      subjects = data.subjectRows;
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
      ) : (
        <>
          <Card id="buat-kelas">
            <CardHeader>
              <CardTitle id="buat-kelas-heading">Buat Kelas Baru</CardTitle>
              <CardDescription>
                Kelas baru akan mendapatkan kode pendaftaran unik secara otomatis.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {subjects.length === 0 ? (
                <Alert variant="warning" role="status">
                  Belum ada data mata pelajaran yang tersedia. Hubungi admin sekolah untuk
                  menyiapkan data mata pelajaran sebelum membuat kelas.
                </Alert>
              ) : null}
              <CreateClassForm
                subjects={subjects}
                defaultAcademicYear={defaultAcademicYear()}
              />
            </CardContent>
          </Card>

          {classes.length === 0 ? (
            <StateFeedback
              title="Anda belum memiliki kelas"
              description="Kelas yang Anda buat akan tampil di halaman ini beserta kode pendaftarannya."
              action={
                subjects.length > 0 ? (
                  <Link
                    href="#buat-kelas"
                    className="text-sm font-medium text-[var(--brand-primary)] underline"
                  >
                    Buat Kelas Pertama
                  </Link>
                ) : undefined
              }
            />
          ) : (
            <section aria-labelledby="daftar-kelas-heading" className="flex flex-col gap-3">
              <h2 id="daftar-kelas-heading" className="text-2xl font-semibold">
                Daftar Kelas
              </h2>
              <ul className="flex flex-col gap-3">
                {classes.map((item) => (
                  <li key={item.id}>
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-4">
                      <div>
                        <Link
                          href={`/teacher/classes/${item.id}`}
                          className="font-semibold text-[var(--brand-primary)] underline-offset-2 hover:underline"
                        >
                          {item.name}
                        </Link>
                        <p className="text-sm text-[var(--text-secondary)]">
                          {item.academicYear} · {item.activeStudentCount} siswa aktif
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-2">
                        <Badge variant={item.isActive ? "safe" : "hazard"}>
                          {item.isActive ? "Aktif" : "Diarsipkan"}
                        </Badge>
                        {item.activeCode ? (
                          <Badge variant="info">
                            <span className="mono">{item.activeCode}</span>
                          </Badge>
                        ) : (
                          <Badge>Belum ada kode</Badge>
                        )}
                        <Link
                          href={`/teacher/classes/${item.id}`}
                          className="text-sm font-medium text-[var(--brand-primary)] underline"
                        >
                          Kelola Kelas
                        </Link>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </>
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
