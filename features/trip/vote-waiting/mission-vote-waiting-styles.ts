import { StyleSheet } from 'react-native';

import {
  FontWeight,
  Size,
  Spacing,
} from '@/constants/design';

// 투표 대기 화면의 결과 안내와 장식 스타일입니다.
export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
    overflow: 'hidden',
  },
  title: {
    color: '#2D3C43',
    marginTop: Spacing.voteWaitingTop,
    textAlign: 'center',
  },
  effects: {
    ...StyleSheet.absoluteFillObject,
  },
  pinkEffect: {
    height: Size.pinkEffectHeight,
    left: -8,
    position: 'absolute',
    top: 165,
    width: Size.pinkEffectWidth,
  },
  yellowEffect: {
    height: Size.yellowEffectLargeHeight,
    position: 'absolute',
    right: -90,
    top: 120,
    width: Size.yellowEffectLargeWidth,
  },
  blueEffect: {
    bottom: 72,
    height: Size.blueEffectHeight,
    left: -20,
    position: 'absolute',
    width: Size.blueEffectWidth,
  },
  copy: {
    bottom: 118,
    left: 24,
    position: 'absolute',
    right: 24,
  },
  description: {
    color: '#8A9194',
    fontWeight: FontWeight.medium,
    textAlign: 'center',
  },
});
