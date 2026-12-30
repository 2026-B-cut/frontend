import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  LineHeight,
  Radius,
  Size,
  Spacing,
} from '@/constants/design';

// active 여행 화면의 날짜별 미션 관리 모달 스타일입니다.
export const styles = StyleSheet.create({
  modalBackdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(0, 0, 0, 0.28)',
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: Spacing[18],
    paddingVertical: Spacing[34],
  },
  missionPanel: {
    backgroundColor: '#ffffff',
    borderRadius: Radius.panel,
    maxHeight: '72%',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.xl,
    width: '100%',
  },
  panelTitle: {
    color: '#10161F',
    marginBottom: Spacing.md,
  },
  missionListMessage: {
    color: Brand[500],
    fontWeight: FontWeight.bold,
    lineHeight: LineHeight.caption,
    marginBottom: Spacing.sm,
  },
  panelMissionList: {
    gap: Spacing.listGap,
  },
  panelEmptyBox: {
    alignItems: 'center',
    paddingVertical: Spacing[26],
  },
  emptyTitle: {
    color: '#2D3C43',
  },
  emptyText: {
    color: '#8A9194',
    lineHeight: LineHeight.captionRelaxed,
    marginTop: Spacing.xxs,
    textAlign: 'center',
  },
  missionDateGroup: {
    gap: Spacing.xs,
  },
  missionDateTitle: {
    color: '#53626A',
    fontWeight: FontWeight.extraBold,
    marginBottom: Spacing.inlineGap,
  },
  emptyDateBox: {
    backgroundColor: '#F4F7F8',
    borderRadius: Radius.cardSmall,
    paddingHorizontal: Spacing[14],
    paddingVertical: Spacing.md,
  },
  emptyDateText: {
    color: '#9AA3A8',
    fontWeight: FontWeight.semiBold,
  },
  panelMissionItem: {
    backgroundColor: '#F4F7F8',
    borderRadius: Radius.lg,
    gap: Spacing[10],
    padding: Spacing.sm,
  },
  panelMissionOpenArea: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  blockedMissionOpenArea: {
    opacity: 0.45,
  },
  panelMissionActions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.xs,
    justifyContent: 'flex-end',
  },
  iconActionButton: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.full,
    height: Size.iconButtonSmall,
    justifyContent: 'center',
    width: Size.iconButtonSmall,
  },
  disabledButton: {
    opacity: 0.6,
  },
  dateEditorGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.xs,
  },
  dateEditorOption: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.pill,
    justifyContent: 'center',
    minHeight: Size.compactButton,
    paddingHorizontal: Spacing.sm,
  },
  selectedDateEditorOption: {
    backgroundColor: Brand[500],
  },
  dateEditorText: {
    color: '#53626A',
    fontWeight: FontWeight.bold,
  },
  selectedDateEditorText: {
    color: '#FFFFFF',
  },
  panelMissionPhoto: {
    backgroundColor: '#E3E9EC',
    borderRadius: Radius.md,
    height: Size.missionPhoto,
    width: Size.missionPhoto,
  },
  panelMissionPhotoPlaceholder: {
    backgroundColor: '#E3E9EC',
    borderRadius: Radius.md,
    height: Size.missionPhoto,
    width: Size.missionPhoto,
  },
  panelMissionCopy: {
    flex: 1,
  },
  panelMissionTitle: {
    color: '#10161F',
  },
  panelMissionDescription: {
    color: '#8A9194',
    marginTop: Spacing.descriptionGap,
  },
  panelMissionStatus: {
    color: Brand[500],
    marginTop: Spacing[6],
  },
});
