// 미션 화면과 하위 컴포넌트에서 공유하는 스타일입니다.

import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  LineHeight,
  TextSymbol,
} from '@/constants/design';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: Brand[50],
    flex: 1,
  },
  content: {
    alignItems: 'center',
  },
  inner: {
    width: '100%',
  },
  backButton: {
    alignItems: 'flex-start',
    height: 50,
    justifyContent: 'center',
    marginBottom: 22,
    width: 54,
  },
  backIcon: {
    color: '#111111',
    ...TextSymbol.backExtraLarge,
  },
  title: {
    color: '#10161F',
    marginBottom: 18,
    marginTop: 20,
  },
  themeRow: {
    flexDirection: 'row',
    gap: 6,
    marginBottom: 24,
    width: '100%',
  },
  themeCard: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 11,
    height: 98,
    justifyContent: 'center',
    flex: 1,
  },
  selectedThemeCard: {
    borderColor: Brand[500],
    borderWidth: 3,
  },
  themeIcon: {
    height: 40,
    marginBottom: 8,
    width: 40,
  },
  themeLabel: {
    color: '#000000',
  },
  selectedThemeLabel: {
    fontWeight: FontWeight.bold,
  },
  actionMessage: {
    color: Brand[500],
    fontWeight: FontWeight.semiBold,
    lineHeight: LineHeight.captionRelaxed,
    marginBottom: 14,
  },
  stateBox: {
    alignItems: 'center',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    gap: 10,
    paddingHorizontal: 20,
    paddingVertical: 28,
  },
  stateText: {
    color: '#676D70',
    lineHeight: LineHeight.bodySmall,
    textAlign: 'center',
  },
  missionList: {
    gap: 12,
  },
  missionCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    paddingHorizontal: 22,
    paddingVertical: 24,
  },
  missionHeaderRow: {
    alignItems: 'flex-start',
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'space-between',
  },
  missionTitleGroup: {
    flex: 1,
  },
  locationBlock: {
    marginBottom: 10,
  },
  missionTitle: {
    color: '#000000',
    marginBottom: 7,
  },
  locationText: {
    color: '#AEAEAE',
  },
  copyAddressButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    flexDirection: 'row',
    gap: 4,
    marginTop: 4,
    paddingVertical: 2,
  },
  copyAddressButtonText: {
    color: Brand[500],
    fontWeight: FontWeight.semiBold,
  },
  addMissionButton: {
    alignItems: 'center',
    backgroundColor: Brand[500],
    borderRadius: 999,
    justifyContent: 'center',
    minHeight: 38,
    minWidth: 62,
    paddingHorizontal: 16,
  },
  addedMissionButton: {
    alignItems: 'center',
    backgroundColor: '#8A9194',
    borderRadius: 999,
    justifyContent: 'center',
    minHeight: 38,
    minWidth: 62,
    paddingHorizontal: 16,
  },
  addMissionButtonText: {
    color: '#ffffff',
  },
  disabledButton: {
    opacity: 0.6,
  },
  descriptionText: {
    color: '#AEAEAE',
    lineHeight: LineHeight.captionRelaxed,
    marginBottom: 24,
  },
  missionPhoto: {
    aspectRatio: 1.55,
    backgroundColor: '#eef3f5',
    borderRadius: 10,
    overflow: 'hidden',
    width: '100%',
  },
  photoPlaceholder: {
    aspectRatio: 1.55,
    backgroundColor: '#eef3f5',
    borderRadius: 10,
    width: '100%',
  },
  modalBackdrop: {
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.26)',
    flex: 1,
    justifyContent: 'flex-end',
    paddingHorizontal: 18,
    paddingVertical: 32,
  },
  dateModalBackdrop: {
    paddingBottom: 0,
    paddingHorizontal: 0,
  },
  schedulePanel: {
    backgroundColor: '#ffffff',
    borderRadius: 22,
    maxHeight: '72%',
    paddingHorizontal: 20,
    paddingVertical: 24,
    width: '100%',
  },
  dateSchedulePanel: {
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 0,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    maxHeight: '82%',
    paddingBottom: 22,
    paddingHorizontal: 30,
    paddingTop: 30,
  },
  schedulePanelTitle: {
    color: '#10161F',
    marginBottom: 24,
  },
  scheduleList: {
    gap: 10,
  },
  selectedScheduleBox: {
    backgroundColor: '#F6F8FA',
    borderRadius: 18,
    marginBottom: 20,
    paddingHorizontal: 24,
    paddingVertical: 22,
  },
  selectedScheduleDate: {
    marginTop: 4,
  },
  dateGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
  },
  dateGridScroll: {
    maxHeight: 210,
  },
  dateOption: {
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: 999,
    height: 47,
    justifyContent: 'center',
    width: 47,
  },
  selectedDateOption: {
    backgroundColor: Brand[200],
  },
  dateOptionText: {
    color: '#8A9194',
  },
  selectedDateOptionText: {
    color: '#10161F',
    fontWeight: FontWeight.medium,
  },
  dateEmptyText: {
    color: '#8A9194',
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.captionRelaxed,
  },
  confirmDateButton: {
    alignItems: 'center',
    backgroundColor: Brand[500],
    borderRadius: 999,
    height: 50,
    justifyContent: 'center',
    marginTop: 17,
    width: '100%',
  },
  confirmDateButtonText: {
    color: '#FFFFFF',
  },
  scheduleItem: {
    alignItems: 'center',
    backgroundColor: '#F4F7F8',
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    minHeight: 70,
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  disabledScheduleItem: {
    opacity: 0.55,
  },
  scheduleTextGroup: {
    flex: 1,
  },
  scheduleName: {
    color: '#10161F',
  },
  scheduleDate: {
    color: '#8A9194',
    marginTop: 5,
  },
  scheduleMissionCount: {
    color: Brand[500],
    marginLeft: 12,
  },
  panelLoader: {
    marginTop: 14,
  },
});
