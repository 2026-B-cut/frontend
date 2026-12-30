import Ionicons from '@expo/vector-icons/Ionicons';
import { ActivityIndicator, ScrollView, View } from 'react-native';

import {
  Brand,
  IconSize,
  Size,
  Spacing,
} from '@/constants/design';
import { AppText } from '@/components/ui/app-text';
import { ProfileAvatar } from '@/components/profile-avatar';
import { ScalePressable } from '@/components/scale-pressable';
import { styles } from '@/features/trip/participation/mission-participation-styles';
import type { MissionSession } from '@/lib/mission-session-api';

type MissionSessionMember = MissionSession['members'][number];

type MissionParticipationViewProps = {
  bottomSafeInset: number;
  canChangeParticipation: boolean;
  currentUserId: string | null;
  handleClose: () => Promise<void>;
  handleParticipation: (participation: 'PASS' | 'PARTICIPATE') => Promise<void>;
  handleStart: () => Promise<void>;
  horizontalPadding: number;
  isMissionLeader: boolean;
  isMyParticipationActive: boolean;
  isLoading: boolean;
  isSubmitting: boolean;
  message: string;
  missionLeader: MissionSessionMember | null;
  participantCount: number;
  participatingMembers: MissionSessionMember[];
  session: MissionSession | null;
  topSafeInset: number;
};

// 미션 참여자 목록과 참여·시작 액션을 보여주는 화면입니다.
export function MissionParticipationView({
  bottomSafeInset,
  canChangeParticipation,
  currentUserId,
  handleClose,
  handleParticipation,
  handleStart,
  horizontalPadding,
  isMissionLeader,
  isMyParticipationActive,
  isLoading,
  isSubmitting,
  message,
  missionLeader,
  participantCount,
  participatingMembers,
  session,
  topSafeInset,
}: MissionParticipationViewProps) {
  return (
    <View style={styles.container}>
      <View style={[styles.closeHeader, { paddingTop: topSafeInset + Spacing[14], paddingHorizontal: horizontalPadding }]}>
        {isMissionLeader ? (
          <ScalePressable accessibilityLabel={isMissionLeader ? '미션 취소' : '미션 참여 닫기'} disabled={isSubmitting} onPress={() => void handleClose()} pressedScale={0.86} style={styles.closeButton}>
            <Ionicons color="#1D252B" name="close" size={IconSize.close} />
          </ScalePressable>
        ) : null}
      </View>

      {isLoading || (session?.members.length === 1 && !message) ? (
        <View style={styles.centerState}>
          <ActivityIndicator color={Brand[500]} />
          {session?.members.length === 1 ? <AppText variant="message" style={styles.stateText}>촬영 화면을 준비하고 있어요.</AppText> : null}
        </View>
      ) : (
        <>
          <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: horizontalPadding }]} showsVerticalScrollIndicator={false}>
            <AppText variant="heading" style={styles.title}>{session?.missionTitle ?? '미션'}</AppText>
            <AppText variant="label" style={styles.description}>시작 버튼을 누르면 모두 동시에 미션이 시작돼요</AppText>

            {missionLeader ? (
              <View style={styles.leaderCard}>
                <ProfileAvatar profileEmoji={missionLeader.profileEmoji} profileImageUrl={missionLeader.profileImageUrl} size={Size.memberAvatar} />
                <AppText variant="label" numberOfLines={1} style={styles.leaderName}>{missionLeader.nickname?.trim() || '미션장'}</AppText>
                <View style={styles.leaderBadge}>
                  <AppText variant="label" style={styles.leaderBadgeText}>방장</AppText>
                </View>
              </View>
            ) : null}

            <View style={styles.participantCard}>
              <AppText variant="text" style={styles.participantLabel}>참가자</AppText>
              {participatingMembers.map((member, index) => {
                const mine = member.userId === currentUserId;
                return (
                  <View key={member.userId || String(index)} style={[styles.memberRow, index === participatingMembers.length - 1 && styles.lastMemberRow]}>
                    <ProfileAvatar profileEmoji={member.profileEmoji} profileImageUrl={member.profileImageUrl} size={Size.memberAvatar} />
                    <AppText variant="label" numberOfLines={1} style={styles.memberName}>{member.nickname?.trim() || `멤버 ${index + 1}`}{mine ? ' (나)' : ''}</AppText>
                  </View>
                );
              })}
            </View>

            {message ? <AppText variant="message" style={styles.message}>{message}</AppText> : null}
          </ScrollView>

          {isMissionLeader ? (
            <View style={[styles.bottomAction, { paddingBottom: bottomSafeInset + Spacing[22], paddingHorizontal: horizontalPadding }]}>
              <ScalePressable
                disabled={isSubmitting || participantCount === 0 || !['WAITING', 'READY'].includes(session?.status ?? '')}
                onPress={() => void handleStart()}
                pressedScale={0.97}
                style={[styles.startButton, participantCount > 0 ? styles.enabledStartButton : styles.disabledStartButton]}>
                {isSubmitting ? <ActivityIndicator color={participantCount > 0 ? '#FFFFFF' : Brand[500]} /> : <AppText variant="button" style={[styles.startButtonText, participantCount === 0 && styles.disabledStartButtonText]}>미션 시작</AppText>}
              </ScalePressable>
            </View>
          ) : canChangeParticipation ? (
            <View style={[styles.bottomAction, { paddingBottom: bottomSafeInset + Spacing[22], paddingHorizontal: horizontalPadding }]}>
              <ScalePressable
                disabled={isSubmitting}
                onPress={() => void handleParticipation(isMyParticipationActive ? 'PASS' : 'PARTICIPATE')}
                pressedScale={0.97}
                style={[styles.participationButton, isMyParticipationActive ? styles.passButton : styles.participateButton]}>
                {isSubmitting ? (
                  <ActivityIndicator color={isMyParticipationActive ? Brand[500] : '#FFFFFF'} />
                ) : (
                  <AppText variant="button" style={[styles.participationButtonText, isMyParticipationActive && styles.passButtonText]}>
                    {isMyParticipationActive ? '패스하기' : '참여하기'}
                  </AppText>
                )}
              </ScalePressable>
            </View>
          ) : null}
        </>
      )}
    </View>
  );
}
