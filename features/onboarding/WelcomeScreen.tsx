import { Image } from 'expo-image';
import { router, type Href } from 'expo-router';
import { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Defs, LinearGradient, Rect, Stop, Svg } from 'react-native-svg';

import {
  Brand,
  FontWeight,
  LineHeight,
  Radius,
  Spacing,
} from '@/constants/design';
import { ScalePressable } from '@/components/scale-pressable';
import { AppText } from '@/components/ui/app-text';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';
import { fetchAuthBootstrap } from '@/lib/auth-api';
import { getAuthItem } from '@/lib/auth-storage';

const welcomeImage = require('@/assets/svg/main/sig_home.svg');
const onboardingStep1Image = require('@/assets/svg/onboarding/step1.svg');

export default function WelcomeScreen() {
  const { bottomSafeInset, height, topSafeInset, width } = useResponsiveLayout();
  const [isReady, setIsReady] = useState(false);
  const [isStarting, setIsStarting] = useState(false);

  useEffect(() => {
    let isActive = true;
    void Image.loadAsync(onboardingStep1Image).catch(() => undefined);
    const userId = getAuthItem('user_id');

    if (!userId) {
      router.replace('/login');
      return () => {
        isActive = false;
      };
    }

    void fetchAuthBootstrap().then((bootstrap) => {
      if (!isActive) {
        return;
      }

      if (!bootstrap.terms.is_accepted) {
        router.replace('/terms');
        return;
      }

      if (bootstrap.onboarding.is_completed) {
        router.replace('/main');
        return;
      }

      setIsReady(true);
    }).catch(() => {
      if (isActive) {
        router.replace('/login');
      }
    });

    return () => {
      isActive = false;
    };
  }, []);

  const startJourney = async () => {
    if (isStarting) {
      return;
    }

    const userId = getAuthItem('user_id');

    if (!userId) {
      router.replace('/login');
      return;
    }

    setIsStarting(true);
    router.replace('/onboarding/step1' as Href);
  };

  if (!isReady) {
    return <View style={styles.container} />;
  }

  const imageSize = Math.min(Math.max(width * 0.43, 165), 190);

  return (
    <View style={styles.container}>
      <Svg height={height} pointerEvents="none" preserveAspectRatio="none" style={StyleSheet.absoluteFill} width={width}>
        <Defs>
          <LinearGradient id="welcome-background" x1="0" x2="0" y1="0" y2="1">
            <Stop offset="0" stopColor={Brand[200]} stopOpacity="0.7" />
            <Stop offset="0.24" stopColor={Brand[200]} stopOpacity="0.32" />
            <Stop offset="0.56" stopColor="#FFFFFF" stopOpacity="0" />
          </LinearGradient>
        </Defs>
        <Rect fill="url(#welcome-background)" height={height} width={width} />
      </Svg>

      <View style={[styles.content, { paddingBottom: bottomSafeInset + Spacing[28], paddingTop: Math.max(topSafeInset + Spacing.onboardingTop, height * 0.145) }]}>
        <View style={styles.copy}>
          <AppText variant="heading" style={styles.title}>찌그까와{`\n`}여행을 시작해요</AppText>
          <AppText variant="body" style={styles.subtitle}>AI 미션을 따라 숨은 로컬을 발견하고{`\n`}여행을 매거진으로 남길 수 있어요</AppText>
        </View>

        <Image
          accessibilityLabel="여행 가방을 끌고 있는 찌그까"
          cachePolicy="memory-disk"
          contentFit="contain"
          source={welcomeImage}
          style={[styles.image, { height: imageSize, marginTop: Math.max(Spacing.onboardingImageGap, height * 0.12), width: imageSize }]}
          transition={0}
        />

        <View style={styles.spacer} />

        <ScalePressable accessibilityRole="button" disabled={isStarting} onPress={startJourney} style={styles.button}>
          <AppText variant="button" style={styles.buttonText}>다음</AppText>
        </ScalePressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.screenHorizontal,
  },
  copy: {
    alignItems: 'flex-start',
  },
  title: {
    color: '#10161F',
    lineHeight: LineHeight.onboardingTitle,
  },
  subtitle: {
    color: '#8A9194',
    fontWeight: FontWeight.medium,
    marginTop: Spacing[31],
  },
  image: {
    alignSelf: 'center',
  },
  spacer: {
    flex: 1,
  },
  button: {
    alignItems: 'center',
    backgroundColor: Brand[400],
    borderRadius: Radius.pill,
    height: 63,
    justifyContent: 'center',
    width: '100%',
  },
  buttonText: {
    color: '#FFFFFF',
  },
});
