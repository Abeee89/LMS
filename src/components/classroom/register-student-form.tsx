"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Alert } from "../ui/alert.tsx";
import { Button } from "../ui/button.tsx";
import { Input, Label } from "../ui/input.tsx";
import { enrollmentErrorMessage } from "../../modules/classroom/enrollment-messages.ts";

export function RegisterStudentForm() {
  const router = useRouter();
  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [classCode, setClassCode] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmitting(true);
    try {
      const response = await fetch("/api/v1/auth/register-student", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, email, password, classCode }),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        setError(
          enrollmentErrorMessage(body?.error?.code, body?.error?.message),
        );
        return;
      }
      const className = body?.data?.enrolledClass?.name ?? "kelas";
      setSuccess(`Berhasil bergabung ke kelas ${className}.`);
      router.replace("/dashboard");
      router.refresh();
    } catch {
      setError("Pendaftaran gagal. Periksa koneksi internet Anda dan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4"
      aria-label="Formulir Daftar Siswa"
    >
      {error ? (
        <Alert variant="danger" role="alert">
          {error}
        </Alert>
      ) : null}
      {success ? (
        <Alert variant="success" role="status">
          {success}
        </Alert>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="register-name">Nama Lengkap</Label>
        <Input
          id="register-name"
          name="name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          autoComplete="name"
          minLength={2}
          maxLength={120}
          required
          disabled={submitting}
          invalid={Boolean(error)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="register-email">Email Sekolah</Label>
        <Input
          id="register-email"
          name="email"
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          maxLength={255}
          required
          disabled={submitting}
          invalid={Boolean(error)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="register-password">Kata Sandi</Label>
        <Input
          id="register-password"
          name="password"
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="new-password"
          minLength={8}
          maxLength={128}
          required
          disabled={submitting}
          invalid={Boolean(error)}
        />
      </div>

      <div className="flex flex-col gap-1.5">
        <Label htmlFor="register-class-code">Kode Kelas (Guru)</Label>
        <Input
          id="register-class-code"
          name="classCode"
          value={classCode}
          onChange={(event) => setClassCode(event.target.value.toUpperCase())}
          autoComplete="off"
          inputMode="text"
          minLength={6}
          maxLength={16}
          className="mono uppercase"
          placeholder="SMKNB26A"
          required
          disabled={submitting}
          invalid={Boolean(error)}
          aria-describedby="register-class-code-help"
        />
        <p id="register-class-code-help" className="text-xs text-[var(--text-secondary)]">
          Minta kode kelas 6-8 karakter dari guru pengampu Anda.
        </p>
      </div>

      <Button type="submit" disabled={submitting}>
        {submitting ? "Memverifikasi Kode Kelas..." : "Daftar Sekarang & Gabung Kelas"}
      </Button>

      <p className="text-sm text-[var(--text-secondary)]">
        Sudah punya akun?{" "}
        <Link href="/login" className="font-medium text-[var(--brand-primary)] underline">
          Masuk di sini
        </Link>
      </p>
    </form>
  );
}
