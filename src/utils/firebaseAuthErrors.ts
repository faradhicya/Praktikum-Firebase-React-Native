const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const AUTH_ERROR_MESSAGES: Record<string, string> = {
  'auth/invalid-email': 'Format email tidak valid.',
  'auth/user-disabled': 'Akun ini telah dinonaktifkan.',
  'auth/user-not-found': 'Email tidak terdaftar.',
  'auth/wrong-password': 'Password salah. Silakan coba lagi.',
  'auth/invalid-credential': 'Email atau password tidak sesuai.',
  'auth/email-already-in-use': 'Email sudah terdaftar. Silakan login atau gunakan email lain.',
  'auth/weak-password': 'Password terlalu lemah. Gunakan minimal 6 karakter.',
  'auth/operation-not-allowed': 'Metode autentikasi Email/Password belum diaktifkan di Firebase.',
  'auth/too-many-requests': 'Terlalu banyak percobaan. Silakan tunggu beberapa saat sebelum mencoba lagi.',
  'auth/network-request-failed': 'Koneksi internet bermasalah. Periksa jaringan Anda.',
};

/**
 * Memvalidasi format dasar alamat email.
 */
export function isValidEmail(email: string): boolean {
  return EMAIL_REGEX.test(email.trim());
}

/**
 * Mengubah error dari Firebase Authentication menjadi pesan yang ramah bagi pengguna.
 */
export function getFirebaseAuthErrorMessage(error: unknown, fallbackMessage: string): string {
  if (typeof error === 'object' && error !== null && 'code' in error && typeof error.code === 'string') {
    return AUTH_ERROR_MESSAGES[error.code] ?? `${fallbackMessage} (${error.code})`;
  }
  return fallbackMessage;
}
