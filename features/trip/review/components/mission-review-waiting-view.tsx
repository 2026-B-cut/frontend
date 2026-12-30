import { Image } from 'expo-image';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';

import {
  Spacing,
} from '@/constants/design';
import { AppText } from '@/components/ui/app-text';
import { styles } from '@/features/trip/capture/mission-capture-styles';

const waitingIcon = require('@/assets/svg/active/waiting_icon.svg');
const blueEffect = require('@/assets/svg/effect/blue_ellipse.svg');

type MissionReviewWaitingViewProps = {
  bottomSafeInset?: number;
  topSafeInset?: number;
};

export function MissionReviewWaitingView({ bottomSafeInset = 0, topSafeInset = 0 }: MissionReviewWaitingViewProps) {
  return (
    <View style={[styles.waitingContainer, { paddingBottom: bottomSafeInset + Spacing.lg, paddingTop: topSafeInset + Spacing.reviewWaitingTop }]}>
      <StatusBar style="dark" />
      <View style={styles.waitingHeader}>
        <AppText variant="heading" style={styles.waitingTitle}>사진 감상 시작!</AppText>
      </View>

      <View style={styles.waitingIllustrationArea}>
          <Image blurRadius={6} contentFit="contain" pointerEvents="none" source={blueEffect} style={styles.waitingBlueEffect} />
        <Image accessibilityLabel="쉿" contentFit="contain" source={waitingIcon} style={styles.waitingIllustration} />
      </View>

      <View style={styles.waitingCopy}>
        <AppText variant="body" style={styles.waitingSubtitle}>작성자는 아직 비밀!</AppText>
        <AppText variant="body" style={styles.waitingDescription}>익명으로 댓글을 남겨보세요.</AppText>
        <AppText variant="body" style={styles.waitingHint}>모두 댓글을 작성하면 3초 뒤 자동으로 넘어가요.</AppText>
      </View>
    </View>
  );
}
