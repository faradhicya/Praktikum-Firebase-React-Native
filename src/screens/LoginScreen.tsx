import React, { useState } from 'react';
import { signInWithEmailAndPassword } from 'firebase/auth';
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

/**
 * Halaman Login menggunakan Firebase Authentication (Email & Password).
 */
export function LoginScreen({ navigation }: LoginScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const handleLogin = async () => {
    const validationError = validateInputs();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      await signInWithEmailAndPassword(FIREBASE_AUTH, email.trim(), password);
    } catch (error) {
      setErrorMessage(
        getFirebaseAuthErrorMessage(error, 'Gagal login. Silakan coba lagi.')
      );
    } finally {
      setIsSubmitting(false);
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
        hasError={Boolean(errorMessage) && (!email.trim() || !isValidEmail(email))}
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
        loading={isSubmitting}
        onPress={handleLogin}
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
