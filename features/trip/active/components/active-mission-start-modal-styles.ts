import { StyleSheet } from 'react-native';

import {
  FontWeight,
  LineHeight,
} from '@/constants/design';

// active 여행 화면의 미션 시작 팝업 스타일입니다.
export const styles = StyleSheet.create({
  missionStartOverlay: {
    backgroundColor: 'rgba(16, 22, 31, 0.28)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  missionStartDialog: {
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    minHeight: 450,
    overflow: 'hidden',
    paddingBottom: 22,
    paddingHorizontal: 20,
    paddingTop: 30,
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
    height: 150,
    marginVertical: 12,
    width: 150,
  },
  missionStartQuestion: {
    lineHeight: LineHeight.chip,
    textAlign: 'center',
  },
  missionStartDescription: {
    fontWeight: FontWeight.medium,
    marginTop: 8,
    maxWidth: 320,
    textAlign: 'center',
  },
  missionStartMessage: {
    color: '#C94435',
    lineHeight: LineHeight.bodySmall,
    marginTop: 14,
    textAlign: 'center',
  },
  missionStartButton: {
    alignItems: 'center',
    borderRadius: 999,
    height: 55,
    justifyContent: 'center',
    marginTop: 28,
    width: '100%',
  },
  missionStartButtonText: {
    color: '#FFFFFF',
    fontWeight: FontWeight.bold,
  },
});
