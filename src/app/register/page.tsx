import Link from "next/link";

import { RegisterStudentForm } from "../../components/classroom/register-student-form.tsx";

export default function RegisterPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-bold">Daftar Siswa</h1>
      <p className="text-sm text-[var(--text-secondary)]">
        Buat akun siswa dan gabung kelas dengan kode dari guru pengampu Anda.
      </p>
      <RegisterStudentForm />
      <Link href="/" className="text-sm text-[var(--brand-primary)] underline">
        Kembali
      </Link>
    </main>
  );
}
