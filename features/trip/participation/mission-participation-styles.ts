import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
} from '@/constants/design';

// 미션 참여 화면의 참여자 목록과 하단 액션 스타일입니다.
export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  closeHeader: {
    height: 60,
  },
  closeButton: {
    alignItems: 'center',
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  centerState: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  stateText: {
    color: '#8A9194',
    marginTop: 12,
  },
  content: {
    flexGrow: 1,
    paddingBottom: 28,
    paddingTop: 47,
  },
  title: {
    color: '#10161F',
    textAlign: 'center',
  },
  description: {
    color: '#8A9194',
    marginTop: 10,
    textAlign: 'center',
  },
  leaderCard: {
    alignItems: 'center',
    backgroundColor: Brand[50],
    borderRadius: 20,
    flexDirection: 'row',
    gap: 13,
    marginTop: 99,
    minHeight: 59,
    paddingHorizontal: 16,
  },
  leaderName: {
    color: '#10161F',
    flexShrink: 1,
  },
  leaderBadge: {
    backgroundColor: Brand[200],
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  leaderBadgeText: {
    color: Brand[400],
    fontWeight: FontWeight.semiBold,
  },
  participantCard: {
    backgroundColor: '#F6F9FB',
    borderRadius: 20,
    marginTop: 22,
    paddingBottom: 10,
    paddingHorizontal: 16,
    paddingTop: 17,
  },
  participantLabel: {
    color: '#8A9194',
    marginBottom: 8,
  },
  memberRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 13,
    minHeight: 68,
  },
  lastMemberRow: {
    marginBottom: 0,
  },
  memberName: {
    color: '#10161F',
    flex: 1,
    fontWeight: FontWeight.semiBold,
  },
  bottomAction: {
    backgroundColor: '#FFFFFF',
    paddingTop: 12,
  },
  startButton: {
    alignItems: 'center',
    borderRadius: 999,
    height: 63,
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
    borderRadius: 999,
    height: 63,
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
    marginTop: 18,
    textAlign: 'center',
  },
});
