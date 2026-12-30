import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { Defs, LinearGradient, Rect, Stop, Svg } from 'react-native-svg';

import {
  Brand,
  FontWeight,
  LineHeight,
  Radius,
  Spacing,
} from '@/constants/design';
import { AppText } from '@/components/ui/app-text';
import { ScalePressable } from '@/components/scale-pressable';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';
import { AuthApiError, completeOnboarding, fetchAuthBootstrap } from '@/lib/auth-api';
import { getAuthItem } from '@/lib/auth-storage';
import { getRequestErrorMessage } from '@/lib/auth-error';

const onboardingSteps = [
  {
    description: '해당 카테고리의 지역만 활성화되고,\n이를 클릭하면 미션 카드가 나와요\n(현재 일정에 미션을 추가할 수도 있어요)',
    image: require('@/assets/svg/onboarding/step1.svg'),
    title: '미션 카테고리 선택',
  },
  {
    description: '해당 카테고리의 지역만 활성화되고,\n이를 클릭하면 미션 카드가 나와요\n(현재 일정에 미션을 추가할 수도 있어요)',
    image: require('@/assets/svg/onboarding/step2.svg'),
    title: '미션 카테고리 선택',
  },
  {
    description: '많은 미션들을 확인하거나 추가할 수 있고,\n담긴 미션 카드를 누르면\n곧바로 해당 미션을 수행할 수 있어요',
    image: require('@/assets/svg/onboarding/step3.svg'),
    title: '일정에서 미션 관리',
  },
  {
    description: '많은 미션들을 확인하거나 추가할 수 있고,\n담긴 미션 카드를 누르면\n곧바로 해당 미션을 수행할 수 있어요',
    image: require('@/assets/svg/onboarding/step4.svg'),
    title: '일정에서 미션 관리',
  },
  {
    description: '서로의 사진에 댓글을 달고,\n매거진에 실릴 사진을 투표할 수 있어요\n매거진은 전체 일정이 끝나면 자동으로 완성돼요',
    image: require('@/assets/svg/onboarding/step5.svg'),
    title: '미션 피드백',
  },
  {
    description: '서로의 사진에 댓글을 달고,\n매거진에 실릴 사진을 투표할 수 있어요\n매거진은 전체 일정이 끝나면 자동으로 완성돼요',
    image: require('@/assets/svg/onboarding/step6.svg'),
    title: '미션 피드백',
  },
  {
    description: '서로의 사진에 댓글을 달고,\n매거진에 실릴 사진을 투표할 수 있어요\n매거진은 전체 일정이 끝나면 자동으로 완성돼요',
    image: require('@/assets/svg/onboarding/step7.svg'),
    title: '미션 피드백',
  },
] as const;

export default function MissionCategoryScreen() {
  const { bottomSafeInset, height, topSafeInset, width } = useResponsiveLayout();
  const [stepIndex, setStepIndex] = useState(0);
  const [onboardingVersion, setOnboardingVersion] = useState<number | null>(null);
  const [isFirstImageReady, setIsFirstImageReady] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const isHandlingStep = useRef(false);
  const currentStep = onboardingSteps[stepIndex];
  const isLastStep = stepIndex === onboardingSteps.length - 1;
  const imageWidth = Math.min(Math.max(width * 0.46, 178), 210);
  const imageHeight = imageWidth * (340 / 168);

  useEffect(() => {
    let isActive = true;

    if (!getAuthItem('access_token')) {
      router.replace('/login');
      return () => {
        isActive = false;
      };
    }

    void fetchAuthBootstrap()
      .then((bootstrap) => {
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

        setOnboardingVersion(bootstrap.onboarding.required_version);
      })
      .catch(() => {
        if (isActive) {
          router.replace('/login');
        }
      });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    // The onboarding SVGs contain large embedded PNGs. Load them in parallel
    // when the first step opens so changing steps can reuse the memory cache.
    let isActive = true;

    void Image.loadAsync(onboardingSteps[0].image)
      .catch(() => undefined)
      .then(() => {
        if (isActive) {
          setIsFirstImageReady(true);
        }
      });

    onboardingSteps.slice(1).forEach(({ image }) => {
      void Image.loadAsync(image).catch(() => undefined);
    });

    return () => {
      isActive = false;
    };
  }, []);

  useEffect(() => {
    // Allow the next tap as soon as the new step is rendered. This prevents
    // duplicate taps on one step without adding a cooldown between steps.
    isHandlingStep.current = false;
  }, [stepIndex]);

  const handleNext = async () => {
    if (isHandlingStep.current) {
      return;
    }

    isHandlingStep.current = true;

    if (isLastStep) {
      if (onboardingVersion === null) {
        isHandlingStep.current = false;
        return;
      }

      try {
        await completeOnboarding(onboardingVersion);
        router.replace('/main');
      } catch (error) {
        if (error instanceof AuthApiError && error.code === 'ONBOARDING_VERSION_MISMATCH') {
          try {
            const latest = await fetchAuthBootstrap();

            if (latest.onboarding.is_completed) {
              router.replace('/main');
              return;
            }

            setOnboardingVersion(latest.onboarding.required_version);
            setStepIndex(0);
            setErrorMessage('온보딩이 업데이트되어 처음부터 다시 진행해 주세요.');
          } catch (refreshError) {
            setErrorMessage(getRequestErrorMessage(refreshError));
          }
        } else {
          setErrorMessage(getRequestErrorMessage(error));
        }
      } finally {
        isHandlingStep.current = false;
      }
      return;
    }

    setStepIndex((currentIndex) => currentIndex + 1);
  };

  if (onboardingVersion === null || !isFirstImageReady) {
    return (
      <View style={[styles.container, styles.loadingContainer]}>
        <ActivityIndicator color={Brand[400]} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Svg height={height} pointerEvents="none" preserveAspectRatio="none" style={StyleSheet.absoluteFill} width={width}>
        <Defs>
          <LinearGradient id="onboarding-background" x1="0" x2="0" y1="0" y2="1">
            <Stop offset="0" stopColor={Brand[200]} stopOpacity="0.7" />
            <Stop offset="0.24" stopColor={Brand[200]} stopOpacity="0.32" />
            <Stop offset="0.56" stopColor="#FFFFFF" stopOpacity="0" />
          </LinearGradient>
        </Defs>
        <Rect fill="url(#onboarding-background)" height={height} width={width} />
      </Svg>

      <View
        style={[
          styles.content,
          {
            paddingBottom: bottomSafeInset + Spacing[28],
            paddingTop: Math.max(topSafeInset + Spacing.onboardingTop, height * 0.145),
          },
        ]}>
        <View style={styles.copy}>
          <AppText variant="label" style={styles.stepLabel}>step{stepIndex + 1}</AppText>
          <AppText variant="heading" style={styles.title}>{currentStep.title}</AppText>
          <AppText variant="body" style={styles.subtitle}>{currentStep.description}</AppText>
        </View>

        <Image
          accessibilityLabel="미션 카테고리를 선택하는 지도 화면"
          cachePolicy="memory-disk"
          contentFit="contain"
          source={currentStep.image}
          style={[styles.image, { height: imageHeight, marginTop: Math.max(Spacing.sectionTop, height * 0.035), width: imageWidth }]}
          transition={0}
        />

        <View accessibilityLabel={`${stepIndex + 1}단계, 총 ${onboardingSteps.length}단계`} accessibilityRole="progressbar" style={styles.progress}>
          {onboardingSteps.map((step, index) => (
            <View key={step.image} style={[styles.progressDot, index === stepIndex && styles.activeProgressDot]} />
          ))}
        </View>

        <View style={styles.spacer} />

        <ScalePressable accessibilityRole="button" onPress={handleNext} pressGuard={false} style={styles.button}>
          <AppText variant="button" style={styles.buttonText}>{isLastStep ? '여행 시작하기' : '다음'}</AppText>
        </ScalePressable>
        {errorMessage ? <AppText variant="message" style={styles.errorText}>{errorMessage}</AppText> : null}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.screenHorizontal,
  },
  copy: {
    alignItems: 'flex-start',
  },
  stepLabel: {
    color: '#8A9194',
    lineHeight: LineHeight.caption,
    marginBottom: Spacing[6],
  },
  title: {
    color: '#10161F',
    lineHeight: LineHeight.onboardingTitle,
  },
  subtitle: {
    color: '#8A9194',
    fontWeight: FontWeight.medium,
    marginTop: Spacing[21],
  },
  image: {
    alignSelf: 'center',
  },
  progress: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.iconGap,
    justifyContent: 'center',
    marginTop: Spacing[14],
  },
  progressDot: {
    backgroundColor: '#D5E0E4',
    borderRadius: Radius.dot,
    height: 4,
    width: 4,
  },
  activeProgressDot: {
    backgroundColor: Brand[400],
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
  errorText: {
    color: '#D26A6A',
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
});
