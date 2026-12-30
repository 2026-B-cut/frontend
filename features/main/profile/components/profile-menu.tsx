// 개인정보·알림·계정 작업 메뉴를 담당합니다.
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { View } from 'react-native';

import {
  IconSize,
  Spacing,
} from '@/constants/design';
import { AppText } from '@/components/ui/app-text';
import { ScalePressable } from '@/components/scale-pressable';

import { styles } from '../styles';

type MenuItem = {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
};

type ProfileMenuProps = {
  contentMaxWidth: number;
  horizontalPadding: number;
  isAccountActionInProgress: boolean;
  onDeleteAccount: () => void;
  onLogout: () => void;
  onOpenAccountManagement: () => void;
  onOpenAnnouncements: () => void;
  onOpenNotifications: () => void;
  onOpenPrivacySecurity: () => void;
  onPasswordReset: () => void;
};

const menuItems: MenuItem[] = [
  { icon: 'account-cog-outline', label: '계정 관리' },
  { icon: 'lock-outline', label: '개인정보 / 보안' },
  { icon: 'bell-outline', label: '알림' },
  { icon: 'bullhorn-outline', label: '공지사항' },
];

export function ProfileMenu({
  contentMaxWidth,
  horizontalPadding,
  isAccountActionInProgress,
  onDeleteAccount,
  onLogout,
  onOpenAccountManagement,
  onOpenAnnouncements,
  onOpenNotifications,
  onOpenPrivacySecurity,
  onPasswordReset,
}: ProfileMenuProps) {
  return (
    <View style={[styles.menuSection, { paddingBottom: Spacing[30], paddingHorizontal: horizontalPadding }]}>
      <View style={[styles.menuCard, { maxWidth: contentMaxWidth }]}>
        {menuItems.map((item) => (
          <ScalePressable
            accessibilityRole="button"
            disabled={isAccountActionInProgress}
            key={item.label}
            onPress={
              item.label === '계정 관리'
                ? onOpenAccountManagement
                : item.label === '알림'
                ? onOpenNotifications
                : item.label === '공지사항'
                ? onOpenAnnouncements
                : onOpenPrivacySecurity
            }
            pressedScale={0.98}
            style={styles.menuRow}>
            <View style={styles.menuLeft}>
              <MaterialCommunityIcons color="#10161F" name={item.icon} size={IconSize.menu} />
              <AppText variant="listLabel" style={styles.menuText}>{item.label}</AppText>
            </View>
            <MaterialCommunityIcons color="#10161F" name="chevron-right" size={IconSize.chevron} />
          </ScalePressable>
        ))}
        <View style={styles.menuDivider} />
        <ScalePressable accessibilityRole="button" disabled={isAccountActionInProgress} onPress={onPasswordReset} pressedScale={0.98} style={styles.menuRow}>
          <View style={styles.menuLeft}>
            <MaterialCommunityIcons color="#10161F" name="lock-reset" size={IconSize.menu} />
            <AppText variant="listLabel" style={styles.menuText}>비밀번호 변경</AppText>
          </View>
          <MaterialCommunityIcons color="#10161F" name="chevron-right" size={IconSize.chevron} />
        </ScalePressable>
        <ScalePressable accessibilityRole="button" disabled={isAccountActionInProgress} onPress={onLogout} pressedScale={0.98} style={styles.menuRow}>
          <View style={styles.menuLeft}>
            <MaterialCommunityIcons color="#10161F" name="logout-variant" size={IconSize.menu} />
            <AppText variant="listLabel" style={styles.menuText}>로그아웃</AppText>
          </View>
          <MaterialCommunityIcons color="#10161F" name="chevron-right" size={IconSize.chevron} />
        </ScalePressable>
        <ScalePressable accessibilityRole="button" disabled={isAccountActionInProgress} onPress={onDeleteAccount} pressedScale={0.98} style={styles.menuRow}>
          <View style={styles.menuLeft}>
            <MaterialCommunityIcons color="#C74444" name="account-remove-outline" size={IconSize.menu} />
            <AppText variant="listLabel" style={styles.deleteAccountText}>계정 탈퇴</AppText>
          </View>
          <MaterialCommunityIcons color="#C74444" name="chevron-right" size={IconSize.chevron} />
        </ScalePressable>
      </View>
    </View>
  );
}
