import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  IconSize,
  Radius,
  Size,
  Spacing,
  TextSymbol,
} from '@/constants/design';

// active 여행 화면의 미션 가로 목록 타일 스타일입니다.
export const styles = StyleSheet.create({
  sectionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  sectionLabel: {
    color: '#8A9194',
  },
  routeLink: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.inlineGap,
    paddingHorizontal: Spacing.xxs,
    paddingVertical: Spacing[2],
  },
  routeLinkText: {
    color: Brand[500],
    fontWeight: FontWeight.bold,
  },
  routeLinkArrow: {
    color: Brand[500],
    ...TextSymbol.routeArrow,
  },
  photoStrip: {
    alignItems: 'center',
    gap: Spacing.xs,
    paddingRight: Spacing.xl,
  },
  inviteTile: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderColor: '#E7EAEB',
    borderRadius: Radius.xxl,
    borderWidth: 3,
    height: Size.addTileHeight,
    justifyContent: 'center',
    shadowColor: '#000000',
    shadowOffset: { height: 3, width: 0 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
    width: Size.addTileWidth,
  },
  addTileIcon: {
    height: IconSize.missionAdd,
    width: IconSize.missionAdd,
  },
  addTileText: {
    color: '#8A9194',
    fontWeight: FontWeight.medium,
    marginTop: Spacing.xs,
  },
  photoTile: {
    alignItems: 'center',
    height: Size.missionTileHeight,
    justifyContent: 'center',
    overflow: 'visible',
    transform: [{ rotate: '4deg' }],
    width: Size.missionTileWidth,
  },
  blockedMissionTile: {
    opacity: 0.35,
  },
  photoTileGradient: {
    ...StyleSheet.absoluteFillObject,
  },
  photoTileInner: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.xl,
    height: Size.tileInnerHeight,
    overflow: 'hidden',
    padding: Spacing.xxs,
    width: Size.tileInnerWidth,
  },
  missionTileContent: {
    alignItems: 'center',
    borderRadius: Radius.lg,
    flex: 1,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  todayMissionTileInner: {
    backgroundColor: Brand[300],
  },
  futureMissionTileInner: {
    backgroundColor: '#C3D2D7',
  },
  missionTileIcon: {
    height: IconSize.missionTile,
    width: IconSize.missionTile,
  },
});
