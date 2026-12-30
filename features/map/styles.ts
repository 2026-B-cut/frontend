import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  IconSize,
  LineHeight,
  Radius,
  Size,
  Spacing,
  TextSymbol,
  Typography,
} from '@/constants/design';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Brand[50],
    flex: 1,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    height: Size.header,
    justifyContent: 'space-between',
    marginBottom: Spacing.headerBottom,
    width: '100%',
  },
  backButton: {
    alignItems: 'flex-start',
    height: Size.touchTarget,
    justifyContent: 'center',
    width: Size.headerAction,
  },
  backIcon: {
    color: '#202124',
    ...TextSymbol.backLarge,
  },
  headerSpacer: {
    width: Size.headerAction,
  },
  title: {
    color: '#10161F',
    ...Typography.listLabel,
    textAlign: 'center',
  },
  categoryRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing[18],
    justifyContent: 'center',
    marginBottom: Spacing[38],
    transform: [{ translateY: 0 }],
    width: '100%',
  },
  categoryItem: {
    flex: 1,
  },
  categoryButton: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: Radius.pill,
    flexDirection: 'row',
    flex: 1,
    gap: Spacing.buttonGap,
    justifyContent: 'center',
    minHeight: Size.compactButton,
    paddingHorizontal: Spacing[13],
    shadowColor: '#000000',
    shadowOffset: { height: 3, width: 0 },
    shadowOpacity: 0.12,
    shadowRadius: 8,
  },
  selectedCategoryButton: {
    backgroundColor: Brand[400],
  },
  categoryIcon: {
    height: IconSize.mapTheme,
    width: IconSize.mapTheme,
  },
  categoryLabel: {
    color: Brand[900],
  },
  selectedCategoryLabel: {
    color: '#ffffff',
    fontWeight: FontWeight.bold,
  },
  mapArea: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    marginBottom: Spacing[28],
  },
  mapContent: {
    alignItems: 'center',
    gap: Spacing.sm,
    transform: [{ translateY: 36 }],
  },
  mapGuideText: {
    color: '#8A9194',
    lineHeight: LineHeight.captionRelaxed,
    paddingHorizontal: Spacing.xs,
    textAlign: 'center',
  },
  mapPieceStage: {
    height: '100%',
    position: 'relative',
    width: '100%',
  },
  mapImage: {
    height: '100%',
    opacity: 0.9,
    width: '100%',
  },
  districtTouchLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  districtTouchTarget: {
    backgroundColor: 'transparent',
    position: 'absolute',
  },
  /*
  // 디버그 스타일을 사용할 때는 @/constants/design에서 brandRgba도 가져옵니다.
  districtTouchDebugOverlay: {
    alignItems: 'center',
    backgroundColor: brandRgba(500, 0.28),
    borderColor: Brand[600],
    borderRadius: 4,
    borderWidth: 1,
    bottom: -6,
    justifyContent: 'center',
    left: -6,
    position: 'absolute',
    right: -6,
    top: -6,
  },
  districtTouchDebugText: {
    color: Brand[800],
    textAlign: 'center',
  },
  */
  mapLoadingIndicator: {
    left: '50%',
    position: 'absolute',
    top: '50%',
    transform: [{ translateX: -10 }, { translateY: -10 }],
  },
  mapStatusBox: {
    alignItems: 'center',
    backgroundColor: 'rgba(255, 255, 255, 0.92)',
    borderRadius: Radius.cardSmall,
    gap: Spacing[7],
    left: '50%',
    minWidth: Size.mapStatusMinWidth,
    paddingHorizontal: Spacing[14],
    paddingVertical: Spacing[10],
    position: 'absolute',
    top: '50%',
    transform: [{ translateX: -78 }, { translateY: -24 }],
  },
  mapStatusText: {
    color: '#5e686d',
    fontWeight: FontWeight.semiBold,
    textAlign: 'center',
  },
  overlay: {
    alignItems: 'center',
    backgroundColor: 'rgba(20, 25, 27, 0.72)',
    bottom: 0,
    justifyContent: 'flex-start',
    left: 0,
    paddingHorizontal: Spacing[18],
    paddingTop: Spacing.mapOverlayTop,
    position: 'absolute',
    right: 0,
    top: 0,
  },
  overlayTitle: {
    color: '#ffffff',
    marginBottom: Spacing.lg,
  },
  frameDeck: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  backMissionCard: {
    position: 'absolute',
    zIndex: 1,
  },
  backFrameLeft: {
    opacity: 1,
    transform: [{ translateX: -4 }, { translateY: 7 }, { rotate: '-11deg' }],
  },
  backFrameRight: {
    opacity: 1,
    transform: [{ translateX: 3 }, { translateY: 7 }, { rotate: '11deg' }],
  },
  frontMissionCard: {
    alignItems: 'center',
    elevation: 0,
    justifyContent: 'center',
    position: 'absolute',
    zIndex: 3,
  },
  pagination: {
    flexDirection: 'row',
    gap: Spacing[10],
    marginBottom: Spacing.sm,
    marginTop: Spacing[10],
    transform: [{ translateY: -32 }],
  },
  pageDot: {
    backgroundColor: 'rgba(255, 255, 255, 0.62)',
    borderRadius: Radius.full,
    height: Size.pageDot,
    width: Size.pageDot,
  },
  activeDot: {
    backgroundColor: '#ffffff',
  },
  overlayActions: {
    flexDirection: 'row',
    gap: Spacing.xs,
    width: '90%',
  },
  overlayButtonTarget: {
    flex: 1,
  },
  overlayButton: {
    alignItems: 'center',
    backgroundColor: '#E1E9EC',
    borderRadius: Radius.xxl,
    flex: 1,
    justifyContent: 'center',
    minHeight: Size.overlayButtonHeight,
    paddingHorizontal: Spacing.buttonHorizontal,
  },
  overlayButtonText: {
    color: '#5e686d',
  },
});
