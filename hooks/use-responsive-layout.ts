import { useMemo } from 'react';
import { useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Size,
  Spacing,
} from '@/constants/design';

export function useResponsiveLayout() {
  const { width, height } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  return useMemo(() => {
    const screenRatio = height / width;
    const isCompactWidth = width < 390;
    const isTallScreen = screenRatio >= 1.9;
    const isWideScreen = screenRatio < 1.55;
    const horizontalPadding = isCompactWidth ? Spacing.screenHorizontalCompact : Spacing.screenHorizontal;
    const availableWidth = width - horizontalPadding * 2;
    const contentMaxWidth = isWideScreen ? Size.contentMaxWide : Size.contentMax;
    const mediaMaxWidth = isWideScreen ? Size.mediaMaxWide : Size.mediaMax;
    const centerContentOffset = isTallScreen ? -Spacing.xl : isWideScreen ? Spacing.sm : Spacing.none;
    const bottomSafeInset = Math.max(insets.bottom, 0);
    const topSafeInset = Math.max(insets.top, 0);
    const bottomActionInset = bottomSafeInset + (isTallScreen ? Spacing.xxxl : Spacing.xl);
    const topInset = topSafeInset + (isTallScreen ? Spacing.xxl : Spacing.xl);

    return {
      width,
      height,
      screenRatio,
      isCompactWidth,
      isTallScreen,
      isWideScreen,
      availableWidth,
      horizontalPadding,
      contentMaxWidth,
      mediaMaxWidth,
      centerContentOffset,
      bottomActionInset,
      bottomSafeInset,
      topSafeInset,
      topInset,
    };
  }, [height, insets.bottom, insets.top, width]);
}
