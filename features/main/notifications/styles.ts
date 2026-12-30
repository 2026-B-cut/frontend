// 알림 설정 화면에서 사용하는 스타일 모음입니다.
import { StyleSheet } from 'react-native';

import {
  Brand,
  Radius,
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
    height: 44,
    justifyContent: 'space-between',
  },
  backButton: {
    alignItems: 'flex-start',
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  headerTitle: {
    color: '#10161F',
    ...Typography.header,
  },
  headerSpacer: {
    width: 44,
  },
  masterCard: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    marginTop: Spacing[36],
    minHeight: 92,
    paddingHorizontal: Spacing.none,
  },
  masterIconWrap: {
    alignItems: 'center',
    height: 25,
    justifyContent: 'center',
    marginRight: Spacing.md,
    width: 25,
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
    minHeight: 72,
    paddingVertical: Spacing[14],
  },
  settingIconWrap: {
    alignItems: 'center',
    height: 25,
    justifyContent: 'center',
    marginRight: Spacing.md,
    width: 25,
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
    height: 28,
    justifyContent: 'center',
    width: 48,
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
    height: 22,
    position: 'absolute',
    top: 3,
    width: 22,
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
    minHeight: 76,
    paddingHorizontal: Spacing.none,
  },
  systemSettingStatus: {
    color: Brand[400],
    ...Typography.helper,
    marginTop: Spacing.xxs,
  },
});
