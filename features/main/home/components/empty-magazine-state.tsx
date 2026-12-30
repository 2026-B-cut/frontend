// 완료된 여행이 없을 때 표시하는 빈 매거진 화면입니다.
import { Image } from 'expo-image';
import { View } from 'react-native';

import {
  Images,
  Size,
} from '@/constants/design';
import { AppText } from '@/components/ui/app-text';
import { useTutorialTarget } from '@/components/tutorial-provider';

import { styles } from '../styles';

type EmptyMagazineStateProps = {
  centerContentOffset: number;
};

export function EmptyMagazineState({ centerContentOffset }: EmptyMagazineStateProps) {
  const magazineTarget = useTutorialTarget('magazine', { height: Size.magazineTargetHeight, offsetY: 57, width: Size.magazineTargetWidth });

  return (
    <View style={[styles.emptyMagazineState, { transform: [{ translateY: centerContentOffset }] }]}>
      <View ref={magazineTarget.ref} onLayout={magazineTarget.onLayout} style={styles.emptyMagazineImageTarget}>
        <Image source={Images.home.mascot} style={styles.emptyMagazineImage} contentFit="contain" />
      </View>
      <View style={styles.emptyMagazineCopy}>
        <AppText variant="sectionTitle" style={styles.emptyMagazineTitle}>첫 번째 매거진을 기다리고 있어요</AppText>
        <AppText variant="caption" style={styles.emptyMagazineDescription}>여행을 완료하면 이곳에서 매거진을 확인할 수 있어요.</AppText>
      </View>
    </View>
  );
}
