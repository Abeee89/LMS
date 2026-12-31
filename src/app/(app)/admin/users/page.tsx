import { StateFeedback } from "../../../../components/shared/state-feedback.tsx";

export default function AdminUsersPage() {
  return (
    <div className="flex flex-col gap-6">
      <h1 className="text-3xl font-bold">Pengguna</h1>
      <StateFeedback
        title="Manajemen pengguna belum tersedia"
        description="Fitur manajemen pengguna dan peran berada di milestone berikutnya."
      />
    </div>
  );
}
