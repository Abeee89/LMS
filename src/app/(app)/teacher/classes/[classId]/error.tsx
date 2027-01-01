"use client";

export default function TeacherClassDetailError() {
  return (
    <div
      className="rounded-[var(--radius-card)] border border-red-300 bg-red-50 p-5 text-[var(--semantic-hazard)]"
      role="alert"
    >
      <p className="font-semibold">Data kelas gagal dimuat.</p>
      <p className="text-sm">Silakan coba beberapa saat lagi.</p>
    </div>
  );
}
