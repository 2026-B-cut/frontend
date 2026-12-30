// 완료된 여행 사진으로 매거진 카드를 보여주는 화면입니다.
import { Image } from 'expo-image';
import { View } from 'react-native';

import {
  Images,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { ClipPath, Defs, Ellipse, Image as SvgImage, Svg } from 'react-native-svg';

import { styles } from '../styles';

type MagazineCardProps = {
  isLoading: boolean;
  magazinePreviewUrl: string | null;
  onPress: () => void;
  photoUrls: string[];
  scheduleId: string | null;
};

export function MagazineCard({ isLoading, magazinePreviewUrl, onPress, photoUrls, scheduleId }: MagazineCardProps) {
  const usesSingleMagazineCover = photoUrls.length >= 1 && photoUrls.length <= 2;
  const magazinePhotoSlots = [0, 1, 2].map((index) => photoUrls[index] ?? null);

  return (
    <Pressable
      disabled={isLoading || !scheduleId}
      onPress={onPress}
      style={[styles.magazineCard, usesSingleMagazineCover && styles.singleMagazineFrame]}>
      {usesSingleMagazineCover ? (
        <View style={styles.singleMagazineInner}>
          <Image source={Images.magazine.theStarryNight} style={styles.singleMagazineTitle} contentFit="contain" />
          <Svg height="100%" style={styles.singleMagazinePhoto} viewBox="0 0 100 100" width="100%">
            <Defs>
              <ClipPath id="singleMagazinePhotoClip">
                <Ellipse cx="50" cy="51" rx="34" ry="52" transform="rotate(28 50 51)" />
              </ClipPath>
            </Defs>
            <SvgImage
              clipPath="url(#singleMagazinePhotoClip)"
              height="100"
              href={{ uri: photoUrls[0] }}
              preserveAspectRatio="xMidYMid slice"
              width="100"
              x="0"
              y="0"
            />
          </Svg>
          <Image source={Images.magazine.blackEllipse} style={styles.singleMagazineDotTop} />
          <Image source={Images.magazine.blackEllipse} style={styles.singleMagazineDotBottom} />
          <Image cachePolicy="memory-disk" source={{ uri: photoUrls[0] }} style={styles.singleMagazinePhotoBubble} contentFit="cover" />
          <Image source={Images.magazine.issue02} style={styles.singleMagazineNumber} contentFit="contain" />
        </View>
      ) : (
        <>
          <View style={styles.magazineCopy}>
            <Image source={Images.magazine.justTheTwoOfUs} style={styles.magazineTitle} contentFit="contain" />
            <Image source={Images.magazine.issue05} style={styles.magazineNumber} contentFit="contain" />
          </View>
          {photoUrls.length > 0 ? (
            <View style={styles.magazinePhotos}>
              {magazinePhotoSlots.map((photoUrl, index) => photoUrl ? (
                <Image cachePolicy="memory-disk" key={`${photoUrl}-${index}`} source={{ uri: photoUrl }} style={styles.magazinePhoto} contentFit="cover" />
              ) : (
                <View key={`magazine-photo-placeholder-${index}`} style={styles.magazinePhotoPlaceholder} />
              ))}
            </View>
          ) : magazinePreviewUrl ? (
            <Image cachePolicy="memory-disk" source={{ uri: magazinePreviewUrl }} style={styles.magazinePreview} contentFit="cover" />
          ) : null}
        </>
      )}
    </Pressable>
  );
}
