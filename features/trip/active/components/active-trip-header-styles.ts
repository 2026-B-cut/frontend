import { StyleSheet } from 'react-native';

import {
  LineHeight,
  Spacing,
} from '@/constants/design';

// active 여행 화면의 일정 제목과 상단 액션 영역 스타일입니다.
export const styles = StyleSheet.create({
  tripHeader: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: Spacing.itemGap,
    justifyContent: 'space-between',
    marginBottom: Spacing[38],
    marginTop: Spacing.sm,
  },
  tripTitleBlock: {
    flex: 1,
    minWidth: 0,
  },
  tripTitleRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.iconGap,
    minWidth: 0,
  },
  tripTitle: {
    color: '#2D3C43',
    flexShrink: 1,
    lineHeight: LineHeight.tripTitle,
  },
  creatorCrown: {
    height: 20,
    width: 20,
  },
  companionsText: {
    color: '#8A9194',
    flex: 1,
    marginTop: Spacing.xxs,
  },
  headerActions: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.xxs,
  },
  settingsButton: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  headerIcon: {
    height: 20,
    width: 20,
  },
});
