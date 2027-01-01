import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center gap-4 p-6">
      <h1 className="text-2xl font-bold">Masuk</h1>
      <p className="text-sm text-[var(--text-secondary)]">
        Masuk ke platform Belajar Listrik AI.
      </p>
      <form action="/api/auth/sign-in/email" method="post" className="flex flex-col gap-3">
        <label className="text-sm font-medium" htmlFor="email">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="h-11 rounded-[var(--radius-control)] border border-[var(--border-default)] px-3"
        />
        <label className="text-sm font-medium" htmlFor="password">
          Kata Sandi
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          className="h-11 rounded-[var(--radius-control)] border border-[var(--border-default)] px-3"
        />
        <button
          type="submit"
          className="min-h-11 rounded-[var(--radius-control)] bg-[var(--brand-primary)] px-4 text-sm font-medium text-white"
        >
          Masuk
        </button>
      </form>
      <p className="text-sm text-[var(--text-secondary)]">
        Belum punya akun siswa?{" "}
        <Link href="/register" className="font-medium text-[var(--brand-primary)] underline">
          Daftar dengan Kode Kelas
        </Link>
      </p>
      <Link href="/" className="text-sm text-[var(--brand-primary)] underline">
        Kembali
      </Link>
    </main>
  );
}
