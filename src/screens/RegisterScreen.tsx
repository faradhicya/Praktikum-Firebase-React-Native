import React, { useState } from 'react';
import { createUserWithEmailAndPassword } from 'firebase/auth';
import { FIREBASE_AUTH } from '../../FirebaseConfig';
import {
  AuthFooterLink,
  ErrorBanner,
  PrimaryButton,
} from '../components/AuthComponents';
import { AuthFormField } from '../components/AuthFormField';
import { AuthLayout } from '../components/AuthLayout';
import type { RegisterScreenProps } from '../types/navigation';
import {
  getFirebaseAuthErrorMessage,
  isValidEmail,
} from '../utils/firebaseAuthErrors';

const MIN_PASSWORD_LENGTH = 6;

/**
 * Halaman Register untuk membuat akun baru melalui Firebase Authentication.
 */
export function RegisterScreen({ navigation }: RegisterScreenProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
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
    if (password.length < MIN_PASSWORD_LENGTH) {
      return `Password minimal ${MIN_PASSWORD_LENGTH} karakter.`;
    }
    if (!confirmPassword) {
      return 'Konfirmasi password wajib diisi.';
    }
    if (password !== confirmPassword) {
      return 'Konfirmasi password tidak cocok dengan password.';
    }
    return null;
  };

  const handleRegister = async () => {
    const validationError = validateInputs();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setErrorMessage(null);
    setIsSubmitting(true);

    try {
      await createUserWithEmailAndPassword(
        FIREBASE_AUTH,
        email.trim(),
        password
      );
    } catch (error) {
      setErrorMessage(
        getFirebaseAuthErrorMessage(
          error,
          'Pendaftaran gagal. Silakan coba lagi.'
        )
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AuthLayout
      badge="BUAT AKUN BARU"
      title="Daftar Akun"
      subtitle="Lengkapi email dan password untuk mulai menggunakan aplikasi."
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
        placeholder="Minimal 6 karakter"
        isPassword
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="newPassword"
        returnKeyType="next"
        editable={!isSubmitting}
        hasError={
          Boolean(errorMessage) && password.length < MIN_PASSWORD_LENGTH
        }
      />

      <AuthFormField
        label="Konfirmasi Password"
        value={confirmPassword}
        onChangeText={(text) => {
          setConfirmPassword(text);
          if (errorMessage) setErrorMessage(null);
        }}
        placeholder="Ulangi password"
        isPassword
        autoCapitalize="none"
        autoCorrect={false}
        textContentType="newPassword"
        returnKeyType="done"
        onSubmitEditing={handleRegister}
        editable={!isSubmitting}
        hasError={
          Boolean(errorMessage) &&
          (!confirmPassword || confirmPassword !== password)
        }
      />

      <PrimaryButton
        label="Daftar"
        loading={isSubmitting}
        onPress={handleRegister}
      />

      <AuthFooterLink
        prompt="Sudah punya akun?"
        actionLabel="Kembali ke Login"
        disabled={isSubmitting}
        onPress={() => navigation.navigate('Login')}
      />
    </AuthLayout>
  );
}
