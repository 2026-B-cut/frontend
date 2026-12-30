import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  Radius,
  Size,
  Spacing,
} from '@/constants/design';

// 미션 참여 화면의 참여자 목록과 하단 액션 스타일입니다.
export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  closeHeader: {
    height: Size.closeHeaderHeight,
  },
  closeButton: {
    alignItems: 'center',
    height: Size.controlMedium,
    justifyContent: 'center',
    width: Size.controlMedium,
  },
  centerState: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  stateText: {
    color: '#8A9194',
    marginTop: Spacing.sm,
  },
  content: {
    flexGrow: 1,
    paddingBottom: Spacing[28],
    paddingTop: Spacing.participationTop,
  },
  title: {
    color: '#10161F',
    textAlign: 'center',
  },
  description: {
    color: '#8A9194',
    marginTop: Spacing[10],
    textAlign: 'center',
  },
  leaderCard: {
    alignItems: 'center',
    backgroundColor: Brand[50],
    borderRadius: Radius.card,
    flexDirection: 'row',
    gap: Spacing[13],
    marginTop: Spacing.leaderCardTop,
    minHeight: Size.leaderCardMinHeight,
    paddingHorizontal: Spacing.cardPadding,
  },
  leaderName: {
    color: '#10161F',
    flexShrink: 1,
  },
  leaderBadge: {
    backgroundColor: Brand[200],
    borderRadius: Radius.badge,
    paddingHorizontal: Spacing.xs,
    paddingVertical: Spacing.xxs,
  },
  leaderBadgeText: {
    color: Brand[400],
    fontWeight: FontWeight.semiBold,
  },
  participantCard: {
    backgroundColor: '#F6F9FB',
    borderRadius: Radius.card,
    marginTop: Spacing[22],
    paddingBottom: Spacing[10],
    paddingHorizontal: Spacing.cardPadding,
    paddingTop: Spacing[17],
  },
  participantLabel: {
    color: '#8A9194',
    marginBottom: Spacing.xs,
  },
  memberRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing[13],
    minHeight: Size.memberRowHeight,
  },
  lastMemberRow: {
    marginBottom: Spacing.none,
  },
  memberName: {
    color: '#10161F',
    flex: 1,
    fontWeight: FontWeight.semiBold,
  },
  bottomAction: {
    backgroundColor: '#FFFFFF',
    paddingTop: Spacing.sm,
  },
  startButton: {
    alignItems: 'center',
    borderRadius: Radius.pill,
    height: Size.primaryButtonHeight,
    justifyContent: 'center',
  },
  enabledStartButton: {
    backgroundColor: Brand[400],
  },
  disabledStartButton: {
    backgroundColor: Brand[100],
  },
  startButtonText: {
    color: '#FFFFFF',
  },
  disabledStartButtonText: {
    color: Brand[500],
  },
  participationButton: {
    alignItems: 'center',
    borderRadius: Radius.pill,
    height: Size.primaryButtonHeight,
    justifyContent: 'center',
  },
  participateButton: {
    backgroundColor: Brand[400],
  },
  passButton: {
    backgroundColor: Brand[100],
  },
  participationButtonText: {
    color: '#FFFFFF',
  },
  passButtonText: {
    color: Brand[500],
  },
  message: {
    color: '#D06958',
    marginTop: Spacing[18],
    textAlign: 'center',
  },
});
