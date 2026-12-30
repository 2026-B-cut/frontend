import { StyleSheet } from 'react-native';

import {
  Brand,
  Radius,
  Size,
  Spacing,
} from '@/constants/design';

export const styles = StyleSheet.create({
  container: {
    marginTop: Spacing.routeTop,
  },
  dayCard: {
    marginBottom: Spacing[18],
  },
  dayHeader: {
    alignItems: 'center',
    backgroundColor: Brand[100],
    borderRadius: Radius.sm,
    flexDirection: 'row',
    minHeight: Size.controlSmall,
    paddingHorizontal: Spacing.md,
  },
  dayToggle: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    minHeight: Size.controlSmall,
  },
  dayTitle: {
    color: '#10161F',
    marginLeft: Spacing[23],
  },
  dayDate: {
    color: '#8A9194',
    marginLeft: Spacing.sm,
  },
  routeButton: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'center',
    minHeight: Size.controlSmall,
    paddingLeft: Spacing[10],
  },
  routeButtonText: {
    color: Brand[600],
  },
  disabledButton: {
    opacity: 0.45,
  },
  missionList: {
    gap: Spacing[22],
    marginLeft: Spacing.routeMissionIndent,
    marginTop: Spacing[22],
  },
  missionRow: {
    backgroundColor: '#F5F5F5',
    borderRadius: Radius.card,
    justifyContent: 'center',
    minHeight: Size.missionRowHeight,
    paddingHorizontal: Spacing.xl,
    paddingVertical: Spacing.sm,
  },
  missionCopy: {
    flex: 1,
  },
  missionTitle: {
    color: '#10161F',
  },
  missionLocation: {
    color: '#8A9194',
    marginTop: Spacing.descriptionGap,
  },
});
