"use client";

import * as React from "react";
import { useRouter } from "next/navigation";

import { Alert } from "../ui/alert.tsx";
import { Button } from "../ui/button.tsx";
import { Input, Label } from "../ui/input.tsx";
import { enrollmentErrorMessage } from "../../modules/classroom/enrollment-messages.ts";

export function JoinClassForm() {
  const router = useRouter();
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
      const response = await fetch("/api/v1/enrollments", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ classCode }),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        setError(
          enrollmentErrorMessage(body?.error?.code, body?.error?.message),
        );
        return;
      }
      const className = body?.data?.className ?? "kelas";
      setSuccess(`Berhasil bergabung ke kelas ${className}.`);
      setClassCode("");
      router.refresh();
    } catch {
      setError("Gagal bergabung ke kelas. Periksa koneksi internet Anda dan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col gap-4"
      aria-labelledby="gabung-kelas-heading"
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
        <Label htmlFor="join-class-code">Kode Kelas</Label>
        <Input
          id="join-class-code"
          name="classCode"
          value={classCode}
          onChange={(event) => setClassCode(event.target.value.toUpperCase())}
          autoComplete="off"
          minLength={6}
          maxLength={16}
          className="mono uppercase"
          placeholder="SMKNB26A"
          required
          disabled={submitting}
          invalid={Boolean(error)}
          aria-describedby="join-class-code-help"
        />
        <p id="join-class-code-help" className="text-xs text-[var(--text-secondary)]">
          Masukkan kode kelas 6-16 karakter yang diberikan guru pengampu Anda.
        </p>
      </div>

      <div>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Memverifikasi Kode Kelas..." : "Gabung Kode Kelas"}
        </Button>
      </div>
    </form>
  );
}
