import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  IconSize,
  LineHeight,
  Radius,
  Size,
  Spacing,
  TextSymbol,
  Typography,
} from '@/constants/design';

// 일정 목록 화면과 일정 카드에서 공유하는 스타일입니다.
export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  scrollArea: {
    flex: 1,
  },
  content: {
    paddingTop: Spacing[34],
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    height: Size.header,
    justifyContent: 'space-between',
  },
  backButton: {
    alignItems: 'flex-start',
    height: Size.headerAction,
    justifyContent: 'center',
    width: Size.headerAction,
  },
  backIcon: {
    color: '#10161F',
    ...TextSymbol.back,
  },
  topTitle: {
    color: '#10161F',
    flex: 1,
    ...Typography.header,
    lineHeight: LineHeight.bodyLarge,
    textAlign: 'center',
  },
  topSpacer: {
    width: Size.headerAction,
  },
  createCard: {
    backgroundColor: Brand[50],
    borderRadius: Radius.cardLarge,
    minHeight: Size.createCardMinHeight,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing[18],
  },
  createTopRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.lg,
    justifyContent: 'center',
    marginBottom: Spacing[18],
  },
  birdIcon: {
    height: IconSize.bird,
    width: IconSize.bird,
  },
  createCopy: {
    flex: 1,
    minWidth: 0,
  },
  createTitle: {
    color: '#10161F',
    lineHeight: LineHeight.captionRelaxed,
  },
  createSubtitle: {
    color: '#8A9194',
    lineHeight: LineHeight.helper,
    marginTop: Spacing[10],
  },
  createButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: Brand[400],
    borderRadius: Radius.pill,
    height: Size.createButtonHeight,
    justifyContent: 'center',
  },
  createButtonText: {
    color: '#ffffff',
    fontWeight: FontWeight.semiBold,
  },
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing.contentTop,
    minHeight: Size.compactRow,
  },
  sectionTitle: {
    color: '#000000',
    lineHeight: LineHeight.heading,
  },
  sectionActions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.buttonGap,
  },
  moreButton: {
    alignItems: 'center',
    alignSelf: 'center',
    height: Size.moreButtonHeight,
    justifyContent: 'center',
    minWidth: Size.moreButtonMinWidth,
    paddingTop: Spacing.none,
  },
  moreIcon: {
    color: '#8A9194',
    ...TextSymbol.more,
    textAlign: 'center',
    textAlignVertical: 'center',
  },
  doneText: {
    color: Brand[500],
    ...Typography.buttonSmall,
    fontWeight: FontWeight.extraBold,
    lineHeight: LineHeight.bodySmall,
  },
  scheduleList: {
    gap: Spacing.listGap,
    marginTop: Spacing[18],
  },
  scheduleCardWrap: {
    position: 'relative',
    zIndex: 1,
  },
  draggingScheduleCardWrap: {
    elevation: 8,
    zIndex: 10,
  },
  crownBadge: {
    height: Size.crownBadge,
    marginLeft: Spacing.xs,
    width: Size.crownBadge,
  },
  scheduleCard: {
    alignItems: 'center',
    backgroundColor: Brand[50],
    borderRadius: Radius.card,
    flexDirection: 'row',
    minHeight: Size.scheduleCardMinHeight,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.lg,
  },
  creatorScheduleCard: {
    backgroundColor: Brand[100],
  },
  closedScheduleCard: {
    backgroundColor: '#F6F9FB',
  },
  editingScheduleCard: {
    borderColor: '#DAE5EA',
    borderWidth: 1,
  },
  scheduleBody: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    minWidth: 0,
  },
  scheduleThumb: {
    alignItems: 'center',
    backgroundColor: Brand[200],
    borderRadius: Radius.lgPlus,
    height: Size.scheduleThumbnail,
    justifyContent: 'center',
    width: Size.scheduleThumbnail,
  },
  scheduleThumbText: {
    color: Brand[600],
  },
  scheduleInfo: {
    flex: 1,
    marginLeft: Spacing[18],
    minWidth: 0,
  },
  scheduleTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minWidth: 0,
  },
  scheduleTitle: {
    color: '#000000',
    flexShrink: 1,
    lineHeight: LineHeight.header,
    minWidth: 0,
  },
  scheduleDate: {
    color: '#7A909A',
    lineHeight: LineHeight.captionRelaxed,
    marginTop: Spacing.xxs,
  },
  chevron: {
    color: '#8A9194',
    ...TextSymbol.scheduleChevron,
    marginLeft: Spacing.md,
  },
  galleryIcon: {
    height: IconSize.gallery,
    marginLeft: Spacing.md,
    width: IconSize.gallery,
  },
  editActions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.sm,
    marginLeft: Spacing.sm,
  },
  deletePill: {
    alignItems: 'center',
    backgroundColor: '#FFF0EC',
    borderRadius: Radius.pill,
    justifyContent: 'center',
    minHeight: Size.compactButton,
    minWidth: Size.deleteMinWidth,
    paddingHorizontal: Spacing.sm,
  },
  deletePillText: {
    color: '#D06958',
    fontWeight: FontWeight.extraBold,
  },
  dragHandleBox: {
    alignItems: 'center',
    height: Size.dragHandleHeight,
    justifyContent: 'center',
    width: Size.dragHandleWidth,
  },
  dragHandle: {
    color: '#9AA1A5',
    ...TextSymbol.drag,
  },
  pinnedLabel: {
    color: Brand[500],
    fontWeight: FontWeight.bold,
    marginLeft: Spacing.sm,
  },
  emptyBox: {
    alignItems: 'center',
    backgroundColor: '#F6F9FB',
    borderRadius: Radius.lgPlus,
    marginTop: Spacing[18],
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.xl,
  },
  emptyTitle: {
    color: '#10161F',
  },
  emptyDescription: {
    color: '#8A9194',
    lineHeight: LineHeight.captionRelaxed,
    marginTop: Spacing.inlineGap,
    textAlign: 'center',
  },
  messageText: {
    color: '#D06958',
    fontWeight: FontWeight.semiBold,
    lineHeight: LineHeight.captionRelaxed,
    marginTop: Spacing[14],
  },
});
