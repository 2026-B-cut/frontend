import { StyleSheet } from 'react-native';

import {
  Brand,
  Radius,
  Spacing,
} from '@/constants/design';

// 미션 투표 화면의 선택 카드와 하단 버튼 스타일입니다.
export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  centerState: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  content: {
    paddingTop: Spacing.md,
  },
  title: {
    color: '#2D3C43',
    textAlign: 'center',
  },
  description: {
    color: '#8A9194',
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  photoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.listGap,
    marginTop: Spacing.voteGridTop,
  },
  photoCard: {
    borderColor: 'transparent',
    borderRadius: Radius.lg,
    borderWidth: 4,
    overflow: 'hidden',
    position: 'relative',
    width: '48%',
  },
  selectedPhotoCard: {
    borderColor: Brand[400],
  },
  ownPhotoCard: {
    opacity: 0.48,
  },
  photo: {
    aspectRatio: 3 / 4,
    width: '100%',
  },
  selectedBadge: {
    alignItems: 'center',
    backgroundColor: Brand[400],
    borderRadius: Radius.pill,
    height: 32,
    justifyContent: 'center',
    position: 'absolute',
    right: 9,
    top: 9,
    width: 32,
  },
  message: {
    color: '#D06958',
    marginTop: Spacing[18],
    textAlign: 'center',
  },
  footer: {
    backgroundColor: '#FFFFFF',
    bottom: 0,
    left: 0,
    paddingTop: Spacing[10],
    position: 'absolute',
    right: 0,
  },
  voteButton: {
    alignItems: 'center',
    backgroundColor: Brand[400],
    borderRadius: Radius.voteButton,
    height: 63,
    justifyContent: 'center',
  },
  voteButtonText: {
    color: '#FFFFFF',
  },
  disabledButton: {
    opacity: 0.42,
  },
});
