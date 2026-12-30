import Ionicons from '@expo/vector-icons/Ionicons';
import { StatusBar } from 'expo-status-bar';
import { ActivityIndicator, View } from 'react-native';

import {
  IconSize,
  Spacing,
} from '@/constants/design';
import { AppText } from '@/components/ui/app-text';
import { ScalePressable } from '@/components/scale-pressable';
import { styles } from '@/features/trip/capture/mission-capture-styles';

type MissionCapturePermissionStateProps = {
  bottomSafeInset: number;
  onClose: () => void;
  onRequestPermission?: () => void;
  topSafeInset: number;
  variant: 'loading' | 'denied';
};

// 카메라 권한과 촬영 참여 가능 여부에 따른 상태 화면입니다.
export function MissionCapturePermissionState({ bottomSafeInset, onClose, onRequestPermission, topSafeInset, variant }: MissionCapturePermissionStateProps) {
  if (variant === 'loading') {
    return (
      <View style={styles.stateScreen}>
        <StatusBar hidden />
        <ActivityIndicator color="#ffffff" />
      </View>
    );
  }

  return (
    <View style={[styles.stateScreen, { paddingBottom: bottomSafeInset + Spacing.sectionBottom, paddingTop: topSafeInset + Spacing.xl }]}>
      <StatusBar hidden />
      <ScalePressable accessibilityLabel="닫기" onPress={onClose} pressedScale={0.86} style={styles.permissionCloseButton}>
        <Ionicons color="#ffffff" name="close" size={IconSize.closeLarge} />
      </ScalePressable>
      <View style={styles.permissionContent}>
        <AppText variant="dialogTitle" style={styles.permissionTitle}>카메라 권한이 필요해요</AppText>
        <AppText variant="body" style={styles.permissionText}>미션 인증 사진을 촬영하려면 카메라 접근을 허용해 주세요.</AppText>
        <ScalePressable onPress={onRequestPermission} pressedScale={0.96} style={styles.permissionButton}>
          <AppText variant="buttonMedium" style={styles.permissionButtonText}>권한 허용</AppText>
        </ScalePressable>
      </View>
    </View>
  );
}
