export function enrollmentErrorMessage(
  code: string | null | undefined,
  fallbackMessage: string | null | undefined,
): string {
  switch (code) {
    case "INVALID_CLASS_CODE":
      return "Kode kelas tidak valid atau sudah kedaluwarsa. Pastikan penulisan benar atau hubungi guru Anda.";
    case "CONFLICT":
      return fallbackMessage ?? "Anda sudah terdaftar di kelas ini.";
    case "VALIDATION_ERROR":
      return fallbackMessage ?? "Data yang dikirim tidak valid.";
    case "RATE_LIMITED":
      return "Terlalu banyak percobaan. Coba lagi beberapa saat lagi.";
    default:
      return fallbackMessage ?? "Terjadi kesalahan. Silakan coba lagi.";
  }
}
