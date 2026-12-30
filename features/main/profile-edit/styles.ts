// 프로필 편집 화면에서 사용하는 스타일 모음입니다.
import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  LineHeight,
  Radius,
  Size,
  Spacing,
  Typography,
} from '@/constants/design';

export const styles = StyleSheet.create({
  keyboardView: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  container: {
    backgroundColor: '#ffffff',
    flex: 1,
  },
  header: {
    alignItems: 'center',
    alignSelf: 'center',
    flexDirection: 'row',
    height: Size.headerCompact,
    justifyContent: 'space-between',
    width: '100%',
  },
  iconButton: {
    alignItems: 'center',
    height: Size.touchTarget,
    justifyContent: 'center',
    width: Size.touchTarget,
  },
  headerTitle: {
    color: '#10161F',
    ...Typography.header,
  },
  content: {
    alignSelf: 'center',
    flex: 1,
    width: '100%',
  },
  avatarArea: {
    alignItems: 'center',
    paddingTop: Spacing.profileAvatarTop,
  },
  avatarButton: {
    height: Size.profileAvatar,
    position: 'relative',
    width: Size.profileAvatar,
  },
  editBadge: {
    alignItems: 'center',
    backgroundColor: '#CECECE',
    borderRadius: Radius.full,
    bottom: 5,
    height: Size.smallBadge,
    justifyContent: 'center',
    position: 'absolute',
    right: 0,
    width: Size.smallBadge,
  },
  formArea: {
    marginTop: Spacing.profileFormTop,
  },
  label: {
    color: '#10161F',
  },
  inputRow: {
    alignItems: 'center',
    borderBottomColor: '#E0E0E0',
    borderBottomWidth: 1,
    flexDirection: 'row',
    minHeight: Size.inputHeight,
  },
  input: {
    color: '#10161F',
    flex: 1,
    minHeight: Size.inputRegular,
    padding: Spacing.none,
  },
  clearButton: {
    alignItems: 'center',
    height: Size.touchTarget,
    justifyContent: 'center',
    width: Size.touchTarget,
  },
  messageText: {
    color: '#D35B4F',
    marginTop: Spacing[10],
  },
  saveButton: {
    alignItems: 'center',
    alignSelf: 'center',
    backgroundColor: Brand[400],
    borderRadius: Radius.pill,
    justifyContent: 'center',
    minHeight: Size.overlayButtonHeight,
    width: '100%',
  },
  saveButtonDisabled: {
    opacity: 0.55,
  },
  saveButtonText: {
    color: '#ffffff',
    fontWeight: FontWeight.semiBold,
  },
  modalRoot: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  modalOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: '#000000',
  },
  modalBackdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  profileSheet: {
    backgroundColor: '#ffffff',
    borderTopLeftRadius: Radius.xxl,
    borderTopRightRadius: Radius.xxl,
    paddingHorizontal: Spacing.screenHorizontal,
    paddingTop: Spacing.xxl,
  },
  sheetTitle: {
    color: '#10161F',
    lineHeight: LineHeight.sheetTitle,
  },
  sheetPreviewWrap: {
    alignItems: 'center',
    marginTop: Spacing[42],
  },
  profileOptionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.listGap,
    justifyContent: 'center',
    marginTop: Spacing.lg,
  },
  futureImageOption: {
    alignItems: 'center',
    backgroundColor: '#EFEFEF',
    borderRadius: Radius.pill,
    height: Size.profileOption,
    justifyContent: 'center',
    width: Size.profileOption,
  },
  profileOptionButton: {
    borderColor: 'transparent',
    borderRadius: Radius.pill,
    borderWidth: 3,
    height: Size.profileOption,
    overflow: 'hidden',
    width: Size.profileOption,
  },
  profileOptionSelected: {
    borderColor: Brand[400],
  },
  profileOptionImage: {
    height: '100%',
    width: '100%',
  },
  sheetMessageText: {
    color: '#D35B4F',
    marginTop: Spacing.sm,
    textAlign: 'center',
  },
  sheetActionRow: {
    flexDirection: 'row',
    gap: Spacing.md,
    marginTop: Spacing.actionGap,
  },
  sheetDeleteButton: {
    alignItems: 'center',
    backgroundColor: Brand[200],
    borderRadius: Radius.lgPlus,
    flex: 1,
    height: Size.sheetButtonHeight,
    justifyContent: 'center',
  },
  sheetDeleteText: {
    color: Brand[500],
  },
  sheetSaveButton: {
    alignItems: 'center',
    backgroundColor: Brand[500],
    borderRadius: Radius.lgPlus,
    flex: 1,
    height: Size.sheetButtonHeight,
    justifyContent: 'center',
  },
  sheetSaveButtonDisabled: {
    opacity: 0.55,
  },
  sheetSaveText: {
    color: '#ffffff',
  },
});
