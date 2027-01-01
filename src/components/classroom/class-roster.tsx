"use client";

import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useRouter } from "next/navigation";

import { StateFeedback } from "../shared/state-feedback.tsx";
import { Alert } from "../ui/alert.tsx";
import { Badge } from "../ui/badge.tsx";
import { Button } from "../ui/button.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card.tsx";

export interface RosterMember {
  memberId: string;
  studentId: string;
  name: string;
  email: string;
  status: "active" | "removed";
  joinedAt: string;
}

const dateFormatter = new Intl.DateTimeFormat("id-ID", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "Asia/Jakarta",
});

function formatJoinedAt(value: string): string {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "-" : dateFormatter.format(date);
}

export function ClassRoster({
  classId,
  initialActive,
  initialRemoved,
}: {
  classId: string;
  initialActive: RosterMember[];
  initialRemoved: RosterMember[];
}) {
  const router = useRouter();
  const [view, setView] = React.useState<"active" | "removed">("active");
  const [activeMembers, setActiveMembers] = React.useState(initialActive);
  const [removedMembers, setRemovedMembers] = React.useState(initialRemoved);
  const [target, setTarget] = React.useState<RosterMember | null>(null);
  const [removing, setRemoving] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [success, setSuccess] = React.useState<string | null>(null);

  const visibleMembers = view === "active" ? activeMembers : removedMembers;

  async function handleRemove(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!target) return;
    setError(null);
    setSuccess(null);
    setRemoving(true);
    try {
      const response = await fetch(
        `/api/v1/classes/${classId}/members/${target.studentId}/remove`,
        { method: "POST" },
      );
      const payload = await response.json().catch(() => null);
      if (!response.ok) {
        setError(payload?.error?.message ?? "Siswa gagal dikeluarkan. Silakan coba lagi.");
        return;
      }
      const removedMember: RosterMember = { ...target, status: "removed" };
      setActiveMembers((list) => list.filter((item) => item.studentId !== target.studentId));
      setRemovedMembers((list) =>
        list.some((item) => item.studentId === target.studentId)
          ? list
          : [removedMember, ...list],
      );
      setSuccess(
        "Siswa berhasil dikeluarkan dari kelas. Akun siswa dan data keanggotaan tetap tersimpan.",
      );
      setTarget(null);
      router.refresh();
    } catch {
      setError("Siswa gagal dikeluarkan. Periksa koneksi internet Anda dan coba lagi.");
    } finally {
      setRemoving(false);
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Anggota Kelas</CardTitle>
        <CardDescription>
          Lihat siswa yang terdaftar di kelas ini dan keluarkan siswa yang tidak lagi
          mengikuti kelas.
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

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter status anggota">
          <Button
            type="button"
            size="sm"
            variant={view === "active" ? "primary" : "secondary"}
            aria-pressed={view === "active"}
            onClick={() => setView("active")}
          >
            Siswa Aktif ({activeMembers.length})
          </Button>
          <Button
            type="button"
            size="sm"
            variant={view === "removed" ? "primary" : "secondary"}
            aria-pressed={view === "removed"}
            onClick={() => setView("removed")}
          >
            Dikeluarkan ({removedMembers.length})
          </Button>
        </div>

        {visibleMembers.length === 0 ? (
          view === "active" ? (
            <StateFeedback
              title="Belum ada siswa yang terdaftar"
              description="Belum ada siswa aktif di kelas ini. Bagikan kode kelas agar siswa dapat bergabung."
            />
          ) : (
            <StateFeedback
              title="Belum ada siswa yang dikeluarkan"
              description="Siswa yang dikeluarkan dari kelas akan tampil di daftar ini."
            />
          )
        ) : (
          <ul className="divide-y divide-[var(--border-default)]">
            {visibleMembers.map((member) => (
              <li
                key={member.memberId}
                className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="min-w-0">
                  <p className="font-medium text-[var(--text-primary)]">{member.name}</p>
                  <p className="truncate text-sm text-[var(--text-secondary)]">
                    {member.email}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    Bergabung {formatJoinedAt(member.joinedAt)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant={member.status === "active" ? "safe" : "hazard"}>
                    {member.status === "active" ? "Aktif" : "Dikeluarkan"}
                  </Badge>
                  {member.status === "active" ? (
                    <Button
                      type="button"
                      size="sm"
                      variant="destructive"
                      onClick={() => {
                        setError(null);
                        setSuccess(null);
                        setTarget(member);
                      }}
                    >
                      Keluarkan
                    </Button>
                  ) : null}
                </div>
              </li>
            ))}
          </ul>
        )}

        <Dialog.Root
          open={target !== null}
          onOpenChange={(open) => {
            if (!open && !removing) {
              setTarget(null);
            }
          }}
        >
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-40 bg-slate-900/40" />
            <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 rounded-[var(--radius-card)] border border-[var(--border-default)] bg-[var(--bg-surface)] p-5 shadow-lg">
              <Dialog.Title className="text-lg font-semibold text-[var(--text-primary)]">
                Keluarkan Siswa
              </Dialog.Title>
              <Dialog.Description className="mt-1 text-sm text-[var(--text-secondary)]">
                {target
                  ? `${target.name} akan dikeluarkan dari kelas ini. Akun siswa tidak dihapus dan data keanggotaan tetap tersimpan.`
                  : "Siswa akan dikeluarkan dari kelas ini."}
              </Dialog.Description>
              <form onSubmit={handleRemove} className="mt-4 flex flex-wrap justify-end gap-2">
                <Dialog.Close asChild>
                  <Button type="button" variant="secondary" disabled={removing}>
                    Batal
                  </Button>
                </Dialog.Close>
                <Button type="submit" variant="destructive" disabled={removing}>
                  {removing ? "Mengeluarkan..." : "Ya, Keluarkan Siswa"}
                </Button>
              </form>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </CardContent>
    </Card>
  );
}
