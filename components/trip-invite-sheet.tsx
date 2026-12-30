import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { ActivityIndicator, Modal, StyleSheet, View } from 'react-native';

import {
  Brand,
  IconSize,
  Icons,
  Radius,
  Size,
  Spacing,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { AppText } from '@/components/ui/app-text';

import { type TripInvite } from '@/lib/trip-invite-api';

type TripInviteSheetProps = {
  bottomSafeInset: number;
  invite: TripInvite | null;
  isSharing: boolean;
  message?: string;
  onClose: () => void;
  onCopy: () => void;
  onShare: () => void;
  visible: boolean;
};

export function TripInviteSheet({ bottomSafeInset, invite, isSharing, message, onClose, onCopy, onShare, visible }: TripInviteSheetProps) {
  return (
    <Modal animationType="fade" transparent visible={visible && Boolean(invite)} onRequestClose={onClose}>
      <Pressable accessibilityLabel="초대 닫기" onPress={onClose} style={styles.backdrop}>
        <Pressable style={[styles.panel, { marginBottom: bottomSafeInset + Spacing.xs, paddingBottom: Spacing[22] }]}>
          <AppText variant="header" style={styles.title}>동행자 추가하기</AppText>
          <View style={styles.titleDivider} />
          <View style={styles.optionsRow}>
            <Pressable accessibilityRole="button" accessibilityLabel="카카오톡으로 초대하기" disabled={isSharing} onPress={onShare} style={styles.option}>
              <View style={[styles.kakaoAvatar, isSharing && styles.disabled]}>
                {isSharing ? <ActivityIndicator color="#3A2D00" /> : <Image contentFit="contain" source={Icons.auth.kakaoTalk} style={styles.kakaoIcon} />}
              </View>
              <AppText variant="meta" style={styles.optionText}>카카오톡</AppText>
            </Pressable>
          </View>
          <View style={styles.divider} />
          <Pressable accessibilityRole="button" accessibilityLabel="초대 링크 복사하기" onPress={onCopy} style={styles.copyButton}>
            <AppText variant="meta" style={styles.copyText}>링크 복사하기</AppText>
            <Ionicons color="#54676F" name="copy-outline" size={IconSize.md} />
          </Pressable>
          {message ? <AppText variant="caption" style={styles.message}>{message}</AppText> : null}
        </Pressable>
      </Pressable>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.24)',
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing[18],
  },
  panel: {
    backgroundColor: '#ffffff',
    borderRadius: Radius.modal,
    overflow: 'hidden',
    paddingTop: Spacing.lg,
    width: '100%',
  },
  title: {
    color: '#000000',
    paddingHorizontal: Spacing.xxl,
  },
  titleDivider: {
    backgroundColor: '#E8ECEF',
    height: Size.divider,
    marginTop: Spacing.dividerGap,
  },
  optionsRow: {
    flexDirection: 'row',
    gap: Spacing.actionGap,
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing[13],
  },
  option: {
    alignItems: 'center',
    gap: Spacing.optionGap,
    width: Size.optionWidth,
  },
  kakaoAvatar: {
    alignItems: 'center',
    backgroundColor: '#FBE339',
    borderRadius: Radius.full,
    height: Size.avatarSmall,
    justifyContent: 'center',
    width: Size.avatarSmall,
  },
  kakaoIcon: {
    height: IconSize.kakaoLarge,
    width: IconSize.kakaoLarge,
  },
  optionText: {
    color: '#54676F',
  },
  divider: {
    backgroundColor: '#E7ECEE',
    height: Size.divider,
    marginTop: Spacing.dividerGap,
  },
  copyButton: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#E7ECEE',
    borderRadius: Radius.lg,
    flexDirection: 'row',
    height: Size.buttonRegular,
    justifyContent: 'space-between',
    marginTop: Spacing[13],
    paddingHorizontal: Spacing[28],
    width: '85%',
  },
  copyText: {
    color: '#54676F',
  },
  message: {
    color: Brand[500],
    marginTop: Spacing[10],
    paddingHorizontal: Spacing.xxl,
  },
  disabled: {
    opacity: 0.6,
  },
});
