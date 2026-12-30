// main 홈과 매거진 카드에서 사용하는 스타일 모음입니다.
import { StyleSheet } from 'react-native';

import {
  AspectRatio,
  Brand,
  LineHeight,
  Radius,
  Size,
  Spacing,
} from '@/constants/design';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing[27],
  },
  logoText: {
    height: Size.smallLogoHeight,
    width: Size.smallLogoWidth,
  },
  logoButton: {
    alignItems: 'flex-start',
    justifyContent: 'center',
  },
  profileButton: {
    borderRadius: Radius.full,
    height: Size.avatarSmall,
    overflow: 'hidden',
    width: Size.avatarSmall,
  },
  magazineCard: {
    backgroundColor: Brand[900],
    borderRadius: Radius.card,
    flex: 1,
    flexDirection: 'row',
    gap: Spacing.cardGap,
    overflow: 'hidden',
    paddingHorizontal: Spacing.xxl,
    paddingVertical: Spacing.xxl,
    width: '100%',
  },
  homeScroll: {
    flex: 1,
    width: '100%',
  },
  homeScrollContent: {
    paddingBottom: Spacing.sectionBottom,
  },
  magazineList: {
    gap: Spacing.xxl,
    width: '100%',
  },
  magazineItem: {
    width: '100%',
  },
  singleMagazineFrame: {
    backgroundColor: '#EAEAEA',
    gap: Spacing.none,
    padding: Spacing.none,
  },
  singleMagazineInner: {
    backgroundColor: '#EAEAEA',
    borderRadius: Radius.card,
    flex: 1,
    overflow: 'hidden',
    position: 'relative',
  },
  singleMagazineTitle: {
    aspectRatio: AspectRatio.singleMagazineTitle,
    left: '2%',
    position: 'absolute',
    top: '1%',
    width: '80%',
    zIndex: 1,
  },
  singleMagazinePhoto: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 10,
  },
  singleMagazineDotTop: {
    height: Size.magazineDotLarge,
    left: '2%',
    position: 'absolute',
    top: '23%',
    width: Size.magazineDotLarge,
    zIndex: 1,
  },
  singleMagazineDotBottom: {
    bottom: '15%',
    height: Size.magazineDotSmall,
    position: 'absolute',
    right: '2%',
    width: Size.magazineDotSmall,
    zIndex: 1,
  },
  singleMagazinePhotoBubble: {
    borderRadius: Radius.full,
    bottom: '1%',
    height: Size.magazineBubble,
    left: '2%',
    position: 'absolute',
    width: Size.magazineBubble,
    zIndex: 1,
  },
  singleMagazineNumber: {
    aspectRatio: AspectRatio.singleMagazineNumber,
    bottom: '1%',
    position: 'absolute',
    right: '2%',
    width: '35%',
    zIndex: 1,
  },
  emptyMagazineState: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  emptyMagazineImage: {
    height: Size.emptyIllustration,
    width: Size.emptyIllustration,
  },
  emptyMagazineImageTarget: {
    height: Size.emptyIllustration,
    width: Size.emptyIllustration,
  },
  emptyMagazineCopy: {
    alignItems: 'center',
    marginTop: Spacing.xxxl,
    width: '100%',
  },
  emptyMagazineTitle: {
    color: '#10161F',
    lineHeight: LineHeight.bodySmall,
    textAlign: 'center',
  },
  emptyMagazineDescription: {
    color: '#8A9194',
    lineHeight: LineHeight.captionRelaxed,
    marginTop: Spacing.xxs,
    textAlign: 'center',
  },
  magazineCopy: {
    alignItems: 'flex-start',
    flex: 1,
    justifyContent: 'space-between',
    minWidth: 0,
  },
  magazineTitle: {
    aspectRatio: AspectRatio.magazineTitle,
    maxWidth: Size.magazineTitleMaxWidth,
    width: '100%',
  },
  magazineNumber: {
    height: Size.magazineNumberHeight,
    width: Size.magazineNumberWidth,
  },
  magazinePhotos: {
    gap: Spacing[10],
    width: '37%',
  },
  magazinePhoto: {
    flex: 1,
    minHeight: 0,
    width: '100%',
  },
  magazinePhotoPlaceholder: {
    backgroundColor: 'rgba(255, 255, 255, 0.12)',
    flex: 1,
    minHeight: 0,
    width: '100%',
  },
  magazinePreview: {
    borderRadius: Radius.smPlus,
    flex: 1,
    width: '37%',
  },
});
