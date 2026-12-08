
/**
 * Palet warna utama aplikasi dengan tema soft green,
 * soft gray, dan white.
 */
export const COLORS = {
  // Warna utama
  green: '#B7D7C0',
  greenPressed: '#9FC5AA',
  greenSoft: '#E8F0EA',

  // Alias untuk kompatibilitas komponen lama
  blue: '#B7D7C0',
  bluePressed: '#9FC5AA',
  blueSoft: '#E8F0EA',
  navy: '#34483B',
  navyLight: '#68776D',

  // Warna dasar
  white: '#FFFFFF',
  background: '#F5F7F5',
  border: '#D9DEDA',

  // Warna teks
  textPrimary: '#34483B',
  textSecondary: '#68776D',
  textMuted: '#89958D',

  // Warna error
  error: '#7e3939',
  errorBackground: '#FEF2F2',
  errorBorder: '#FECACA',
} as const;
