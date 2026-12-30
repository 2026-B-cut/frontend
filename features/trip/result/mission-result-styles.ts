import { StyleSheet } from 'react-native';

import {
  AspectRatio,
  Brand,
  Radius,
  Size,
  Spacing,
} from '@/constants/design';

// 미션 결과 화면의 결과 카드와 이동 버튼 스타일입니다.
export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  title: {
    color: '#252B30',
    textAlign: 'center',
  },
  subtitle: {
    color: '#8A9194',
    marginTop: Spacing[7],
    textAlign: 'center',
  },
  centerState: {
    alignItems: 'center',
    flex: 1,
    gap: Spacing[10],
    justifyContent: 'center',
    paddingHorizontal: Spacing.screenHorizontal,
  },
  emptyContent: {
    flex: 1,
  },
  toast: {
    alignSelf: 'center',
    backgroundColor: 'rgba(24, 31, 35, 0.9)',
    borderRadius: Radius.pill,
    color: '#FFFFFF',
    left: 24,
    overflow: 'hidden',
    paddingHorizontal: Spacing[18],
    paddingVertical: Spacing[11],
    position: 'absolute',
    right: 24,
    textAlign: 'center',
  },
  resultContent: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'flex-start',
  },
  resultHeading: {
    alignItems: 'center',
    overflow: 'visible',
    width: '100%',
    zIndex: 0,
  },
  effects: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 0,
  },
  pinkEffect: {
    height: Size.pinkEffectHeight,
    left: -8,
    position: 'absolute',
    top: 165,
    width: Size.pinkEffectWidth,
  },
  yellowEffect: {
    height: Size.yellowEffectHeight,
    position: 'absolute',
    right: -80,
    top: 50,
    width: Size.yellowEffectWidth,
  },
  blueEffect: {
    bottom: 72,
    height: Size.blueEffectHeight,
    left: -20,
    position: 'absolute',
    width: Size.blueEffectWidth,
  },
  photo: {
    aspectRatio: AspectRatio.portrait,
    borderRadius: Radius.xl,
    marginTop: Spacing.xxl,
    width: '78%',
    zIndex: 1,
  },
  footer: {
    alignItems: 'center',
    marginTop: 'auto',
    width: '100%',
    zIndex: 2,
  },
  savedText: {
    color: '#8A9194',
    marginBottom: Spacing[17],
  },
  tripButton: {
    alignItems: 'center',
    backgroundColor: Brand[400],
    borderRadius: Radius.pill,
    height: Size.primaryButtonHeight,
    justifyContent: 'center',
    width: '100%',
  },
  tripButtonText: {
    color: '#FFFFFF',
  },
});
