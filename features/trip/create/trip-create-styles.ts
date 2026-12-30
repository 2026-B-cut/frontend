// 일정 생성 화면과 하위 컴포넌트에서 공유하는 스타일입니다.

import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  IconSize,
  Radius,
  Size,
  Spacing,
  TextSymbol,
} from '@/constants/design';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  content: {
    flex: 1,
  },
  stepText: {
    color: Brand[500],
    marginBottom: Spacing.xs,
  },
  heading: {
    color: '#10161F',
  },
  description: {
    color: '#8A9194',
    marginTop: Spacing.inlineGap,
  },
  calendarSection: {
    marginTop: Spacing.formSectionTop,
  },
  calendarHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  monthTitle: {
    color: '#10161F',
  },
  monthButtons: {
    flexDirection: 'row',
    gap: Spacing.md,
  },
  monthButton: {
    alignItems: 'center',
    height: Size.monthButtonSmall,
    justifyContent: 'center',
    width: Size.monthButtonSmall,
  },
  monthButtonText: {
    color: '#10161F',
    ...TextSymbol.calendarArrow,
  },
  disabledMonthButtonText: {
    color: '#DDE3E6',
  },
  weekdayRow: {
    flexDirection: 'row',
    marginTop: Spacing.xl,
  },
  weekdayText: {
    color: '#10161F',
    flex: 1,
    textAlign: 'center',
  },
  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: Spacing.inlineGap,
    minHeight: Size.calendarMinHeight,
  },
  dayCell: {
    alignItems: 'center',
    height: Size.dayCellCompact,
    justifyContent: 'center',
    width: '14.285714%',
  },
  rangeFill: {
    backgroundColor: Brand[200],
    borderRadius: Radius.full,
    height: Size.controlSmall,
    position: 'absolute',
    width: Size.controlSmall,
  },
  dayText: {
    color: '#8A9194',
    zIndex: 1,
  },
  outsideMonthText: {
    color: '#DCE3E6',
  },
  disabledDayText: {
    color: '#DCE3E6',
  },
  selectedDayText: {
    color: '#10161F',
    fontWeight: FontWeight.medium,
  },
  tripSetupSection: {
    marginTop: Spacing.tripSetupTop,
  },
  formLabel: {
    color: '#8A9194',
    marginBottom: Spacing.xxs,
  },
  inputLine: {
    alignItems: 'center',
    borderBottomColor: '#D6D6D6',
    borderBottomWidth: 1,
    flexDirection: 'row',
    height: Size.inputLineHeight,
  },
  scheduleInput: {
    color: '#10161F',
    flex: 1,
    fontWeight: FontWeight.medium,
    height: Size.inputLineHeight,
    includeFontPadding: false,
    padding: Spacing.none,
    textAlignVertical: 'center',
  },
  clearButton: {
    alignItems: 'center',
    height: Size.touchTarget,
    justifyContent: 'center',
    width: Size.touchTarget,
  },
  clearButtonText: {
    color: '#CECECE',
    ...TextSymbol.clear,
  },
  messageText: {
    color: '#D06958',
    marginBottom: Spacing[10],
    textAlign: 'center',
  },
  nextButton: {
    alignItems: 'center',
    backgroundColor: Brand[500],
    borderRadius: Radius.pill,
    justifyContent: 'center',
    shadowColor: Brand[500],
    shadowOffset: { height: 8, width: 0 },
    shadowOpacity: 0.26,
    shadowRadius: 18,
  },
  disabledButton: {
    opacity: 0.65,
  },
  startTripButton: {
    backgroundColor: Brand[100],
    shadowOpacity: 0,
  },
  nextButtonText: {
    color: '#ffffff',
  },
  startTripButtonText: {
    color: Brand[500],
  },
  inviteModalBackdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.24)',
    flex: 1,
    justifyContent: 'flex-end',
    paddingBottom: Spacing.inviteModalBottom,
    paddingHorizontal: Spacing[18],
  },
  invitePanel: {
    backgroundColor: '#ffffff',
    borderRadius: Radius.panel,
    overflow: 'hidden',
    paddingBottom: Spacing.xl,
    paddingTop: Spacing.sheetPadding,
    width: '100%',
  },
  invitePanelTitle: {
    color: '#10161F',
    paddingHorizontal: Spacing.xxl,
  },
  inviteTopDivider: {
    backgroundColor: '#E8ECEF',
    height: Size.divider,
    marginTop: Spacing[22],
  },
  inviteMiddleDivider: {
    backgroundColor: '#E8ECEF',
    height: Size.divider,
  },
  inviteOptionsRow: {
    flexDirection: 'row',
    gap: Spacing.xs,
    paddingBottom: Spacing[14],
    paddingHorizontal: Spacing.xxl,
    paddingTop: Spacing[14],
  },
  inviteOption: {
    alignItems: 'center',
    gap: Spacing.optionGap,
    width: Size.inviteOptionCompact,
  },
  kakaoInviteAvatar: {
    alignItems: 'center',
    backgroundColor: '#FBE339',
    borderRadius: Radius.full,
    height: Size.avatarSmall,
    justifyContent: 'center',
    width: Size.avatarSmall,
  },
  kakaoTalkText: {
    color: '#3A2D00',
    ...TextSymbol.kakaoSmall,
  },
  inviteContactAvatar: {
    borderRadius: Radius.full,
    height: Size.avatarSmall,
    position: 'relative',
    width: Size.avatarSmall,
  },
  contactKakaoBadge: {
    alignItems: 'center',
    backgroundColor: '#FBE339',
    borderColor: '#ffffff',
    borderRadius: Radius.full,
    borderWidth: 2,
    bottom: 4,
    height: Size.contactBadge,
    justifyContent: 'center',
    position: 'absolute',
    right: -2,
    width: Size.contactBadge,
  },
  contactKakaoText: {
    color: '#3A2D00',
    ...TextSymbol.kakaoContact,
  },
  inviteOptionText: {
    color: '#54676F',
  },
  copyInviteButton: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: '#E9EDF0',
    borderRadius: Radius.lg,
    flexDirection: 'row',
    height: Size.buttonRegular,
    justifyContent: 'space-between',
    marginTop: Spacing.actionGap,
    paddingHorizontal: Spacing[34],
    width: '81%',
  },
  copyInviteText: {
    color: '#54676F',
  },
  copyIcon: {
    height: IconSize.copy,
    position: 'relative',
    width: IconSize.copy,
  },
  copyIconBack: {
    borderColor: '#54676F',
    borderRadius: Radius.dot,
    borderWidth: 2,
    height: Size.copySheetHeight,
    left: 4,
    position: 'absolute',
    top: 5,
    width: Size.copySheetWidth,
  },
  copyIconFront: {
    backgroundColor: '#E9EDF0',
    borderColor: '#54676F',
    borderRadius: Radius.dot,
    borderWidth: 2,
    height: Size.copySheetHeight,
    left: 10,
    position: 'absolute',
    top: 0,
    width: Size.copySheetWidth,
  },
  inviteMessageText: {
    color: Brand[500],
    marginTop: Spacing[10],
    paddingHorizontal: Spacing.xxl,
  },
});
