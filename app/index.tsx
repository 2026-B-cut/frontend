import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import {
  Brand,
  FontWeight,
  Radius,
  Spacing,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';
import {
  clearAuthSession,
  isAuthSessionInvalidError,
  refreshAuthToken,
  resolveAuthenticatedRoute,
  saveAuthTokens,
  saveWebKakaoAuthToken,
} from '@/lib/auth-api';
import { getPersistentAuthItem } from '@/lib/auth-storage';

const splashText = require('@/assets/svg/logo_text.svg');
const splashMap = require('@/assets/svg/splash_map.svg');
const welcomeImage = require('@/assets/svg/main/sig_home.svg');
const MIN_SPLASH_DURATION = 1000;

void Image.loadAsync(welcomeImage).catch(() => undefined);

function waitForMinimumSplash(startedAt: number) {
  const remaining = MIN_SPLASH_DURATION - (Date.now() - startedAt);

  if (remaining <= 0) {
    return Promise.resolve();
  }

  return new Promise<void>((resolve) => {
    setTimeout(resolve, remaining);
  });
}

function getWebKakaoCallbackTokens() {
  if (Platform.OS !== 'web' || typeof window === 'undefined') {
    return null;
  }

  const params = new URLSearchParams(window.location.search);
  const accessToken = params.get('token');

  if (!accessToken) {
    return null;
  }

  return {
    access_token: accessToken,
    user_id: params.get('user_id') ?? undefined,
  };
}

function clearWebKakaoCallbackUrl() {
  if (Platform.OS !== 'web' || typeof window === 'undefined') {
    return;
  }

  window.history.replaceState({}, document.title, `${window.location.pathname}${window.location.hash}`);
}

export default function SplashScreen() {
  const { bottomSafeInset } = useResponsiveLayout();
  const [restoreError, setRestoreError] = useState('');
  const [retryCount, setRetryCount] = useState(0);

  useEffect(() => {
    let isActive = true;
    const startedAt = Date.now();
    setRestoreError('');

    const routeAfterSplash = async (path: '/login' | '/main' | '/welcome' | '/terms', params?: { showTerms?: string }) => {
      await waitForMinimumSplash(startedAt);

      if (isActive) {
        if (params) {
          router.replace({ pathname: path, params });
        } else {
          router.replace(path);
        }
      }
    };

    const routeAfterAuthentication = async () => {
      const authenticatedRoute = await resolveAuthenticatedRoute();

      if (authenticatedRoute === '/terms') {
        await routeAfterSplash('/login', { showTerms: 'true' });
        return;
      }

      await routeAfterSplash(authenticatedRoute);
    };

    const restoreSession = async () => {
      const webKakaoTokens = getWebKakaoCallbackTokens();

      if (webKakaoTokens) {
        saveWebKakaoAuthToken(webKakaoTokens);
        clearWebKakaoCallbackUrl();
        await routeAfterAuthentication();
        return;
      }

      const shouldAutoLogin = await getPersistentAuthItem('auto_login');
      const refreshToken = await getPersistentAuthItem('refresh_token');

      if (shouldAutoLogin !== 'true' || !refreshToken) {
        await routeAfterSplash('/login');
        return;
      }

      try {
        const tokens = await refreshAuthToken(refreshToken);
        await saveAuthTokens(tokens, true);
        await routeAfterAuthentication();
      } catch (error) {
        if (isAuthSessionInvalidError(error)) {
          await clearAuthSession();
          await routeAfterSplash('/login');
          return;
        }

        if (isActive) {
          setRestoreError('네트워크 연결이 불안정합니다. 잠시 후 다시 시도해 주세요.');
        }
      }
    };

    void restoreSession();

    return () => {
      isActive = false;
    };
  }, [retryCount]);

  if (restoreError) {
    return (
      <View style={[styles.container, { paddingBottom: bottomSafeInset }]}>
        <View style={styles.brandGroup}>
          <Image source={splashText} style={styles.logoText} contentFit="contain" />
          <Image source={splashMap} style={styles.logoMap} contentFit="contain" />
        </View>
        <View style={styles.retryGroup}>
          <AppText localize={false} variant="body" style={styles.retryMessage}>{restoreError}</AppText>
          <Pressable onPress={() => setRetryCount((count) => count + 1)} style={styles.retryButton}>
            <AppText localize={false} variant="buttonSmall" style={styles.retryButtonText}>다시 시도</AppText>
          </Pressable>
        </View>
      </View>
    );
  }

  return (
    <View style={[styles.container, { paddingBottom: bottomSafeInset }]}>
      <View style={styles.brandGroup}>
        <Image source={splashText} style={styles.logoText} contentFit="contain" />
        <Image source={splashMap} style={styles.logoMap} contentFit="contain" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    flex: 1,
    justifyContent: 'center',
  },
  brandGroup: {
    alignItems: 'center',
    gap: Spacing[28],
    transform: [{ translateY: -36 }],
  },
  retryGroup: {
    alignItems: 'center',
    marginTop: Spacing[36],
    paddingHorizontal: Spacing[28],
  },
  retryMessage: {
    color: '#8A9194',
    textAlign: 'center',
  },
  retryButton: {
    alignItems: 'center',
    backgroundColor: Brand[400],
    borderRadius: Radius.pill,
    marginTop: Spacing.actionGap,
    minWidth: 132,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
  },
  retryButtonText: {
    color: '#FFFFFF',
    fontWeight: FontWeight.semiBold,
  },
  logoText: {
    height: 42,
    width: 119,
  },
  logoMap: {
    height: 170,
    width: 218,
  },
});
