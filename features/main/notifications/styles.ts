// 알림 설정 화면에서 사용하는 스타일 모음입니다.
import { StyleSheet } from 'react-native';

import {
  Brand,
  Radius,
  Size,
  Spacing,
  Typography,
} from '@/constants/design';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  inner: {
    width: '100%',
  },
  body: {
    paddingHorizontal: Spacing.xs,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    height: Size.headerCompact,
    justifyContent: 'space-between',
  },
  backButton: {
    alignItems: 'flex-start',
    height: Size.touchTarget,
    justifyContent: 'center',
    width: Size.touchTarget,
  },
  headerTitle: {
    color: '#10161F',
    ...Typography.header,
  },
  headerSpacer: {
    width: Size.touchTarget,
  },
  masterCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    marginTop: Spacing[36],
    minHeight: Size.masterCardMinHeight,
    paddingHorizontal: Spacing.none,
  },
  masterIconWrap: {
    alignItems: 'center',
    height: Size.menuIconSlot,
    justifyContent: 'center',
    marginRight: Spacing.md,
    width: Size.menuIconSlot,
  },
  masterTextGroup: {
    flex: 1,
  },
  masterLabel: {
    color: '#10161F',
  },
  masterDescription: {
    color: '#8A9194',
    marginTop: Spacing.descriptionGap,
  },
  sectionTitle: {
    color: '#53666D',
    marginBottom: Spacing.sectionTitleGap,
    marginTop: Spacing.sectionTop,
  },
  settingCard: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.none,
  },
  settingRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: Size.settingRowHeight,
    paddingVertical: Spacing[14],
  },
  settingIconWrap: {
    alignItems: 'center',
    height: Size.menuIconSlot,
    justifyContent: 'center',
    marginRight: Spacing.md,
    width: Size.menuIconSlot,
  },
  settingTextGroup: {
    flex: 1,
    minWidth: 0,
  },
  settingLabelRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.iconGap,
  },
  settingLabel: {
    color: '#10161F',
    flexShrink: 1,
  },
  requiredLabel: {
    color: Brand[600],
  },
  settingDescription: {
    color: '#8A9194',
    marginTop: Spacing.xxs,
  },
  toggleGroup: {
    alignItems: 'flex-end',
    marginLeft: Spacing[10],
  },
  disabledToggle: {
    opacity: 0.5,
  },
  toggle: {
    borderRadius: Radius.full,
    height: Size.toggleHeight,
    justifyContent: 'center',
    width: Size.toggleWidth,
  },
  toggleOn: {
    backgroundColor: Brand[400],
  },
  toggleOff: {
    backgroundColor: '#D9E4E7',
  },
  toggleThumb: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.full,
    height: Size.toggleThumb,
    position: 'absolute',
    top: 3,
    width: Size.toggleThumb,
  },
  toggleThumbOn: {
    right: 3,
  },
  toggleThumbOff: {
    left: 3,
  },
  toggleState: {
    marginTop: Spacing[3],
  },
  toggleStateOn: {
    color: Brand[600],
  },
  toggleStateOff: {
    color: '#8A9194',
  },
  systemSettingCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    minHeight: Size.cardMinHeight,
    paddingHorizontal: Spacing.none,
  },
  systemSettingStatus: {
    color: Brand[400],
    ...Typography.helper,
    marginTop: Spacing.xxs,
  },
});
