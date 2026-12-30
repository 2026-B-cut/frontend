import Ionicons from '@expo/vector-icons/Ionicons';
import { ActivityIndicator, Modal, View } from 'react-native';

import {
  Brand,
  IconSize,
  Spacing,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { AppText } from '@/components/ui/app-text';
import { INVITE_COMPANIONS } from '@/features/trip/invite/trip-invite-data';

import { styles } from '@/features/trip/invite/trip-invite-styles';

type TripInviteCreateProps = {
  avatarSize: number;
  bottomActionInset: number;
  companionsTopGap: number;
  contentTopGap: number;
  endDate?: string;
  inviteSheetVisible: boolean;
  isCreatingInvite: boolean;
  isSharingInvite: boolean;
  message: string;
  onCloseInviteSheet: () => void;
  onCopyInviteLink: () => void;
  onCreateInvite: () => void;
  onShareInvite: () => void;
  onStartTrip: () => void;
  roomName: string;
  startButtonPadding: number;
  startDate?: string;
  titleSize: number;
  peopleCount?: string;
};

// 일정 초대 생성과 공유 수단을 제공하는 화면입니다.
export function TripInviteCreate({
  avatarSize,
  bottomActionInset,
  companionsTopGap,
  contentTopGap,
  endDate,
  inviteSheetVisible,
  isCreatingInvite,
  isSharingInvite,
  message,
  onCloseInviteSheet,
  onCopyInviteLink,
  onCreateInvite,
  onShareInvite,
  onStartTrip,
  roomName,
  startButtonPadding,
  startDate,
  titleSize,
  peopleCount,
}: TripInviteCreateProps) {
  return (
    <>
      <View style={[styles.content, { paddingTop: contentTopGap }]}>
        <View>
          <AppText variant="heading" style={[styles.heading, { fontSize: titleSize }]}>동행자를{`\n`}추가해 주세요</AppText>
          <AppText variant="meta" style={styles.description}>카톡으로 여행갈 친구들을 모아보세요!</AppText>
        </View>

        <View style={styles.scheduleSummary}>
          <AppText variant="listTitle" style={styles.scheduleName}>{roomName}</AppText>
          {startDate && endDate ? <AppText variant="caption" style={styles.scheduleMeta}>{startDate} - {endDate}</AppText> : null}
          {peopleCount ? <AppText variant="caption" style={styles.scheduleMeta}>총 {peopleCount}명까지 함께할 수 있어요.</AppText> : null}
        </View>

        <View style={[styles.companions, { marginTop: companionsTopGap }]}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="동행자 추가하기"
            disabled={isCreatingInvite}
            onPress={onCreateInvite}
            style={styles.companionItem}>
            <View style={[styles.addAvatar, { height: avatarSize, width: avatarSize }, isCreatingInvite && styles.disabledButton]}>
              {isCreatingInvite ? <ActivityIndicator color={Brand[500]} /> : <AppText variant="inherit" style={styles.addIcon}>+</AppText>}
            </View>
            <AppText variant="meta" style={styles.mutedLabel}>추가</AppText>
          </Pressable>
          {INVITE_COMPANIONS.map((item) => (
            <View key={item.label} style={styles.companionItem}>
              <View style={[styles.avatar, { backgroundColor: item.color, height: avatarSize, width: avatarSize }]} />
              <AppText variant="meta" style={item.label === '나' ? styles.activeLabel : styles.mutedLabel}>{item.label}</AppText>
            </View>
          ))}
        </View>
        {message && !inviteSheetVisible ? <AppText variant="caption" style={styles.inlineMessageText}>{message}</AppText> : null}
      </View>

      <Pressable onPress={onStartTrip} style={[styles.startButton, { paddingVertical: startButtonPadding }]}>
        <AppText variant="button" style={styles.startButtonText}>여행 시작</AppText>
      </Pressable>

      <Modal animationType="fade" transparent visible={inviteSheetVisible} onRequestClose={onCloseInviteSheet}>
        <Pressable accessibilityLabel="초대 닫기" onPress={onCloseInviteSheet} style={styles.modalBackdrop}>
          <Pressable style={[styles.invitePanel, { paddingBottom: bottomActionInset + Spacing[18] }]}>
            <AppText variant="cardTitle" style={styles.invitePanelTitle}>동행자 추가하기</AppText>
            <View style={styles.inviteOptionsRow}>
              <Pressable accessibilityRole="button" accessibilityLabel="카카오톡으로 초대하기" onPress={onShareInvite} style={styles.inviteOption}>
                <View style={[styles.kakaoInviteAvatar, isSharingInvite && styles.disabledButton]}>
                  {isSharingInvite ? <ActivityIndicator color="#3A2D00" /> : <AppText variant="inherit" style={styles.kakaoTalkText}>TALK</AppText>}
                </View>
                <AppText variant="label" style={styles.inviteOptionText}>카카오톡</AppText>
              </Pressable>
              {INVITE_COMPANIONS.map((item) => (
                <Pressable accessibilityRole="button" accessibilityLabel={`${item.label}에게 초대 공유`} key={`invite-${item.label}`} onPress={onShareInvite} style={styles.inviteOption}>
                  <View style={[styles.inviteContactAvatar, { backgroundColor: item.color }]}>
                    <View style={styles.contactKakaoBadge}>
                      <AppText variant="inherit" style={styles.contactKakaoText}>TALK</AppText>
                    </View>
                  </View>
                  <AppText variant="label" style={styles.inviteOptionText}>{item.label}</AppText>
                </Pressable>
              ))}
            </View>

            <View style={styles.inviteDivider} />

            <Pressable accessibilityRole="button" accessibilityLabel="초대 링크 복사하기" onPress={onCopyInviteLink} style={styles.copyInviteButton}>
              <AppText variant="message" style={styles.copyInviteText}>링크 복사하기</AppText>
              <Ionicons color="#626E75" name="copy-outline" size={IconSize.action} />
            </Pressable>
            {message ? <AppText variant="caption" style={styles.inviteMessageText}>{message}</AppText> : null}
          </Pressable>
        </Pressable>
      </Modal>
    </>
  );
}
