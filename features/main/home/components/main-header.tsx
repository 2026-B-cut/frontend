// main 홈의 로고와 프로필 진입 영역을 담당합니다.
import { Image } from 'expo-image';
import { View } from 'react-native';
import type { LayoutChangeEvent } from 'react-native';

import {
  Images,
  Size,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { useTutorialTarget } from '@/components/tutorial-provider';

import { ProfileAvatar } from '@/components/profile-avatar';

import { styles } from '../styles';

type MainHeaderProps = {
  onOpenProfile: () => void;
  onLayout?: (event: LayoutChangeEvent) => void;
  profileEmoji: string | null;
  profileImageUrl: string | null;
  topInset: number;
};

export function MainHeader({ onLayout, onOpenProfile, profileEmoji, profileImageUrl, topInset }: MainHeaderProps) {
  const profileTarget = useTutorialTarget('profile-header', { offsetY: 27 });

  return (
    <View onLayout={onLayout} style={[styles.header, { paddingTop: topInset }]}>
      <View style={styles.logoButton}>
        <Image source={Images.brand.logoText} style={styles.logoText} contentFit="contain" />
      </View>
      <Pressable
        accessibilityLabel="프로필"
        onLayout={profileTarget.onLayout}
        onPress={onOpenProfile}
        ref={profileTarget.ref}
        style={styles.profileButton}>
        <ProfileAvatar profileImageUrl={profileImageUrl} profileEmoji={profileEmoji} size={Size.avatarSmall} />
      </Pressable>
    </View>
  );
}
