"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useRouter } from "next/navigation";

import { Alert } from "../ui/alert.tsx";
import { Badge } from "../ui/badge.tsx";
import { Button } from "../ui/button.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card.tsx";
import { Input, Label } from "../ui/input.tsx";

export interface ActiveClassCode {
  id: string;
  code: string;
  maxUses: number | null;
  usedCount: number;
  expiresAt: string | null;
  createdAt: string;
}

function formatExpiry(iso: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta",
  }).format(new Date(iso));
}

export function ClassCodeCard({
  classId,
  initialCodes,
}: {
  classId: string;
  initialCodes: ActiveClassCode[];
}) {
  const router = useRouter();
  const [codes, setCodes] = React.useState<ActiveClassCode[]>(initialCodes);
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [maxUses, setMaxUses] = React.useState("");
  const [expiresAt, setExpiresAt] = React.useState("");
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);
  const [copiedCode, setCopiedCode] = React.useState<string | null>(null);

  const activeCode = codes[0] ?? null;

  async function handleCopy(code: string) {
    setError(null);
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      setSuccess("Kode kelas berhasil disalin.");
    } catch {
      setError("Kode gagal disalin otomatis. Salin kode secara manual.");
    }
  }

  async function handleRegenerate(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setSuccess(null);

    let maxUsesValue: number | undefined;
    if (maxUses.trim() !== "") {
      const parsed = Number(maxUses);
      if (!Number.isInteger(parsed) || parsed < 1 || parsed > 500) {
        setError("Batas penggunaan harus bilangan bulat antara 1 dan 500.");
        return;
      }
      maxUsesValue = parsed;
    }

    let expiresAtValue: string | undefined;
    if (expiresAt.trim() !== "") {
      const parsedDate = new Date(expiresAt);
      if (Number.isNaN(parsedDate.getTime()) || parsedDate.getTime() <= Date.now()) {
        setError("Waktu kedaluwarsa harus di masa depan.");
        return;
      }
      expiresAtValue = parsedDate.toISOString();
    }

    setSubmitting(true);
    try {
      const response = await fetch(`/api/v1/classes/${classId}/codes`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          deactivatePrevious: true,
          ...(maxUsesValue !== undefined ? { maxUses: maxUsesValue } : {}),
          ...(expiresAtValue !== undefined ? { expiresAt: expiresAtValue } : {}),
        }),
      });
      const body = await response.json().catch(() => null);
      if (!response.ok) {
        setError(body?.error?.message ?? "Kode kelas gagal diperbarui. Silakan coba lagi.");
        return;
      }
      const data = body?.data;
      setCodes([
        {
          id: data.id,
          code: data.code,
          maxUses: maxUsesValue ?? null,
          usedCount: 0,
          expiresAt: data.expiresAt ?? null,
          createdAt: new Date().toISOString(),
        },
      ]);
      setCopiedCode(null);
      setSuccess(`Kode baru berhasil dibuat: ${data.code}`);
      setMaxUses("");
      setExpiresAt("");
      setDialogOpen(false);
      router.refresh();
    } catch {
      setError("Kode kelas gagal diperbarui. Periksa koneksi internet Anda dan coba lagi.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card>
      <CardHeader className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <CardTitle>Kode Pendaftaran Kelas</CardTitle>
          <CardDescription>
            Bagikan kode ini kepada siswa untuk bergabung ke kelas Anda.
          </CardDescription>
        </div>
        <Badge variant={activeCode ? "safe" : "warning"}>
          {activeCode ? "Kode Aktif" : "Belum Ada Kode"}
        </Badge>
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

        {activeCode ? (
          <div className="flex flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <span
                className="mono rounded-[var(--radius-control)] border border-[var(--border-default)] bg-[var(--bg-subtle)] px-4 py-2 text-2xl font-bold tracking-widest"
                aria-label={`Kode kelas aktif ${activeCode.code}`}
              >
                {activeCode.code}
              </span>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleCopy(activeCode.code)}
              >
                {copiedCode === activeCode.code ? "Tersalin" : "Salin Kode"}
              </Button>
            </div>
            <p className="text-sm text-[var(--text-secondary)]">
              {activeCode.maxUses !== null
                ? `${activeCode.usedCount} dari ${activeCode.maxUses} siswa telah bergabung`
                : `${activeCode.usedCount} siswa telah bergabung`}
              {activeCode.expiresAt
                ? ` · Berlaku hingga ${formatExpiry(activeCode.expiresAt)}`
                : " · Tanpa batas waktu"}
            </p>
          </div>
        ) : (
          <Alert variant="warning" role="status">
            Belum ada kode aktif untuk kelas ini. Buat kode baru agar siswa dapat bergabung.
          </Alert>
        )}

        <Dialog.Root open={dialogOpen} onOpenChange={setDialogOpen}>
          <Dialog.Trigger asChild>
            <Button type="button" variant={activeCode ? "secondary" : "primary"}>
              {activeCode ? "Perbarui Kode" : "Buat Kode Baru"}
            </Button>
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-40 bg-slate-900/40" />
            <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-lg">
              <Dialog.Title className="text-lg font-semibold text-[var(--text-primary)]">
                {activeCode ? "Perbarui Kode Kelas" : "Buat Kode Kelas Baru"}
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-[var(--text-secondary)]">
                {activeCode
                  ? "Kode lama akan langsung tidak berlaku setelah kode baru dibuat. Pastikan Anda telah membagikan kode baru kepada siswa."
                  : "Kode baru akan dibuat untuk kelas ini dan dapat dibagikan kepada siswa."}
              </Dialog.Description>

              <form onSubmit={handleRegenerate} className="mt-4 flex flex-col gap-4">
                {error ? (
                  <Alert variant="danger" role="alert">
                    {error}
                  </Alert>
                ) : null}
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="code-max-uses">Batas Penggunaan (opsional)</Label>
                  <Input
                    id="code-max-uses"
                    type="number"
                    min={1}
                    max={500}
                    step={1}
                    value={maxUses}
                    onChange={(event) => setMaxUses(event.target.value)}
                    placeholder="Contoh: 32"
                    disabled={submitting}
                  />
                  <p className="text-xs text-[var(--text-secondary)]">
                    Kosongkan untuk tidak membatasi jumlah siswa.
                  </p>
                </div>

                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="code-expires-at">Berlaku Hingga (opsional)</Label>
                  <Input
                    id="code-expires-at"
                    type="datetime-local"
                    value={expiresAt}
                    onChange={(event) => setExpiresAt(event.target.value)}
                    disabled={submitting}
                  />
                </div>

                <div className="flex flex-wrap justify-end gap-2">
                  <Dialog.Close asChild>
                    <Button type="button" variant="secondary" disabled={submitting}>
                      Batal
                    </Button>
                  </Dialog.Close>
                  <Button type="submit" disabled={submitting}>
                    {submitting
                      ? "Memproses..."
                      : activeCode
                        ? "Ya, Perbarui Kode"
                        : "Buat Kode"}
                  </Button>
                </div>
              </form>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </CardContent>
    </Card>
  );
}
