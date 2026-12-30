// 인증 입력 화면들의 공통 레이아웃과 제출 영역을 담당합니다.
import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';

import {
  Brand,
  Spacing,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import type { ReactNode } from 'react';

import { AppText } from '@/components/ui/app-text';
import { ScalePressable } from '@/components/scale-pressable';

import { styles } from '../styles';
import { useAuthKeyboard } from '../hooks/use-auth-keyboard';

const kakaoTalk = require('@/assets/svg/kakaotalk.svg');

type AuthFormLayoutProps = {
  autoLogin: boolean;
  bottomSafeInset: number;
  children: (keepFocusedInputVisible: () => void) => ReactNode;
  horizontalPadding: number;
  isLoginMode: boolean;
  isSubmitting: boolean;
  message: string;
  onBack: () => void;
  onKakaoLogin: () => void;
  onOpenRegister: () => void;
  onSubmit: () => void;
  onToggleAutoLogin: () => void;
  submitLabel: string;
  title: string;
  topInset: number;
};

export function AuthFormLayout({
  autoLogin,
  bottomSafeInset,
  children,
  horizontalPadding,
  isLoginMode,
  isSubmitting,
  message,
  onBack,
  onKakaoLogin,
  onOpenRegister,
  onSubmit,
  onToggleAutoLogin,
  submitLabel,
  title,
  topInset,
}: AuthFormLayoutProps) {
  const { authScrollRef, keyboardHeight, keepFocusedInputVisible } = useAuthKeyboard();
  const isKeyboardVisible = keyboardHeight > 0;
  const authBottomInset = isKeyboardVisible ? Spacing.none : Math.max(bottomSafeInset, Spacing.sm);
  const keyboardScrollPadding = isKeyboardVisible ? Math.max(keyboardHeight - topInset, Spacing.keyboardScrollMin) : Spacing[28];

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      style={[styles.screen, { paddingBottom: authBottomInset }]}>
      <ScrollView
        ref={authScrollRef}
        bounces={false}
        contentContainerStyle={[
          styles.content,
          {
            paddingHorizontal: horizontalPadding,
            paddingBottom: keyboardScrollPadding,
            paddingTop: topInset + Spacing.xs,
          },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <Pressable accessibilityLabel="뒤로가기" disabled={isSubmitting} hitSlop={12} onPress={onBack}>
            <Ionicons color="#10161F" name="chevron-back" size={27} />
          </Pressable>
        </View>

        <View style={styles.formArea}>
          <AppText variant="heading" style={styles.title}>{title}</AppText>
          {children(keepFocusedInputVisible)}

          {message ? <AppText variant="bodySmall" style={styles.messageText}>{message}</AppText> : null}

          {isLoginMode ? (
            <ScalePressable
              accessibilityRole="checkbox"
              accessibilityState={{ checked: autoLogin }}
              disabled={isSubmitting}
              onPress={onToggleAutoLogin}
              style={styles.autoLoginRow}>
              <View style={[styles.checkbox, autoLogin && styles.checkedBox]}>
                {autoLogin ? <Ionicons color="#FFFFFF" name="checkmark" size={14} /> : null}
              </View>
              <AppText variant="text" style={styles.autoLoginText}>자동 로그인</AppText>
            </ScalePressable>
          ) : null}

          <ScalePressable
            accessibilityRole="button"
            disabled={isSubmitting}
            onPress={onSubmit}
            style={[styles.primaryButton, isSubmitting && styles.disabledButton]}>
            {isSubmitting ? <ActivityIndicator color={Brand[500]} /> : <AppText variant="button" style={styles.primaryButtonText}>{submitLabel}</AppText>}
          </ScalePressable>

          {isLoginMode ? (
            <View style={styles.signupPrompt}>
              <AppText variant="meta" style={styles.promptText}>처음이신가요?</AppText>
              <ScalePressable disabled={isSubmitting} onPress={onOpenRegister} pressedScale={0.95}>
                <AppText variant="label" style={styles.signupLink}>회원가입하기</AppText>
              </ScalePressable>
            </View>
          ) : null}
        </View>

        {isLoginMode ? (
          <View style={styles.easyLoginArea}>
            <AppText variant="label" style={styles.easyLoginText}>간편 로그인</AppText>
            <ScalePressable
              accessibilityLabel="카카오 간편 로그인"
              disabled={isSubmitting}
              onPress={onKakaoLogin}
              style={styles.kakaoButton}>
              <Image source={kakaoTalk} style={styles.kakaoIcon} />
            </ScalePressable>
          </View>
        ) : null}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
