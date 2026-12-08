
import React, { useState } from 'react';
import {
  GoogleSignin,
} from '@react-native-google-signin/google-signin';
import {
  GoogleAuthProvider,
  signInWithCredential,
  signInWithEmailAndPassword,
} from 'firebase/auth';

import { FIREBASE_AUTH } from '../../FirebaseConfig';
import {
  AuthFooterLink,
  ErrorBanner,
  PrimaryButton,
} from '../components/AuthComponents';
import { AuthFormField } from '../components/AuthFormField';
import { AuthLayout } from '../components/AuthLayout';
import type { LoginScreenProps } from '../types/navigation';
import {
  getFirebaseAuthErrorMessage,
  isValidEmail,
} from '../utils/firebaseAuthErrors';

// Konfigurasi Google Sign-In menggunakan Web Client ID Firebase.
GoogleSignin.configure({
  webClientId:
    '25134394349-f761sjhh9sqfq6iaqv651nvagsngnv8.apps.googleusercontent.com',
});

type SubmittingMethod = 'email' | 'google' | null;

/**
 * Halaman Login menggunakan Firebase Authentication
 * melalui Email/Password maupun Google.
 */
export function LoginScreen({ navigation }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [submittingMethod, setSubmittingMethod] =
    useState<SubmittingMethod>(null);

  const isSubmitting = submittingMethod !== null;

  const validateInputs = (): string | null => {
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      return 'Email wajib diisi.';
    }

    if (!isValidEmail(trimmedEmail)) {
      return 'Masukkan alamat email yang valid.';
    }

    if (!password) {
      return 'Password wajib diisi.';
    }

    return null;
  };

  // Login menggunakan Email dan Password.
  const handleLogin = async () => {
    const validationError = validateInputs();

    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setErrorMessage(null);
    setSubmittingMethod('email');

    try {
      await signInWithEmailAndPassword(
        FIREBASE_AUTH,
        email.trim(),
        password,
      );
    } catch (error) {
      setErrorMessage(
        getFirebaseAuthErrorMessage(
          error,
          'Gagal login. Silakan coba lagi.',
        ),
      );
    } finally {
      setSubmittingMethod(null);
    }
  };

  // Login menggunakan akun Google dan Firebase Authentication.
  const handleGoogleLogin = async () => {
    setErrorMessage(null);
    setSubmittingMethod('google');

    try {
      await GoogleSignin.hasPlayServices({
        showPlayServicesUpdateDialog: true,
      });

      const response = await GoogleSignin.signIn();

      // Pengguna membatalkan proses login.
      if (response.type === 'cancelled') {
        return;
      }

      const idToken = response.data.idToken;

      if (!idToken) {
        throw new Error(
          'Google tidak memberikan ID Token. Silakan coba lagi.',
        );
      }

      const googleCredential =
        GoogleAuthProvider.credential(idToken);

      await signInWithCredential(
        FIREBASE_AUTH,
        googleCredential,
      );
    } catch (error) {
      setErrorMessage(
        getFirebaseAuthErrorMessage(
          error,
          'Gagal masuk menggunakan Google. Silakan coba lagi.',
        ),
      );
    } finally {
      setSubmittingMethod(null);
    }
  };

  return (
    <AuthLayout
      badge="THE FIREBASE APP"
      title="Selamat Datang"
      subtitle="Masuk menggunakan akun Firebase Anda untuk melanjutkan."
    >
      <ErrorBanner message={errorMessage} />

      <AuthFormField
        label="Email"
        value={email}
        onChangeText={(text) => {
          setEmail(text);
          if (errorMessage) setErrorMessage(null);
        }}
        placeholder="nama@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="emailAddress"
        returnKeyType="next"
        editable={!isSubmitting}
        hasError={
          Boolean(errorMessage) &&
          (!email.trim() || !isValidEmail(email))
        }
      />

      <AuthFormField
        label="Password"
        value={password}
        onChangeText={(text) => {
          setPassword(text);
          if (errorMessage) setErrorMessage(null);
        }}
        placeholder="Masukkan password"
        isPassword
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="password"
        returnKeyType="done"
        onSubmitEditing={handleLogin}
        editable={!isSubmitting}
        hasError={Boolean(errorMessage) && !password}
      />

      <PrimaryButton
        label="Masuk"
        loading={submittingMethod === 'email'}
        disabled={submittingMethod === 'google'}
        onPress={handleLogin}
      />

      <PrimaryButton
        label="G  Lanjutkan dengan Google"
        variant="secondary"
        loading={submittingMethod === 'google'}
        disabled={submittingMethod === 'email'}
        onPress={handleGoogleLogin}
      />

      <AuthFooterLink
        prompt="Belum punya akun?"
        actionLabel="Daftar sekarang"
        disabled={isSubmitting}
        onPress={() => navigation.navigate('Register')}
      />
    </AuthLayout>
  );
}
