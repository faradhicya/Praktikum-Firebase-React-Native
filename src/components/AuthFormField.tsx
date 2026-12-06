import React, { useState } from 'react';
import {
  Pressable,
  StyleSheet,
  Text,
  TextInput,
  type TextInputProps,
  View,
} from 'react-native';
import { COLORS } from '../theme/colors';

interface AuthFormFieldProps extends Omit<TextInputProps, 'style'> {
  label: string;
  isPassword?: boolean;
  hasError?: boolean;
}

/**
 * Komponen input form yang konsisten untuk layar autentikasi,
 * mendukung toggle tampil/sembunyikan password saat `isPassword` aktif.
 */
export function AuthFormField({
  label,
  isPassword = false,
  hasError = false,
  editable = true,
  ...inputProps
}: AuthFormFieldProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  return (
    <View style={styles.fieldGroup}>
      <Text style={styles.label}>{label}</Text>
      <View
        style={[
          styles.inputWrapper,
          hasError && styles.inputWrapperError,
          !editable && styles.inputWrapperDisabled,
        ]}
      >
        <TextInput
          {...inputProps}
          editable={editable}
          secureTextEntry={isPassword && !isPasswordVisible}
          placeholderTextColor={COLORS.textMuted}
          style={styles.input}
        />
        {isPassword ? (
          <Pressable
            onPress={() => setIsPasswordVisible((prev) => !prev)}
            disabled={!editable}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={isPasswordVisible ? 'Sembunyikan password' : 'Tampilkan password'}
            style={styles.toggleButton}
          >
            <Text style={styles.toggleText}>
              {isPasswordVisible ? 'Sembunyikan' : 'Tampilkan'}
            </Text>
          </Pressable>
        ) : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  fieldGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: COLORS.navy,
    marginBottom: 8,
  },
  inputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1.5,
    borderColor: COLORS.border,
    borderRadius: 12,
    minHeight: 50,
    paddingHorizontal: 14,
  },
  inputWrapperError: {
    borderColor: COLORS.error,
  },
  inputWrapperDisabled: {
    opacity: 0.65,
  },
  input: {
    flex: 1,
    fontSize: 15,
    color: COLORS.textPrimary,
    paddingVertical: 12,
  },
  toggleButton: {
    paddingLeft: 10,
    paddingVertical: 6,
  },
  toggleText: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.blue,
  },
});
