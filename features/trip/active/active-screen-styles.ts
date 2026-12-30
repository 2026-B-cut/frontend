import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  Spacing,
} from '@/constants/design';

// active 화면의 기본 컨테이너와 스크롤 영역 스타일입니다.
export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  scrollContent: {
    backgroundColor: '#ffffff',
    paddingTop: Spacing[28],
  },
  inlineMessage: {
    color: Brand[500],
    fontWeight: FontWeight.bold,
    marginTop: Spacing[10],
  },
});
