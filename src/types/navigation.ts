import type { NativeStackScreenProps } from '@react-navigation/native-stack';

/**
 * Daftar rute pada stack autentikasi (saat user belum login).
 */
export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

/**
 * Daftar rute pada stack aplikasi utama (saat user sudah login).
 */
export type AppStackParamList = {
  Home: undefined;
  Details: undefined;
};

export type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, 'Login'>;
export type RegisterScreenProps = NativeStackScreenProps<AuthStackParamList, 'Register'>;
export type HomeScreenProps = NativeStackScreenProps<AppStackParamList, 'Home'>;
export type DetailsScreenProps = NativeStackScreenProps<AppStackParamList, 'Details'>;
