import { StateFeedback } from "../../../components/shared/state-feedback.tsx";

export default function StudentDashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Beranda</h1>
      <StateFeedback
        title="Dasbor Siswa belum tersedia"
        description="Dasbor Siswa (C03-05) belum diimplementasikan pada milestone ini."
      />
    </div>
  );
}
