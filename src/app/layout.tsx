import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Belajar Listrik AI — SMK Nasional Berbah",
  description: "Platform e-learning Dasar Teknik Ketenagalistrikan",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
