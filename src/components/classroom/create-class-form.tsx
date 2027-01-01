"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Alert } from "../ui/alert.tsx";
import { Button } from "../ui/button.tsx";
import { Input, Label } from "../ui/input.tsx";

interface SubjectOption {
  id: string;
  code: string;
  name: string;
}

interface CreatedClass {
  id: string;
  name: string;
  code: string;
}

const SELECT_CLASSES =
  "h-11 w-full rounded-[var(--radius-control)] border border-[var(--border-default)] bg-white px-3 text-sm text-[var(--text-primary)]";

export function CreateClassForm({
  subjects,
  defaultAcademicYear,
}: {
  subjects: SubjectOption[];
  defaultAcademicYear: string;
}) {
  const router = useRouter();
  const [name, setName] = React.useState("");
  const [subjectId, setSubjectId] = React.useState(subjects[0]?.id ?? "");
  const [academicYear, setAcademicYear] = React.useState(defaultAcademicYear);
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [created, setCreated] = React.useState<CreatedClass | null>(null);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setCreated(null);
    setSubmitting(true);
    try {
      const response = await fetch("/api/v1/classes", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ name, subjectId, academicYear }),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        setError(
          body?.error?.message ?? "Kelas gagal dibuat. Silakan periksa kembali data Anda.",
        );
        return;
      }
      const data = body?.data;
      setCreated({
        id: data.id,
        name: data.name,
        code: data.initialClassCode?.code ?? "",
      });
      setName("");
      router.refresh();
    } catch {
      setError("Kelas gagal dibuat. Periksa koneksi internet Anda dan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4" aria-labelledby="buat-kelas-heading">
      {error ? (
        <Alert variant="danger" role="alert">
          {error}
        </Alert>
      ) : null}

      {created ? (
        <Alert variant="success" role="status">
          <span>
            Kelas <strong>{created.name}</strong> berhasil dibuat. Kode kelas awal:{" "}
            <span className="mono font-semibold">{created.code}</span>.{" "}
            <Link
              href={`/teacher/classes/${created.id}`}
              className="font-medium underline"
            >
              Buka detail kelas
            </Link>
          </span>
        </Alert>
      ) : null}

      <div className="grid gap-4 md:grid-cols-3">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="class-name">Nama Kelas</Label>
          <Input
            id="class-name"
            name="name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            placeholder="Contoh: X TITL 1"
            minLength={2}
            maxLength={120}
            required
            disabled={submitting}
            invalid={Boolean(error)}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="class-subject">Mata Pelajaran</Label>
          <select
            id="class-subject"
            name="subjectId"
            value={subjectId}
            onChange={(event) => setSubjectId(event.target.value)}
            className={SELECT_CLASSES}
            required
            disabled={submitting || subjects.length === 0}
          >
            {subjects.length === 0 ? (
              <option value="">Belum ada mata pelajaran</option>
            ) : (
              subjects.map((subject) => (
                <option key={subject.id} value={subject.id}>
                  {subject.name} ({subject.code})
                </option>
              ))
            )}
          </select>
        </div>

        <div className="flex flex-col gap-1.5">
          <Label htmlFor="class-academic-year">Tahun Ajaran</Label>
          <Input
            id="class-academic-year"
            name="academicYear"
            value={academicYear}
            onChange={(event) => setAcademicYear(event.target.value)}
            placeholder="2026/2027"
            minLength={4}
            maxLength={20}
            required
            disabled={submitting}
            invalid={Boolean(error)}
          />
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <Button type="submit" disabled={submitting || subjects.length === 0}>
          {submitting ? "Menyimpan..." : "Buat Kelas"}
        </Button>
        <p className="text-xs text-[var(--text-secondary)]">
          Sistem akan membuat kode pendaftaran unik secara otomatis.
        </p>
      </div>
    </form>
  );
}
