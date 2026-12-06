import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { COLORS } from '../theme/colors';

interface ErrorBannerProps {
  message: string | null;
}

/**
 * Menampilkan pesan validasi atau error Firebase secara jelas di dalam form.
 */
export function ErrorBanner({ message }: ErrorBannerProps) {
  if (!message) {
    return null;
  }

  return (
    <View style={styles.errorBox} accessibilityRole="alert">
      <Text style={styles.errorText}>{message}</Text>
    </View>
  );
}

type ButtonVariant = 'primary' | 'secondary' | 'danger';

interface PrimaryButtonProps {
  label: string;
  loading?: boolean;
  disabled?: boolean;
  variant?: ButtonVariant;
  onPress: () => void;
}

/**
 * Tombol aksi dengan dukungan varian warna, status disabled, dan indikator loading.
 */
export function PrimaryButton({
  label,
  loading = false,
  disabled = false,
  variant = 'primary',
  onPress,
}: PrimaryButtonProps) {
  const isDisabled = loading || disabled;
  const indicatorColor = variant === 'secondary' ? COLORS.blue : COLORS.white;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      style={({ pressed }) => [
        styles.button,
        variant === 'secondary' && styles.buttonSecondary,
        variant === 'danger' && styles.buttonDanger,
        pressed && !isDisabled && variant === 'primary' && styles.buttonPressed,
        pressed && !isDisabled && variant === 'secondary' && styles.buttonSecondaryPressed,
        pressed && !isDisabled && variant === 'danger' && styles.buttonDangerPressed,
        isDisabled && styles.buttonDisabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={indicatorColor} size="small" />
      ) : (
        <Text
          style={[
            styles.buttonText,
            variant === 'secondary' && styles.buttonSecondaryText,
          ]}
        >
          {label}
        </Text>
      )}
    </Pressable>
  );
}

interface AuthFooterLinkProps {
  prompt: string;
  actionLabel: string;
  disabled?: boolean;
  onPress: () => void;
}

/**
 * Tautan navigasi antar layar Login dan Register di bagian bawah kartu form.
 */
export function AuthFooterLink({
  prompt,
  actionLabel,
  disabled = false,
  onPress,
}: AuthFooterLinkProps) {
  return (
    <View style={styles.footer}>
      <Text style={styles.footerPrompt}>{prompt} </Text>
      <Pressable
        onPress={onPress}
        disabled={disabled}
        hitSlop={8}
        accessibilityRole="button"
      >
        <Text style={[styles.footerAction, disabled && styles.footerDisabled]}>
          {actionLabel}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  errorBox: {
    backgroundColor: COLORS.errorBackground,
    borderWidth: 1,
    borderColor: COLORS.errorBorder,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    marginBottom: 16,
  },
  errorText: {
    color: COLORS.error,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
  },
  button: {
    backgroundColor: COLORS.blue,
    borderRadius: 12,
    minHeight: 50,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    paddingHorizontal: 16,
  },
  buttonPressed: {
    backgroundColor: COLORS.bluePressed,
  },
  buttonSecondary: {
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.blue,
  },
  buttonSecondaryPressed: {
    backgroundColor: COLORS.blueSoft,
  },
  buttonSecondaryText: {
    color: COLORS.blue,
  },
  buttonDanger: {
    backgroundColor: COLORS.error,
  },
  buttonDangerPressed: {
    backgroundColor: '#B91C1C',
  },
  buttonDisabled: {
    opacity: 0.7,
  },
  buttonText: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '700',
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: 20,
  },
  footerPrompt: {
    color: COLORS.textSecondary,
    fontSize: 14,
  },
  footerAction: {
    color: COLORS.blue,
    fontSize: 14,
    fontWeight: '700',
  },
  footerDisabled: {
    opacity: 0.5,
  },
});
