import Link from "next/link";

export default function ForbiddenPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-bold">403 — Akses Ditolak</h1>
      <p className="text-sm text-[var(--text-secondary)]">
        Anda tidak memiliki izin untuk membuka halaman ini.
      </p>
      <Link
        href="/"
        className="inline-flex min-h-11 items-center justify-center rounded-[var(--radius-control)] bg-[var(--brand-primary)] px-4 text-sm font-medium text-white"
      >
        Kembali ke dasbor saya
      </Link>
    </main>
  );
}
