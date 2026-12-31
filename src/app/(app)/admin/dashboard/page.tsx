import { withServerDb } from "../../../../db/server.ts";
import { getAdminSummary } from "../../../../modules/analytics/queries.ts";
import { MetricCard } from "../../../../components/dashboard/metric-card.tsx";
import { Alert } from "../../../../components/ui/alert.tsx";
import { Card, CardContent, CardHeader, CardTitle } from "../../../../components/ui/card.tsx";

export default async function AdminDashboardPage() {
  let summary: Awaited<ReturnType<typeof getAdminSummary>> | null = null;
  let failed = false;
  try {
    summary = await withServerDb((db) => getAdminSummary(db));
  } catch {
    failed = true;
  }

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-3xl font-bold">Dasbor Admin</h1>
        <p className="text-sm text-[var(--text-secondary)]">Ringkasan sistem</p>
      </div>

      {failed || !summary ? (
        <Alert variant="danger" role="alert">
          Gagal memuat status layanan sistem. Periksa koneksi database atau muat ulang.
        </Alert>
      ) : (
        <>
          <section aria-labelledby="admin-summary-heading" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            <h2 id="admin-summary-heading" className="sr-only">
              Ringkasan Sistem
            </h2>
            <MetricCard label="Total Siswa" value={summary.students} />
            <MetricCard label="Total Guru" value={summary.teachers} />
            <MetricCard label="Total Kelas" value={summary.classes} />
            <MetricCard label="Total Modul" value={summary.modules} />
            <MetricCard label="Total Materi" value={summary.materials} />
          </section>
        </>
      )}

      <Card>
        <CardHeader>
          <CardTitle>Kesehatan Layanan</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-[var(--text-secondary)]">
            Data aktivitas audit dan indeks RAG tersedia pada milestone berikutnya.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
