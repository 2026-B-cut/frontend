// 일정 생성 후 동행자 초대 링크를 공유하는 모달 UI입니다.

import { ActivityIndicator, Modal, View } from 'react-native';

import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { AppText } from '@/components/ui/app-text';

import { styles } from '../trip-create-styles';

type TripInviteModalProps = {
  visible: boolean;
  isSharingInvite: boolean;
  message: string;
  onClose: () => void;
  onShare: () => void;
  onCopyLink: () => void;
};

export function TripInviteModal({ visible, isSharingInvite, message, onClose, onShare, onCopyLink }: TripInviteModalProps) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <Pressable accessibilityLabel="초대 닫기" onPress={onClose} style={styles.inviteModalBackdrop}>
        <Pressable style={styles.invitePanel}>
          <AppText variant="listLabel" style={styles.invitePanelTitle}>동행자 추가하기</AppText>
          <View style={styles.inviteTopDivider} />

          <View style={styles.inviteOptionsRow}>
            <Pressable accessibilityRole="button" accessibilityLabel="카카오톡으로 초대하기" onPress={onShare} style={styles.inviteOption}>
              <View style={[styles.kakaoInviteAvatar, isSharingInvite && styles.disabledButton]}>
                {isSharingInvite ? <ActivityIndicator color="#3A2D00" /> : <AppText variant="inherit" style={styles.kakaoTalkText}>TALK</AppText>}
              </View>
              <AppText variant="meta" style={styles.inviteOptionText}>카카오톡</AppText>
            </Pressable>

            {[
              { label: '연진이', color: '#E9EDF0' },
              { label: '김민지', color: '#E9EDF0' },
            ].map((item) => (
              <Pressable accessibilityRole="button" accessibilityLabel={`${item.label}에게 카카오톡 초대하기`} key={item.label} onPress={onShare} style={styles.inviteOption}>
                <View style={[styles.inviteContactAvatar, { backgroundColor: item.color }]}>
                  <View style={styles.contactKakaoBadge}>
                    <AppText variant="inherit" style={styles.contactKakaoText}>TALK</AppText>
                  </View>
                </View>
                <AppText variant="meta" style={styles.inviteOptionText}>{item.label}</AppText>
              </Pressable>
            ))}
          </View>

          <View style={styles.inviteMiddleDivider} />

          <Pressable accessibilityRole="button" accessibilityLabel="초대 링크 복사하기" onPress={onCopyLink} style={styles.copyInviteButton}>
            <AppText variant="meta" style={styles.copyInviteText}>링크 복사하기</AppText>
            <View style={styles.copyIcon}>
              <View style={styles.copyIconBack} />
              <View style={styles.copyIconFront} />
            </View>
          </Pressable>
          {message ? <AppText variant="caption" style={styles.inviteMessageText}>{message}</AppText> : null}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
