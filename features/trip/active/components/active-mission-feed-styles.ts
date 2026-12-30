import { StyleSheet } from 'react-native';

import {
  Brand,
  IconSize,
  LineHeight,
  Radius,
  Size,
  Spacing,
} from '@/constants/design';

// active 여행 화면의 미션 사진 피드 스타일입니다.
export const styles = StyleSheet.create({
  feedPanel: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: Radius.sheet,
    borderTopRightRadius: Radius.sheet,
    marginHorizontal: -Spacing.screenHorizontal,
    marginTop: Spacing[28],
    minHeight: Size.feedMinHeight,
    paddingBottom: Spacing.sheetPadding,
    paddingHorizontal: Spacing.screenHorizontal,
    paddingTop: Spacing[18],
  },
  emptyFeedPanel: {
    minHeight: 0,
    paddingBottom: Spacing[30],
  },
  dayLabel: {
    borderBottomColor: '#E7EAEB',
    borderBottomWidth: 1,
    color: '#8A9194',
    marginHorizontal: -Spacing.screenHorizontal,
    marginBottom: Spacing[28],
    paddingBottom: Spacing[14],
    paddingHorizontal: Spacing.screenHorizontal,
  },
  feedMissionItem: {
    flexDirection: 'row',
    gap: Spacing[15],
    paddingBottom: Spacing[38],
  },
  feedIcon: {
    alignItems: 'center',
    backgroundColor: Brand[400],
    borderRadius: Radius.full,
    height: Size.feedIconSlot,
    justifyContent: 'center',
    width: Size.feedIconSlot,
  },
  feedCameraIcon: {
    height: IconSize.feedCamera,
    width: IconSize.feedCamera,
  },
  feedCopy: {
    flex: 1,
  },
  feedTitle: {
    color: '#10161F',
  },
  feedLocation: {
    color: '#8A9194',
    marginTop: Spacing.xxs,
  },
  feedPhotoRow: {
    gap: Spacing.itemGap,
    paddingRight: Spacing.xl,
    paddingTop: Spacing[22],
  },
  feedPhoto: {
    backgroundColor: '#E3E9EC',
    borderRadius: Radius.mdPlus,
    height: Size.feedPhotoHeight,
    width: Size.feedPhotoWidth,
  },
  stateBox: {
    alignItems: 'center',
    paddingHorizontal: Spacing[28],
    paddingTop: Spacing[28],
  },
  stateText: {
    color: '#8A9194',
    lineHeight: LineHeight.captionRelaxed,
    textAlign: 'center',
  },
  emptyBox: {
    alignItems: 'center',
    paddingVertical: Spacing[34],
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
});
