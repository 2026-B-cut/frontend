import { Image, type ImageSource } from 'expo-image';
import { StyleSheet, View } from 'react-native';
import {
  Images,
  Size,
  TextSymbol,
  avatarEmojiSize,
} from '@/constants/design';
import { AppText } from '@/components/ui/app-text';

import { getProfileImageUrl } from '@/lib/auth-api';

export type ProfileIconKey = 'people1' | 'people2' | 'people3' | 'people4' | 'people5' | 'people6';

export type ProfileIconOption = {
  key: ProfileIconKey;
  source: ImageSource;
};

export const profileIconOptions: ProfileIconOption[] = [
  { key: 'people1', source: Images.profile.people1 },
  { key: 'people2', source: Images.profile.people2 },
  { key: 'people3', source: Images.profile.people3 },
  { key: 'people4', source: Images.profile.people4 },
  { key: 'people5', source: Images.profile.people5 },
  { key: 'people6', source: Images.profile.people6 },
];

let profileIconPrefetchPromise: Promise<void> | null = null;

export function prefetchProfileIcons() {
  if (!profileIconPrefetchPromise) {
    profileIconPrefetchPromise = Promise.all(
      profileIconOptions.map((option) => Image.loadAsync(option.source).catch(() => null)),
    ).then(() => undefined);
  }

  return profileIconPrefetchPromise;
}

const profileIconSourceByKey = new Map(profileIconOptions.map((option) => [option.key, option.source]));

type ProfileAvatarProps = {
  profileEmoji?: string | null;
  profileImageUrl?: string | null;
  size?: number;
};

export function isProfileIconKey(value: string | null | undefined): value is ProfileIconKey {
  return Boolean(value && profileIconSourceByKey.has(value as ProfileIconKey));
}

export function ProfileAvatar({ profileEmoji, profileImageUrl, size = Size.profileAvatar }: ProfileAvatarProps) {
  const iconSource = isProfileIconKey(profileEmoji) ? profileIconSourceByKey.get(profileEmoji) : null;
  const imageUrl = getProfileImageUrl(profileImageUrl);
  const borderRadius = size / 2;

  return (
    <View style={[styles.avatar, { borderRadius, height: size, width: size }]}>
      {imageUrl ? <Image source={{ uri: imageUrl }} style={styles.fill} contentFit="cover" /> : null}
      {!imageUrl && iconSource ? <Image source={iconSource} style={styles.fill} contentFit="cover" /> : null}
      {!imageUrl && !iconSource && profileEmoji ? <AppText variant="inherit" style={[styles.emoji, { fontSize: avatarEmojiSize(size) }]}>{profileEmoji}</AppText> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  avatar: {
    alignItems: 'center',
    backgroundColor: '#EFEFEF',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  emoji: {
    ...TextSymbol.avatar,
  },
  fill: {
    height: '100%',
    width: '100%',
  },
});
