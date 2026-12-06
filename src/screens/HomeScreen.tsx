import React, { useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { signOut } from 'firebase/auth';
import { FIREBASE_AUTH } from '../../FirebaseConfig';
import { ErrorBanner, PrimaryButton } from '../components/AuthComponents';
import {
  DashboardLayout,
  InfoCard,
  InfoRow,
} from '../components/DashboardComponents';
import type { HomeScreenProps } from '../types/navigation';
import { getFirebaseAuthErrorMessage } from '../utils/firebaseAuthErrors';

/**
 * Halaman utama (dashboard) untuk pengguna yang telah terautentikasi.
 */
export function HomeScreen({ navigation }: HomeScreenProps) {
  const user = FIREBASE_AUTH.currentUser;
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const isMountedRef = useRef(true);

  useEffect(() => {
    return () => {
      isMountedRef.current = false;
    };
  }, []);

  const handleLogout = async () => {
    setErrorMessage(null);
    setIsLoggingOut(true);

    try {
      await signOut(FIREBASE_AUTH);
    } catch (error) {
      if (isMountedRef.current) {
        setErrorMessage(
          getFirebaseAuthErrorMessage(error, 'Gagal logout. Silakan coba lagi.')
        );
      }
    } finally {
      if (isMountedRef.current) {
        setIsLoggingOut(false);
      }
    }
  };

  return (
    <DashboardLayout
      badge="SESI AKTIF"
      title="Beranda Aplikasi"
      subtitle={`Masuk sebagai ${user?.email ?? 'Pengguna Terautentikasi'}`}
    >
      <InfoCard title="Informasi Pengguna">
        <InfoRow label="Email" value={user?.email ?? 'Tidak tersedia'} />
        <InfoRow label="User ID (UID)" value={user?.uid ?? 'Tidak tersedia'} />
        <InfoRow
          label="Status Sesi"
          value={user ? 'Terautentikasi (Firebase Auth)' : 'Tidak aktif'}
          isLast
        />
      </InfoCard>

      <ErrorBanner message={errorMessage} />

      <View style={styles.actions}>
        <PrimaryButton
          label="Lihat Halaman Detail"
          disabled={isLoggingOut}
          onPress={() => navigation.navigate('Details')}
        />

        <View style={styles.actionSpacer} />

        <PrimaryButton
          label="Logout"
          variant="danger"
          loading={isLoggingOut}
          onPress={handleLogout}
        />
      </View>
    </DashboardLayout>
  );
}

const styles = StyleSheet.create({
  actions: {
    marginTop: 4,
  },
  actionSpacer: {
    height: 12,
  },
});
