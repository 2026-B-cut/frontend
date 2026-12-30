import { Image } from 'expo-image';
import { router, usePathname, type Href } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  Brand,
  IconSize,
  Icons,
  Radius,
  Size,
  Spacing,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { useTutorialTarget, type TutorialTargetId } from '@/components/tutorial-provider';

const hiddenPathnames = ['/', '/login', '/terms', '/terms-detail', '/welcome', '/onboarding/step1', '/auth/callback', '/main/waiting', '/main/notifications', '/main/privacy-security', '/trip/participation', '/trip/capture', '/trip/review', '/trip/vote', '/trip/vote-waiting', '/trip/result', '/trip/edit', '/search-detail'];

const navItems: {
  accessibilityLabel: string;
  href: Href;
  icon: number;
  filledIcon?: number;
  match: string[];
  tutorialId?: TutorialTargetId;
  type: 'standard' | 'search';
}[] = [
  {
    accessibilityLabel: '홈',
    href: '/main',
    icon: Icons.navigation.home,
    filledIcon: Icons.navigation.homeFilled,
    match: ['/main'],
    tutorialId: 'home-nav',
    type: 'standard',
  },
  {
    accessibilityLabel: '지도',
    href: '/map',
    icon: Icons.navigation.map,
    filledIcon: Icons.navigation.mapFilled,
    match: ['/mission/detail', '/mission/locked', '/map', '/map/district'],
    tutorialId: 'mission-nav',
    type: 'standard',
  },
  {
    accessibilityLabel: '검색',
    href: '/search',
    icon: Icons.navigation.search,
    match: ['/search'],
    type: 'search',
  },
  {
    accessibilityLabel: '일정',
    href: '/trip/hub',
    icon: Icons.navigation.calendar,
    filledIcon: Icons.navigation.calendarFilled,
    match: ['/trip', '/trip/hub', '/trip/invite', '/trip/active', '/trip/after', '/trip/result'],
    type: 'standard',
  },
  {
    accessibilityLabel: '프로필',
    href: '/main/profile',
    icon: Icons.navigation.profile,
    filledIcon: Icons.navigation.profileFilled,
    match: ['/main/profile', '/main/profile-edit'],
    tutorialId: 'profile-nav',
    type: 'standard',
  },
];

function isActivePath(pathname: string, matchers: string[]) {
  return matchers.includes(pathname);
}

export function BottomNavigationBar() {
  const pathname = usePathname();
  const insets = useSafeAreaInsets();
  const bottomInset = Math.max(insets.bottom, 0);
  const homeTarget = useTutorialTarget('home-nav', { height: Size.navTutorialTarget, offsetY: 26, width: Size.navTutorialTarget });
  const missionTarget = useTutorialTarget('mission-nav', { height: Size.navTutorialTarget, offsetY: 26, width: Size.navTutorialTarget });
  const profileTarget = useTutorialTarget('profile-nav', { height: Size.navTutorialTarget, offsetY: 26, width: Size.navTutorialTarget });

  if (hiddenPathnames.includes(pathname)) {
    return null;
  }

  return (
    <View style={[styles.wrapper, { paddingBottom: bottomInset }]}>
      <View style={styles.bar}>
        {navItems.map((item) => {
          const isActive = isActivePath(pathname, item.match);
          const isSearch = item.type === 'search';
          const tutorialTarget = item.tutorialId === 'home-nav'
            ? homeTarget
            : item.tutorialId === 'mission-nav'
              ? missionTarget
              : item.tutorialId === 'profile-nav'
                ? profileTarget
                : null;

          const handlePress = () => {
            router.push(item.href);
          };

          return (
            <Pressable
              accessibilityLabel={item.accessibilityLabel}
              accessibilityRole="button"
              accessibilityState={{ selected: isActive }}
              hitSlop={16}
              key={item.accessibilityLabel}
              onPress={handlePress}
              onLayout={tutorialTarget?.onLayout}
              ref={tutorialTarget?.ref}
              style={[styles.item, isSearch && styles.searchItem]}>
              <View style={[isSearch ? styles.searchButton : styles.iconSlot]}>
                {isSearch ? (
                  <Image contentFit="contain" source={item.icon} style={styles.searchIcon} />
                ) : (
                  <Image
                    contentFit="contain"
                    source={isActive ? item.filledIcon : item.icon}
                    style={styles.navIcon}
                  />
                )}
              </View>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

export const BOTTOM_NAVIGATION_RESERVED_HEIGHT = Size.navigationHeight;

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: 'transparent',
  },
  bar: {
    alignItems: 'center',
    flexDirection: 'row',
    height: BOTTOM_NAVIGATION_RESERVED_HEIGHT,
    justifyContent: 'space-between',
    paddingHorizontal: Spacing[28],
  },
  item: {
    alignItems: 'center',
    height: Size.navigationItemHeight,
    justifyContent: 'center',
    width: Size.navigationItemWidth,
  },
  searchItem: {
    transform: [{ translateY: -12 }],
    width: Size.navigationSearchWidth,
  },
  iconSlot: {
    alignItems: 'center',
    height: Size.iconSlot,
    justifyContent: 'center',
    width: Size.iconSlot,
  },
  searchButton: {
    alignItems: 'center',
    backgroundColor: Brand[400],
    borderRadius: Radius.pill,
    height: Size.search,
    justifyContent: 'center',
    width: Size.search,
  },
  searchIcon: {
    height: IconSize.navigation,
    width: IconSize.navigation,
  },
  navIcon: {
    height: IconSize.navigation,
    width: IconSize.navigation,
  },
});
