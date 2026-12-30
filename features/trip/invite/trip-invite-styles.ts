import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  LineHeight,
  Radius,
  Size,
  Spacing,
  TextSymbol,
} from '@/constants/design';

// 여행 초대 화면의 레이아웃과 상태별 표현을 담당하는 스타일입니다.
export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  centerContainer: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    flex: 1,
    gap: Spacing.md,
    justifyContent: 'center',
    paddingHorizontal: Spacing[28],
  },
  content: {
    flex: 1,
  },
  heading: {
    color: '#000000',
  },
  description: {
    color: '#AEAEAE',
    marginTop: Spacing.xs,
  },
  scheduleSummary: {
    backgroundColor: '#F4F7F8',
    borderRadius: Radius.cardSmall,
    gap: Spacing.iconGap,
    marginTop: Spacing[30],
    paddingHorizontal: Spacing[18],
    paddingVertical: Spacing.cardPadding,
  },
  scheduleName: {
    color: '#10161F',
    fontWeight: FontWeight.extraBold,
  },
  scheduleMeta: {
    color: '#6D7478',
  },
  companions: {
    flexDirection: 'row',
    gap: Spacing.itemGap,
  },
  companionItem: {
    alignItems: 'center',
    gap: Spacing.xs,
  },
  addAvatar: {
    alignItems: 'center',
    backgroundColor: '#e9ecef',
    borderRadius: Radius.full,
    justifyContent: 'center',
  },
  addIcon: {
    color: Brand[500],
    ...TextSymbol.add,
  },
  avatar: {
    borderRadius: Radius.full,
  },
  activeLabel: {
    color: Brand[500],
  },
  mutedLabel: {
    color: '#b2b2b2',
  },
  inlineMessageText: {
    color: '#D06958',
    marginTop: Spacing.sm,
  },
  startButton: {
    alignItems: 'center',
    backgroundColor: Brand[500],
    borderRadius: Radius.pill,
    justifyContent: 'center',
    shadowColor: Brand[500],
    shadowOffset: { height: 8, width: 0 },
    shadowOpacity: 0.26,
    shadowRadius: 18,
  },
  startButtonText: {
    color: '#ffffff',
  },
  modalBackdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  invitePanel: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: Radius.panel,
    borderTopRightRadius: Radius.panel,
    overflow: 'hidden',
    paddingTop: Spacing[23],
  },
  invitePanelTitle: {
    color: '#10161F',
    paddingHorizontal: Spacing.xxxl,
  },
  inviteOptionsRow: {
    flexDirection: 'row',
    gap: Spacing[22],
    paddingHorizontal: Spacing.xxxl,
    paddingTop: Spacing[27],
  },
  inviteOption: {
    alignItems: 'center',
    gap: Spacing.optionGap,
    width: Size.inviteOptionWidth,
  },
  kakaoInviteAvatar: {
    alignItems: 'center',
    backgroundColor: '#FBE339',
    borderRadius: Radius.full,
    height: Size.inviteAvatar,
    justifyContent: 'center',
    width: Size.inviteAvatar,
  },
  kakaoTalkText: {
    color: '#3A2D00',
    ...TextSymbol.kakao,
  },
  inviteContactAvatar: {
    borderRadius: Radius.full,
    height: Size.inviteAvatar,
    position: 'relative',
    width: Size.inviteAvatar,
  },
  contactKakaoBadge: {
    alignItems: 'center',
    backgroundColor: '#FBE339',
    borderColor: '#ffffff',
    borderRadius: Radius.full,
    borderWidth: 2,
    bottom: 1,
    height: Size.contactBadgeSmall,
    justifyContent: 'center',
    position: 'absolute',
    right: 0,
    width: Size.contactBadgeSmall,
  },
  contactKakaoText: {
    color: '#3A2D00',
    ...TextSymbol.kakaoContact,
  },
  inviteOptionText: {
    color: '#72787D',
  },
  inviteDivider: {
    backgroundColor: '#E8ECEF',
    height: Size.divider,
    marginTop: Spacing.lg,
  },
  copyInviteButton: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#E9EDF0',
    borderRadius: Radius.lg,
    flexDirection: 'row',
    height: Size.inviteButtonHeight,
    justifyContent: 'space-between',
    marginTop: Spacing.actionGap,
    paddingHorizontal: Spacing[28],
    width: '77%',
  },
  copyInviteText: {
    color: '#626E75',
    fontWeight: FontWeight.semiBold,
  },
  inviteMessageText: {
    color: Brand[500],
    marginTop: Spacing[10],
    paddingHorizontal: Spacing.xxxl,
  },
  previewTitle: {
    color: '#10161F',
  },
  previewCard: {
    alignItems: 'center',
    backgroundColor: '#F4F7F8',
    borderRadius: Radius.lg,
    gap: Spacing.xs,
    paddingHorizontal: Spacing.panelPadding,
    paddingVertical: Spacing.panelPadding,
    width: '100%',
  },
  roomName: {
    color: '#10161F',
    fontWeight: FontWeight.extraBold,
    textAlign: 'center',
  },
  previewText: {
    color: '#6D7478',
    lineHeight: LineHeight.bodySmall,
    textAlign: 'center',
  },
  centerMessage: {
    color: '#6D7478',
    lineHeight: LineHeight.bodySmall,
    textAlign: 'center',
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: Brand[500],
    borderRadius: Radius.pill,
    justifyContent: 'center',
    minHeight: Size.primaryButtonSmall,
    paddingHorizontal: Spacing[38],
  },
  disabledButton: {
    opacity: 0.45,
  },
  primaryButtonText: {
    color: '#ffffff',
  },
});
