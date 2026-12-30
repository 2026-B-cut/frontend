import { StyleSheet } from 'react-native';

import {
  LineHeight,
  Size,
  Spacing,
} from '@/constants/design';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  intro: {
    marginTop: Spacing[28],
  },
  tripName: {
    color: '#10161F',
    lineHeight: LineHeight.bodySmall,
  },
  introDescription: {
    color: '#8A9194',
    marginTop: Spacing.xxs,
  },
  permissionHint: {
    color: '#8A9194',
    marginTop: Spacing[18],
    textAlign: 'center',
  },
  stateBox: {
    alignItems: 'center',
    gap: Spacing[10],
    justifyContent: 'center',
    minHeight: Size.stateMinHeight,
    paddingHorizontal: Spacing.lg,
  },
  stateText: {
    color: '#6F7E84',
    textAlign: 'center',
  },
});
