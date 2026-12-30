import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  IconSize,
  Radius,
  Size,
  Spacing,
  TextSymbol,
  Typography,
} from '@/constants/design';

// 여행 일정 수정 화면의 입력·동행자·미션 관리 스타일입니다.
export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    flex: 1,
  },
  center: {
    alignItems: 'center',
    backgroundColor: '#fff',
    flex: 1,
    justifyContent: 'center',
  },
  sectionTitle: {
    color: '#10161F',
    marginTop: Spacing[28],
  },
  inputBox: {
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: Radius.input,
    flexDirection: 'row',
    height: Size.inputBoxHeight,
    marginTop: Spacing[18],
    paddingHorizontal: Spacing[22],
  },
  input: {
    color: '#8A9194',
    flex: 1,
  },
  clearText: {
    alignItems: 'center',
    backgroundColor: '#8A9194',
    borderRadius: Radius.xl,
    color: '#ffffff',
    ...TextSymbol.clearSmall,
    height: Size.smallControl,
    textAlign: 'center',
    width: Size.smallControl,
  },
  inputMessage: {
    color: '#D06958',
    marginLeft: Spacing.sm,
    marginTop: Spacing[6],
  },
  periodTitle: {
    marginTop: Spacing.formSectionTop,
  },
  periodDisabled: {
    opacity: 0.55,
  },
  periodRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing[10],
    marginTop: Spacing[18],
  },
  dateBox: {
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: Radius.md,
    flex: 1,
    flexDirection: 'row',
    height: Size.dateCell,
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.lg,
  },
  changedDateBox: {
    backgroundColor: Brand[100],
  },
  dateText: {
    color: '#8A9194',
  },
  changedDateText: {
    color: '#10161F',
  },
  chevronIcon: {
    height: Size.chevronHeight,
    width: Size.chevronWidth,
  },
  wave: {
    color: '#10161F',
  },
  durationText: {
    color: '#8A9194',
    marginLeft: Spacing.sm,
    marginTop: Spacing[10],
  },
  companionTitle: {
    marginTop: Spacing.formSectionTop,
  },
  peopleRow: {
    gap: Spacing.xs,
    paddingBottom: Spacing[2],
    paddingTop: Spacing.lg,
  },
  personItem: {
    alignItems: 'center',
    width: Size.personWidth,
  },
  addPerson: {
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: Radius.avatar,
    height: Size.avatarSmall,
    justifyContent: 'center',
    width: Size.avatarSmall,
  },
  plus: {
    color: '#8A9194',
    ...TextSymbol.plus,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: Brand[100],
    borderRadius: Radius.avatar,
    height: Size.avatarSmall,
    justifyContent: 'center',
    position: 'relative',
    width: Size.avatarSmall,
    zIndex: 2,
  },
  crown: {
    elevation: 5,
    height: IconSize.crown,
    position: 'absolute',
    right: -5,
    top: -2,
    width: IconSize.crown,
    zIndex: 5,
  },
  removePerson: {
    alignItems: 'center',
    backgroundColor: '#10161F',
    borderRadius: Radius.removePerson,
    elevation: 6,
    height: Size.removePerson,
    justifyContent: 'center',
    position: 'absolute',
    right: -5,
    top: -2,
    width: Size.removePerson,
    zIndex: 6,
  },
  removePersonText: {
    color: '#ffffff',
    ...TextSymbol.remove,
  },
  personName: {
    color: '#8A9194',
    marginTop: Spacing.xs,
    maxWidth: Size.personNameMaxWidth,
    textAlign: 'center',
  },
  missionHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: Spacing[18],
  },
  missionHeaderText: {
    color: '#10161F',
    ...Typography.dialogTitle,
  },
  missionChevron: {
    color: '#10161F',
    ...TextSymbol.missionChevron,
    marginTop: Spacing.xxs,
  },
  missionSubtitle: {
    color: '#8A9194',
    marginTop: Spacing.xs,
  },
  missionList: {
    backgroundColor: '#F8FAFB',
    borderRadius: Radius.lgPlus,
    gap: Spacing[10],
    marginTop: Spacing[18],
    padding: Spacing.sm,
  },
  emptyMission: {
    color: '#8A9194',
    padding: Spacing[14],
  },
  missionItem: {
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: Radius.cardSmall,
    flexDirection: 'row',
    gap: Spacing.xs,
    padding: Spacing.sm,
  },
  missionCopy: {
    flex: 1,
  },
  missionTitle: {
    color: '#26343B',
    fontWeight: FontWeight.semiBold,
  },
  missionDate: {
    color: '#8A9194',
    marginTop: Spacing.xxs,
  },
  missionAction: {
    alignItems: 'center',
    borderRadius: Radius.lg,
    height: Size.missionAction,
    justifyContent: 'center',
    width: Size.missionAction,
  },
  disabledAction: {
    opacity: 0.35,
  },
  deleteText: {
    color: '#D06958',
    ...TextSymbol.delete,
  },
  message: {
    color: '#D06958',
    marginTop: Spacing[18],
  },
  bottomBar: {
    backgroundColor: '#fff',
    bottom: 0,
    left: 0,
    position: 'absolute',
    right: 0,
  },
  saveButton: {
    alignItems: 'center',
    backgroundColor: Brand[100],
    borderRadius: Radius.buttonLarge,
    height: Size.primaryButtonHeight,
    justifyContent: 'center',
  },
  activeSaveButton: {
    backgroundColor: Brand[400],
  },
  saveText: {
    color: Brand[500],
    fontWeight: FontWeight.semiBold,
  },
  activeSaveText: {
    color: '#FFFFFF',
  },
});
