"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useRouter } from "next/navigation";

import { Alert } from "../ui/alert.tsx";
import { Button } from "../ui/button.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card.tsx";
import { Input, Label } from "../ui/input.tsx";

export function UpdateClassForm({
  classId,
  initialName,
  initialIsActive,
}: {
  classId: string;
  initialName: string;
  initialIsActive: boolean;
}) {
  const router = useRouter();
  const [name, setName] = React.useState(initialName);
  const [isActive, setIsActive] = React.useState(initialIsActive);
  const [submitting, setSubmitting] = React.useState(false);
  const [archiving, setArchiving] = React.useState(false);
  const [archiveOpen, setArchiveOpen] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  async function patchClass(body: Record<string, unknown>): Promise<boolean> {
    const response = await fetch(`/api/v1/classes/${classId}`, {
      method: "PATCH",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(body),
    });
    const payload = await response.json().catch(() => null);
    if (!response.ok) {
      setError(payload?.error?.message ?? "Perubahan kelas gagal disimpan. Silakan coba lagi.");
      return false;
    }
    return true;
  }

  async function handleRename(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setSubmitting(true);
    try {
      if (await patchClass({ name })) {
        setSuccess("Nama kelas berhasil diperbarui.");
        router.refresh();
      }
    } catch {
      setError("Perubahan kelas gagal disimpan. Periksa koneksi internet Anda dan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  async function handleArchive(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);
    setArchiving(true);
    try {
      if (await patchClass({ isActive: false })) {
        setIsActive(false);
        setArchiveOpen(false);
        setSuccess("Kelas berhasil diarsipkan. Kode dan data siswa tetap tersimpan.");
        router.refresh();
      }
    } catch {
      setError("Kelas gagal diarsipkan. Periksa koneksi internet Anda dan coba lagi.");
    } finally {
      setArchiving(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Pengaturan Kelas</CardTitle>
        <CardDescription>
          Perbarui nama kelas atau arsipkan kelas yang sudah tidak digunakan.
        </CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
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
        {!isActive ? (
          <Alert variant="warning" role="status">
            Kelas ini sudah diarsipkan. Kode pendaftaran tidak dapat digunakan dan kelas tidak
            ditampilkan sebagai kelas aktif.
          </Alert>
        ) : null}

        <form onSubmit={handleRename} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="edit-class-name">Nama Kelas</Label>
            <Input
              id="edit-class-name"
              name="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              minLength={2}
              maxLength={120}
              required
              disabled={submitting || archiving}
              invalid={Boolean(error)}
            />
          </div>
          <div>
            <Button type="submit" disabled={submitting || archiving || name.trim() === initialName}>
              {submitting ? "Menyimpan..." : "Simpan Nama"}
            </Button>
          </div>
        </form>

        <div className="border-t border-[var(--border-default)] pt-4">
          <Dialog.Root open={archiveOpen} onOpenChange={setArchiveOpen}>
            <Dialog.Trigger asChild>
              <Button type="button" variant="destructive" disabled={!isActive || submitting || archiving}>
                Arsipkan Kelas
              </Button>
            </Dialog.Trigger>
            <Dialog.Portal>
              <Dialog.Overlay className="fixed inset-0 z-40 bg-slate-900/40" />
              <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-lg">
                <Dialog.Title className="text-lg font-semibold text-[var(--text-primary)]">
                  Arsipkan Kelas
                </Dialog.Title>
                <Dialog.Description className="mt-1 text-sm text-[var(--text-secondary)]">
                  Kelas akan ditandai nonaktif. Kode pendaftaran dan data siswa tetap
                  tersimpan, tetapi kelas tidak lagi tampil sebagai kelas aktif. Tindakan
                  ini tidak dapat dibatalkan dari halaman ini.
                </Dialog.Description>
                <form onSubmit={handleArchive} className="mt-4 flex flex-wrap justify-end gap-2">
                  <Dialog.Close asChild>
                    <Button type="button" variant="secondary" disabled={archiving}>
                      Batal
                    </Button>
                  </Dialog.Close>
                  <Button type="submit" variant="destructive" disabled={archiving}>
                    {archiving ? "Mengarsipkan..." : "Ya, Arsipkan Kelas"}
                  </Button>
                </form>
              </Dialog.Content>
            </Dialog.Portal>
          </Dialog.Root>
        </div>
      </CardContent>
    </Card>
  );
}
