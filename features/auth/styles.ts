// 인증 화면 전체에서 사용하는 스타일 모음입니다.
import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  IconSize,
  LineHeight,
  Radius,
  Size,
  Spacing,
} from '@/constants/design';

export const MATCH_COLOR = Brand[500];
export const MISMATCH_COLOR = '#B74040';

export const styles = StyleSheet.create({
  homeScreen: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  homeHero: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
    paddingBottom: Spacing[42],
  },
  homeLogoText: {
    height: Size.logoHeight,
    width: Size.logoWidth,
  },
  homeSubtitle: {
    color: '#70777B',
    marginTop: Spacing.lg,
  },
  homeLogoMap: {
    height: Size.logoMapHeight,
    marginTop: Spacing.homeLogoTop,
    width: Size.logoMapWidth,
  },
  homeBottomArea: {
    alignItems: 'center',
    gap: Spacing[34],
    marginBottom: Spacing.sectionGap,
  },
  homeKakaoButton: {
    alignItems: 'center',
    backgroundColor: '#FFE812',
    borderRadius: Radius.pill,
    flexDirection: 'row',
    gap: Spacing.buttonGap,
    justifyContent: 'center',
    minHeight: Size.loginButtonHeight,
    paddingHorizontal: Spacing.xl,
    width: '95%',
  },
  homeKakaoIcon: {
    height: IconSize.kakaoHome,
    width: IconSize.kakaoHome,
  },
  homeKakaoText: {
    color: '#000000',
    fontWeight: FontWeight.semiBold,
  },
  homeLinkRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.itemGap,
    justifyContent: 'center',
  },
  homeDivider: {
    backgroundColor: '#676D70',
    height: Size.homeDividerHeight,
    width: Size.divider,
  },
  homeLinkText: {
    color: '#676D70',
  },
  screen: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  content: {
    flexGrow: 1,
    paddingBottom: Spacing.contentBottom,
  },
  header: {
    height: Size.header,
    justifyContent: 'center',
  },
  formArea: {
    gap: Spacing.formGap,
    marginTop: Spacing.loginFormTop,
  },
  title: {
    color: '#10161F',
    marginBottom: Spacing.xxl,
  },
  input: {
    backgroundColor: '#F5F5F5',
    borderColor: 'transparent',
    borderRadius: Radius.input,
    borderWidth: 1.5,
    color: '#151A20',
    minHeight: Size.inputCompact,
    paddingHorizontal: Spacing.md,
  },
  passwordLabel: {
    color: '#8A9194',
    marginLeft: Spacing[6],
    marginTop: Spacing.xs,
  },
  matchInput: {
    borderColor: MATCH_COLOR,
  },
  mismatchInput: {
    borderColor: MISMATCH_COLOR,
  },
  passwordMessage: {
    marginLeft: Spacing[6],
    marginTop: Spacing[6],
  },
  verifyDescription: {
    color: '#8A9194',
    marginBottom: Spacing[3],
  },
  messageText: {
    color: MISMATCH_COLOR,
    lineHeight: LineHeight.description,
    marginHorizontal: Spacing[6],
  },
  autoLoginRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.xs,
    marginLeft: Spacing[3],
    marginTop: Spacing.xs,
  },
  checkbox: {
    alignItems: 'center',
    borderColor: '#8A9194',
    borderRadius: Radius.checkbox,
    borderWidth: 2,
    height: Size.checkbox,
    justifyContent: 'center',
    width: Size.checkbox,
  },
  checkedBox: {
    backgroundColor: '#8A9194',
    borderColor: '#8A9194',
  },
  autoLoginText: {
    color: '#8A9194',
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: Brand[100],
    borderRadius: Radius.button,
    justifyContent: 'center',
    marginTop: Spacing.xxl,
    minHeight: Size.primaryButtonHeight,
  },
  disabledButton: {
    opacity: 0.65,
  },
  primaryButtonText: {
    color: Brand[500],
  },
  signupPrompt: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing[14],
  },
  promptText: {
    color: '#8A9194',
  },
  signupLink: {
    color: '#10161F',
  },
  easyLoginArea: {
    alignItems: 'center',
    gap: Spacing.md,
    marginTop: Spacing.easyLoginTop,
  },
  easyLoginText: {
    color: '#8A9194',
  },
  kakaoButton: {
    alignItems: 'center',
    backgroundColor: '#FFE812',
    borderRadius: Radius.kakaoButton,
    height: Size.kakaoButton,
    justifyContent: 'center',
    width: Size.kakaoButton,
  },
  kakaoIcon: {
    height: IconSize.kakaoSmall,
    width: IconSize.kakaoSmall,
  },
});
