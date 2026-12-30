import { StyleSheet } from 'react-native';

import {
  FontWeight,
  IconSize,
  LineHeight,
  Radius,
  Size,
  Spacing,
} from '@/constants/design';

// active 여행 화면의 미션 시작 팝업 스타일입니다.
export const styles = StyleSheet.create({
  missionStartOverlay: {
    backgroundColor: 'rgba(16, 22, 31, 0.28)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  missionStartDialog: {
    borderTopLeftRadius: Radius.sheet,
    borderTopRightRadius: Radius.sheet,
    minHeight: Size.missionDialogMinHeight,
    overflow: 'hidden',
    paddingBottom: Spacing.panelPadding,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.dialogPadding,
    position: 'relative',
    width: '100%',
  },
  missionStartFrame: {
    bottom: -20,
    left: -20,
    position: 'absolute',
    right: -20,
    top: -20,
    transform: [{ scale: 1.5 }],
    zIndex: 0,
  },
  missionStartContent: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'space-between',
    zIndex: 1,
  },
  missionStartCardIcon: {
    height: IconSize.missionStart,
    marginVertical: Spacing.sm,
    width: IconSize.missionStart,
  },
  missionStartQuestion: {
    lineHeight: LineHeight.chip,
    textAlign: 'center',
  },
  missionStartDescription: {
    fontWeight: FontWeight.medium,
    marginTop: Spacing.xs,
    maxWidth: Size.missionDescriptionMaxWidth,
    textAlign: 'center',
  },
  missionStartMessage: {
    color: '#C94435',
    lineHeight: LineHeight.bodySmall,
    marginTop: Spacing[14],
    textAlign: 'center',
  },
  missionStartButton: {
    alignItems: 'center',
    borderRadius: Radius.pill,
    height: Size.missionStartButtonHeight,
    justifyContent: 'center',
    marginTop: Spacing[28],
    width: '100%',
  },
  missionStartButtonText: {
    color: '#FFFFFF',
    fontWeight: FontWeight.bold,
  },
});
