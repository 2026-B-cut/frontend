// 프로필 화면에서 사용하는 스타일 모음입니다.
import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  LetterSpacing,
  LineHeight,
  Radius,
  Spacing,
  Typography,
} from '@/constants/design';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Brand[50],
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  accountPageContainer: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  accountPageHeader: {
    backgroundColor: '#FFFFFF',
  },
  profileSection: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    minHeight: 326,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    height: 44,
    justifyContent: 'space-between',
    width: '100%',
  },
  iconButton: {
    alignItems: 'center',
    height: 44,
    justifyContent: 'center',
    width: 44,
  },
  headerTitle: {
    color: '#10161F',
    ...Typography.header,
  },
  profileInfo: {
    alignItems: 'center',
    marginTop: Spacing[35],
  },
  avatarButton: {
    height: 110,
    position: 'relative',
    width: 110,
  },
  editBadge: {
    alignItems: 'center',
    backgroundColor: '#CECECE',
    borderRadius: Radius.full,
    bottom: 5,
    height: 30,
    justifyContent: 'center',
    position: 'absolute',
    right: 0,
    width: 30,
  },
  username: {
    color: '#10161F',
    marginTop: Spacing[15],
  },
  accountSummarySection: {
    paddingBottom: Spacing[28],
    paddingTop: Spacing.sectionTop,
  },
  accountLoadingState: {
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 260,
  },
  accountLoadingText: {
    color: '#8A9194',
    marginTop: Spacing.sm,
  },
  accountSection: {
    marginBottom: Spacing[26],
    width: '100%',
  },
  accountCard: {
    backgroundColor: '#FFFFFF',
    width: '100%',
  },
  accountSectionTitle: {
    color: '#53666D',
    marginBottom: Spacing.sectionTitleGap,
  },
  accountDetailRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 72,
    paddingVertical: Spacing[14],
  },
  accountRowLabel: {
    color: '#10161F',
    flexShrink: 1,
  },
  accountRowValue: {
    color: '#10161F',
    flexShrink: 1,
    marginLeft: Spacing[10],
    maxWidth: '58%',
    textAlign: 'right',
  },
  menuSection: {
    alignItems: 'center',
    paddingTop: Spacing[27],
  },
  menuCard: {
    backgroundColor: '#ffffff',
    borderRadius: Radius.card,
    paddingHorizontal: Spacing[34],
    paddingVertical: Spacing.lg,
    width: '100%',
  },
  menuRow: {
    alignItems: 'center',
    flexDirection: 'row',
    height: 75,
    justifyContent: 'space-between',
  },
  menuLeft: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.md,
  },
  menuText: {
    color: '#10161F',
  },
  menuDivider: {
    backgroundColor: '#E7ECEE',
    height: 1,
    marginVertical: Spacing.xs,
  },
  deleteAccountText: {
    color: '#C74444',
  },
  modalBackdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(16, 22, 31, 0.38)',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.xl,
  },
  languageModal: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.panel,
    padding: Spacing.xl,
    width: '100%',
  },
  deleteAccountModal: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.modal,
    maxWidth: 390,
    padding: Spacing.xl,
    width: '100%',
  },
  deleteAccountModalHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  deleteAccountIcon: {
    alignItems: 'center',
    backgroundColor: '#FFF1F0',
    borderRadius: Radius.full,
    height: 46,
    justifyContent: 'center',
    width: 46,
  },
  deleteAccountModalTitle: {
    color: '#10161F',
    letterSpacing: LetterSpacing.snug,
    marginTop: Spacing[17],
  },
  deleteAccountModalDescription: {
    color: '#59666B',
    marginTop: Spacing.xs,
  },
  deletedDataCard: {
    backgroundColor: '#F6FAFB',
    borderRadius: Radius.cardSmall,
    marginTop: Spacing[17],
    paddingHorizontal: Spacing[15],
    paddingVertical: Spacing[13],
  },
  deletedDataTitle: {
    color: '#53666D',
    fontWeight: FontWeight.bold,
    marginBottom: Spacing[7],
  },
  deletedDataItem: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: 25,
  },
  deletedDataBullet: {
    backgroundColor: Brand[400],
    borderRadius: Radius.full,
    height: 4,
    marginRight: Spacing[9],
    width: 4,
  },
  deletedDataText: {
    color: '#252B30',
    flex: 1,
    lineHeight: LineHeight.description,
  },
  deleteAccountNotice: {
    color: '#8A9194',
    lineHeight: LineHeight.caption,
    marginTop: Spacing.sm,
  },
  agreementRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: Spacing[17],
    minHeight: 28,
  },
  agreementText: {
    color: '#3E494D',
    flex: 1,
    lineHeight: LineHeight.captionRelaxed,
    marginLeft: Spacing.xs,
  },
  deleteAccountButtonRow: {
    flexDirection: 'row',
    gap: Spacing.buttonGap,
    marginTop: Spacing[22],
  },
  cancelDeleteButton: {
    alignItems: 'center',
    backgroundColor: '#F1F5F6',
    borderRadius: Radius.deleteButton,
    flex: 1,
    height: 50,
    justifyContent: 'center',
  },
  cancelDeleteButtonText: {
    color: '#53666D',
  },
  confirmDeleteButton: {
    alignItems: 'center',
    backgroundColor: '#C74444',
    borderRadius: Radius.deleteButton,
    flex: 1,
    height: 50,
    justifyContent: 'center',
  },
  disabledDeleteButton: {
    backgroundColor: '#E3B9B7',
  },
  confirmDeleteButtonText: {
    color: '#FFFFFF',
  },
  modalHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalTitle: {
    color: '#10161F',
    fontWeight: FontWeight.bold,
  },
  modalCloseButton: {
    alignItems: 'center',
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  modalDescription: {
    color: '#6E767B',
    lineHeight: LineHeight.bodySmall,
    marginBottom: Spacing.md,
    marginTop: Spacing.xs,
  },
  languageOption: {
    alignItems: 'center',
    borderColor: '#E2E7E9',
    borderRadius: Radius.mdPlus,
    borderWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing[10],
    minHeight: 54,
    paddingHorizontal: Spacing.md,
  },
  selectedLanguageOption: {
    backgroundColor: Brand[50],
    borderColor: Brand[500],
  },
  languageOptionText: {
    color: '#252B30',
  },
  selectedLanguageOptionText: {
    color: Brand[600],
    fontWeight: FontWeight.bold,
  },
});
