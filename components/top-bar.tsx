import { router } from 'expo-router';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';

import {
  Size,
  TextSymbol,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { AppText } from '@/components/ui/app-text';

type TopBarProps = {
  onBack?: () => void;
  rightContent?: ReactNode;
  title: string;
  titleNumberOfLines?: number;
};

export function TopBar({ onBack, rightContent, title, titleNumberOfLines = 1 }: TopBarProps) {
  const handleBack = onBack ?? (() => router.back());

  return (
    <View style={styles.container}>
      <Pressable accessibilityLabel="뒤로 가기" onPress={handleBack} style={styles.backButton}>
        <AppText variant="inherit" style={styles.backIcon}>‹</AppText>
      </Pressable>
      <AppText variant="header" numberOfLines={titleNumberOfLines} style={styles.title}>{title}</AppText>
      {rightContent ? <View style={styles.rightSlot}>{rightContent}</View> : <View style={styles.spacer} />}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    alignSelf: 'stretch',
    flexDirection: 'row',
    height: Size.header,
    justifyContent: 'space-between',
    width: '100%',
  },
  backButton: {
    alignItems: 'flex-start',
    justifyContent: 'center',
    width: Size.headerAction,
  },
  backIcon: {
    color: '#202124',
    ...TextSymbol.back,
  },
  title: {
    color: '#10161F',
    flex: 1,
    textAlign: 'center',
  },
  spacer: {
    width: Size.headerAction,
  },
  rightSlot: {
    alignItems: 'flex-end',
    width: Size.headerAction,
  },
});
