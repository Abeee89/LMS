import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../../components/ui/card.tsx";
import { Alert } from "../../../components/ui/alert.tsx";
import { StateFeedback } from "../../../components/shared/state-feedback.tsx";
import { JoinClassForm } from "../../../components/classroom/join-class-form.tsx";
import { withServerDb } from "../../../db/server.ts";
import { getServerSession } from "../../../modules/auth/session.ts";
import {
  listActiveStudentClasses,
  type StudentClassMembership,
} from "../../../modules/classroom/membership.ts";

export default async function StudentDashboardPage() {
  let classes: StudentClassMembership[] = [];
  let failed = false;
  try {
    const session = await getServerSession();
    if (!session || session.user.role !== "student") {
      failed = true;
    } else {
      classes = await withServerDb((db) =>
        listActiveStudentClasses(db, session.user.id),
      );
    }
  } catch {
    failed = true;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Beranda</h1>
        <p className="text-sm text-[var(--text-secondary)]">
          Dasbor Siswa — gabung kelas dan lihat kelas terdaftar Anda.
        </p>
      </div>

      <Card id="gabung-kelas">
        <CardHeader>
          <CardTitle id="gabung-kelas-heading">Gabung Kode Kelas</CardTitle>
          <CardDescription>
            Masukkan kode kelas dari guru untuk mendaftar ke kelas.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <JoinClassForm />
        </CardContent>
      </Card>

      {failed ? (
        <Alert variant="danger" role="alert">
          Data kelas gagal dimuat. Silakan coba beberapa saat lagi.
        </Alert>
      ) : classes.length === 0 ? (
        <StateFeedback
          title="Belum terdaftar di kelas"
          description="Belum terdaftar di kelas mana pun. Masukkan kode kelas dari guru Anda."
        />
      ) : (
        <section aria-labelledby="kelas-terdaftar-heading" className="flex flex-col gap-3">
          <h2 id="kelas-terdaftar-heading" className="text-2xl font-semibold">
            Kelas Terdaftar
          </h2>
          <ul className="flex flex-col gap-3">
            {classes.map((item) => (
              <li key={item.id}>
                <div className="rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-4">
                  <p className="font-semibold">{item.name}</p>
                  <p className="text-sm text-[var(--text-secondary)]">
                    {item.subjectName} · Tahun Ajaran {item.academicYear} · Guru:{" "}
                    {item.teacherName}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
