import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  LineHeight,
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
    paddingTop: 34,
  },
  topBar: {
    alignItems: 'center',
    flexDirection: 'row',
    height: 48,
    justifyContent: 'space-between',
  },
  backButton: {
    alignItems: 'flex-start',
    height: 48,
    justifyContent: 'center',
    width: 48,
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
    width: 48,
  },
  createCard: {
    backgroundColor: Brand[50],
    borderRadius: 32,
    minHeight: 174,
    paddingHorizontal: 24,
    paddingVertical: 18,
  },
  createTopRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 20,
    justifyContent: 'center',
    marginBottom: 18,
  },
  birdIcon: {
    height: 88,
    width: 88,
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
    marginTop: 10,
  },
  createButton: {
    alignItems: 'center',
    alignSelf: 'stretch',
    backgroundColor: Brand[400],
    borderRadius: 999,
    height: 46,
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
    marginTop: 48,
    minHeight: 34,
  },
  sectionTitle: {
    color: '#000000',
    lineHeight: LineHeight.heading,
  },
  sectionActions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 10,
  },
  moreButton: {
    alignItems: 'center',
    alignSelf: 'center',
    height: 30,
    justifyContent: 'center',
    minWidth: 26,
    paddingTop: 0,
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
    gap: 12,
    marginTop: 18,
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
    height: 15,
    marginLeft: 8,
    width: 15,
  },
  scheduleCard: {
    alignItems: 'center',
    backgroundColor: Brand[50],
    borderRadius: 20,
    flexDirection: 'row',
    minHeight: 88,
    paddingHorizontal: 24,
    paddingVertical: 20,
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
    borderRadius: 18,
    height: 48,
    justifyContent: 'center',
    width: 48,
  },
  scheduleThumbText: {
    color: Brand[600],
  },
  scheduleInfo: {
    flex: 1,
    marginLeft: 18,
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
    marginTop: 4,
  },
  chevron: {
    color: '#8A9194',
    ...TextSymbol.scheduleChevron,
    marginLeft: 16,
  },
  galleryIcon: {
    height: 22,
    marginLeft: 16,
    width: 22,
  },
  editActions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    marginLeft: 12,
  },
  deletePill: {
    alignItems: 'center',
    backgroundColor: '#FFF0EC',
    borderRadius: 999,
    justifyContent: 'center',
    minHeight: 38,
    minWidth: 58,
    paddingHorizontal: 12,
  },
  deletePillText: {
    color: '#D06958',
    fontWeight: FontWeight.extraBold,
  },
  dragHandleBox: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: 34,
  },
  dragHandle: {
    color: '#9AA1A5',
    ...TextSymbol.drag,
  },
  pinnedLabel: {
    color: Brand[500],
    fontWeight: FontWeight.bold,
    marginLeft: 12,
  },
  emptyBox: {
    alignItems: 'center',
    backgroundColor: '#F6F9FB',
    borderRadius: 18,
    marginTop: 18,
    paddingHorizontal: 24,
    paddingVertical: 24,
  },
  emptyTitle: {
    color: '#10161F',
  },
  emptyDescription: {
    color: '#8A9194',
    lineHeight: LineHeight.captionRelaxed,
    marginTop: 2,
    textAlign: 'center',
  },
  messageText: {
    color: '#D06958',
    fontWeight: FontWeight.semiBold,
    lineHeight: LineHeight.captionRelaxed,
    marginTop: 14,
  },
});
