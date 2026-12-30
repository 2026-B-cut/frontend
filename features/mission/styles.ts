// 미션 화면과 하위 컴포넌트에서 공유하는 스타일입니다.

import { StyleSheet } from 'react-native';

import {
  AspectRatio,
  Brand,
  FontWeight,
  IconSize,
  LineHeight,
  Radius,
  Size,
  Spacing,
  TextSymbol,
} from '@/constants/design';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Brand[50],
    flex: 1,
  },
  content: {
    alignItems: 'center',
  },
  inner: {
    width: '100%',
  },
  backButton: {
    alignItems: 'flex-start',
    height: Size.backButtonHeight,
    justifyContent: 'center',
    marginBottom: Spacing[22],
    width: Size.backButtonWidth,
  },
  backIcon: {
    color: '#111111',
    ...TextSymbol.backExtraLarge,
  },
  title: {
    color: '#10161F',
    marginBottom: Spacing[18],
    marginTop: Spacing.lg,
  },
  themeRow: {
    flexDirection: 'row',
    gap: Spacing.iconGap,
    marginBottom: Spacing.xl,
    width: '100%',
  },
  themeCard: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: Radius.themeCard,
    height: Size.themeCardHeight,
    justifyContent: 'center',
    flex: 1,
  },
  selectedThemeCard: {
    borderColor: Brand[500],
    borderWidth: 3,
  },
  themeIcon: {
    height: IconSize.missionTheme,
    marginBottom: Spacing.xs,
    width: IconSize.missionTheme,
  },
  themeLabel: {
    color: '#000000',
  },
  selectedThemeLabel: {
    fontWeight: FontWeight.bold,
  },
  actionMessage: {
    color: Brand[500],
    fontWeight: FontWeight.semiBold,
    lineHeight: LineHeight.captionRelaxed,
    marginBottom: Spacing[14],
  },
  stateBox: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: Radius.md,
    gap: Spacing[10],
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing[28],
  },
  stateText: {
    color: '#676D70',
    lineHeight: LineHeight.bodySmall,
    textAlign: 'center',
  },
  missionList: {
    gap: Spacing.listGap,
  },
  missionCard: {
    backgroundColor: '#ffffff',
    borderRadius: Radius.md,
    paddingHorizontal: Spacing[22],
    paddingVertical: Spacing.xl,
  },
  missionHeaderRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: Spacing.sm,
    justifyContent: 'space-between',
  },
  missionTitleGroup: {
    flex: 1,
  },
  locationBlock: {
    marginBottom: Spacing[10],
  },
  missionTitle: {
    color: '#000000',
    marginBottom: Spacing[7],
  },
  locationText: {
    color: '#AEAEAE',
  },
  copyAddressButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    flexDirection: 'row',
    gap: Spacing.xxs,
    marginTop: Spacing.xxs,
    paddingVertical: Spacing[2],
  },
  copyAddressButtonText: {
    color: Brand[500],
    fontWeight: FontWeight.semiBold,
  },
  addMissionButton: {
    alignItems: 'center',
    backgroundColor: Brand[500],
    borderRadius: Radius.pill,
    justifyContent: 'center',
    minHeight: Size.compactButton,
    minWidth: Size.addMissionMinWidth,
    paddingHorizontal: Spacing.buttonHorizontal,
  },
  addedMissionButton: {
    alignItems: 'center',
    backgroundColor: '#8A9194',
    borderRadius: Radius.pill,
    justifyContent: 'center',
    minHeight: Size.compactButton,
    minWidth: Size.addMissionMinWidth,
    paddingHorizontal: Spacing.buttonHorizontal,
  },
  addMissionButtonText: {
    color: '#ffffff',
  },
  disabledButton: {
    opacity: 0.6,
  },
  descriptionText: {
    color: '#AEAEAE',
    lineHeight: LineHeight.captionRelaxed,
    marginBottom: Spacing.xl,
  },
  missionPhoto: {
    aspectRatio: AspectRatio.missionPreview,
    backgroundColor: '#eef3f5',
    borderRadius: Radius.smPlus,
    overflow: 'hidden',
    width: '100%',
  },
  photoPlaceholder: {
    aspectRatio: AspectRatio.missionPreview,
    backgroundColor: '#eef3f5',
    borderRadius: Radius.smPlus,
    width: '100%',
  },
  modalBackdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.26)',
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing[18],
    paddingVertical: Spacing.xxl,
  },
  dateModalBackdrop: {
    paddingBottom: Spacing.none,
    paddingHorizontal: Spacing.none,
  },
  schedulePanel: {
    backgroundColor: '#ffffff',
    borderRadius: Radius.panel,
    maxHeight: '72%',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    width: '100%',
  },
  dateSchedulePanel: {
    borderBottomLeftRadius: Radius.none,
    borderBottomRightRadius: Radius.none,
    borderTopLeftRadius: Radius.sheet,
    borderTopRightRadius: Radius.sheet,
    maxHeight: '82%',
    paddingBottom: Spacing.panelPadding,
    paddingHorizontal: Spacing[30],
    paddingTop: Spacing[30],
  },
  schedulePanelTitle: {
    color: '#10161F',
    marginBottom: Spacing.sectionGap,
  },
  scheduleList: {
    gap: Spacing[10],
  },
  selectedScheduleBox: {
    backgroundColor: '#F6F8FA',
    borderRadius: Radius.lgPlus,
    marginBottom: Spacing.lg,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.panelPadding,
  },
  selectedScheduleDate: {
    marginTop: Spacing.xxs,
  },
  dateGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing[10],
  },
  dateGridScroll: {
    maxHeight: Size.dateGridMaxHeight,
  },
  dateOption: {
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: Radius.pill,
    height: Size.dateCell,
    justifyContent: 'center',
    width: Size.dateCell,
  },
  selectedDateOption: {
    backgroundColor: Brand[200],
  },
  dateOptionText: {
    color: '#8A9194',
  },
  selectedDateOptionText: {
    color: '#10161F',
    fontWeight: FontWeight.medium,
  },
  dateEmptyText: {
    color: '#8A9194',
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.captionRelaxed,
  },
  confirmDateButton: {
    alignItems: 'center',
    backgroundColor: Brand[500],
    borderRadius: Radius.pill,
    height: Size.buttonMedium,
    justifyContent: 'center',
    marginTop: Spacing[17],
    width: '100%',
  },
  confirmDateButtonText: {
    color: '#FFFFFF',
  },
  scheduleItem: {
    alignItems: 'center',
    backgroundColor: '#F4F7F8',
    borderRadius: Radius.cardSmall,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: Size.scheduleItemHeight,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  disabledScheduleItem: {
    opacity: 0.55,
  },
  scheduleTextGroup: {
    flex: 1,
  },
  scheduleName: {
    color: '#10161F',
  },
  scheduleDate: {
    color: '#8A9194',
    marginTop: Spacing.descriptionGap,
  },
  scheduleMissionCount: {
    color: Brand[500],
    marginLeft: Spacing.sm,
  },
  panelLoader: {
    marginTop: Spacing[14],
  },
});
