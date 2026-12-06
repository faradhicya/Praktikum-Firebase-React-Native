import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { FIREBASE_AUTH } from '../../FirebaseConfig';
import { PrimaryButton } from '../components/AuthComponents';
import {
  DashboardLayout,
  InfoCard,
  InfoRow,
} from '../components/DashboardComponents';
import { COLORS } from '../theme/colors';
import type { DetailsScreenProps } from '../types/navigation';

/**
 * Halaman detail sederhana yang hanya dapat diakses ketika pengguna sudah login.
 */
export function DetailsScreen({ navigation }: DetailsScreenProps) {
  const user = FIREBASE_AUTH.currentUser;
  const providerId = user?.providerData[0]?.providerId ?? 'password';

  return (
    <DashboardLayout
      badge="HALAMAN DETAIL"
      title="Detail Akun & Sesi"
      subtitle="Informasi detail akun Firebase Authentication yang sedang aktif."
    >
      <InfoCard title="Detail Akun">
        <InfoRow label="Email" value={user?.email ?? 'Tidak tersedia'} />
        <InfoRow label="User ID (UID)" value={user?.uid ?? 'Tidak tersedia'} />
        <InfoRow
          label="Verifikasi Email"
          value={user?.emailVerified ? 'Terverifikasi' : 'Belum terverifikasi'}
        />
        <InfoRow label="Provider" value={providerId} />
        <InfoRow
          label="Login Terakhir"
          value={user?.metadata.lastSignInTime ?? 'Tidak tersedia'}
          isLast
        />
      </InfoCard>

      <View style={styles.noteCard}>
        <Text style={styles.noteTitle}>Proteksi Rute</Text>
        <Text style={styles.noteText}>
          Halaman ini berada di dalam AppStack dan dikontrol oleh listener
          onAuthStateChanged pada RootNavigator sehingga tidak dapat diakses
          tanpa sesi login aktif.
        </Text>
      </View>

      <PrimaryButton
        label="Kembali ke Beranda"
        variant="secondary"
        onPress={() => navigation.goBack()}
      />
    </DashboardLayout>
  );
}

const styles = StyleSheet.create({
  noteCard: {
    backgroundColor: COLORS.blueSoft,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    borderRadius: 14,
    padding: 16,
    marginBottom: 18,
  },
  noteTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: COLORS.navy,
    marginBottom: 4,
  },
  noteText: {
    fontSize: 13,
    lineHeight: 19,
    color: COLORS.textSecondary,
  },
});
