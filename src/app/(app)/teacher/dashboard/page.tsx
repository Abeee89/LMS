import Link from "next/link";

import { withServerDb } from "../../../../db/server.ts";
import { getTeacherDashboard } from "../../../../modules/analytics/queries.ts";
import { MetricCard } from "../../../../components/dashboard/metric-card.tsx";
import { StateFeedback } from "../../../../components/shared/state-feedback.tsx";
import { Alert } from "../../../../components/ui/alert.tsx";
import { Badge } from "../../../../components/ui/badge.tsx";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../../components/ui/card.tsx";
import { getServerSession } from "../../../../modules/auth/session.ts";
import { UnauthorizedError } from "../../../../lib/errors.ts";

export default async function TeacherDashboardPage() {
  let data: Awaited<ReturnType<typeof getTeacherDashboard>> | null = null;
  let errorMessage: string | null = null;

  try {
    const session = await getServerSession();
    if (!session) {
      throw new UnauthorizedError();
    }
    const current = session.user;
    if (current.role !== "teacher") {
      throw new UnauthorizedError();
    }
    data = await withServerDb((db) =>
      getTeacherDashboard(db, current.id, current.name),
    );
  } catch {
    errorMessage = "Data kelas gagal dimuat. Silakan coba beberapa saat lagi.";
  }

  if (errorMessage || !data) {
    return (
      <div className="flex flex-col gap-6">
        <h1 className="text-3xl font-bold">Dasbor Guru</h1>
        <Alert variant="danger" role="alert">
          {errorMessage ?? "Data kelas gagal dimuat. Silakan coba beberapa saat lagi."}
        </Alert>
      </div>
    );
  }

  if (data.classes.length === 0) {
    return (
      <div className="flex flex-col gap-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-3xl font-bold">Dasbor Guru</h1>
            <p className="text-sm text-[var(--text-secondary)]">
              Selamat datang, {data.teacher.name}
            </p>
          </div>
          <Link
            href="/teacher/classes"
            className="inline-flex min-h-11 items-center rounded-[var(--radius-control)] bg-[var(--brand-primary)] px-4 text-sm font-medium text-white"
          >
            Buat Kelas Pertama
          </Link>
        </div>
        <StateFeedback
          title="Anda belum memiliki kelas aktif"
          description="Buat kelas pertama untuk menghasilkan kode pendaftaran siswa."
          action={
            <Link
              href="/teacher/classes"
              className="text-sm font-medium text-[var(--brand-primary)] underline"
            >
              Buat Kelas Pertama
            </Link>
          }
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-bold">Dasbor Guru</h1>
          <p className="text-sm text-[var(--text-secondary)]">
            Selamat datang, {data.teacher.name}
          </p>
        </div>
        <Link
          href="/teacher/classes"
          className="inline-flex min-h-11 items-center rounded-[var(--radius-control)] bg-[var(--brand-primary)] px-4 text-sm font-medium text-white"
        >
          Kelola Kelas
        </Link>
      </div>

      <section aria-labelledby="teacher-metrics-heading" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <h2 id="teacher-metrics-heading" className="sr-only">
          Ringkasan Guru
        </h2>
        <MetricCard label="Kelas Aktif" value={data.totals.activeClasses} />
        <MetricCard label="Siswa Aktif" value={data.totals.activeStudents} />
        <MetricCard label="Modul Terbit" value={data.totals.publishedModules} />
        <MetricCard label="Materi" value={data.totals.materials} />
      </section>

      <section aria-labelledby="teacher-classes-heading" className="flex flex-col gap-4">
        <h2 id="teacher-classes-heading" className="text-2xl font-semibold">
          Kelas Aktif
        </h2>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.classes.map((item) => (
            <Card key={item.id}>
              <CardHeader className="flex flex-wrap items-start justify-between gap-2">
                <div>
                  <CardTitle>{item.name}</CardTitle>
                  <CardDescription>Tahun Ajaran {item.academicYear}</CardDescription>
                </div>
                <Badge variant={item.isActive ? "safe" : "hazard"}>
                  {item.isActive ? "Aktif" : "Nonaktif"}
                </Badge>
              </CardHeader>
              <CardContent className="flex flex-col gap-2 text-sm">
                <p>
                  <span className="font-semibold mono">{item.activeStudentCount}</span>{" "}
                  siswa aktif
                </p>
                <p>
                  Kode:{" "}
                  {item.activeCode ? (
                    <span className="mono">{item.activeCode}</span>
                  ) : (
                    <span className="text-[var(--text-secondary)]">Belum ada kode aktif</span>
                  )}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>Modul &amp; Evaluasi</CardTitle>
          <CardDescription>
            Ringkasan evaluasi siswa belum tersedia hingga modul penilaian diimplementasikan.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Link
            href="/teacher/classes"
            className="text-sm font-medium text-[var(--brand-primary)] underline"
          >
            Buka Kelas &amp; Kode
          </Link>
        </CardContent>
      </Card>
    </div>
  );
}
