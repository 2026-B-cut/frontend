// 미션을 담을 일정과 여행 날짜를 선택하는 모달 UI입니다.

import { ActivityIndicator, Modal, ScrollView, View } from 'react-native';

import {
  Brand,
  Spacing,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { AppText } from '@/components/ui/app-text';
import { ScalePressable } from '@/components/scale-pressable';
import type { TripSchedule } from '@/lib/trip-schedule-api';

import { formatScheduleDate, getScheduleDateOptions, isPastDate } from '../mission-data';
import { styles } from '../styles';

type SchedulePickerModalProps = {
  visible: boolean;
  bottomSafeInset: number;
  schedules: TripSchedule[];
  selectedScheduleForDate: TripSchedule | null;
  selectedPlannedDate: string | null;
  isAddingMission: boolean;
  onClose: () => void;
  onSelectSchedule: (schedule: TripSchedule) => void;
  onSelectPlannedDate: (date: string) => void;
  onConfirmPlannedDate: (date: string) => void;
  scheduleHasSelectedMission: (schedule: TripSchedule) => boolean;
};

export function SchedulePickerModal({
  visible,
  bottomSafeInset,
  schedules,
  selectedScheduleForDate,
  selectedPlannedDate,
  isAddingMission,
  onClose,
  onSelectSchedule,
  onSelectPlannedDate,
  onConfirmPlannedDate,
  scheduleHasSelectedMission,
}: SchedulePickerModalProps) {
  return (
    <Modal animationType="slide" transparent visible={visible} onRequestClose={onClose}>
      <Pressable accessibilityLabel="일정 선택 닫기" onPress={onClose} style={[styles.modalBackdrop, styles.dateModalBackdrop]}>
        <Pressable style={[styles.schedulePanel, styles.dateSchedulePanel, { paddingBottom: bottomSafeInset + Spacing[22] }]}>
          <AppText variant="title" style={styles.schedulePanelTitle}>
            {selectedScheduleForDate ? '담을 날짜를 선택해 주세요' : '담을 일정을 선택해 주세요'}
          </AppText>
          {selectedScheduleForDate ? (
            <>
              <View style={styles.selectedScheduleBox}>
                <AppText variant="listLabel" style={styles.scheduleName}>{selectedScheduleForDate.roomName}</AppText>
                <AppText variant="meta" style={[styles.scheduleDate, styles.selectedScheduleDate]}>{formatScheduleDate(selectedScheduleForDate)}</AppText>
              </View>
              <ScrollView contentContainerStyle={styles.dateGrid} showsVerticalScrollIndicator={false} style={styles.dateGridScroll}>
                {getScheduleDateOptions(selectedScheduleForDate).length === 0 ? (
                  <AppText variant="body" style={styles.dateEmptyText}>선택할 수 있는 날짜가 없어요.</AppText>
                ) : getScheduleDateOptions(selectedScheduleForDate).map((date, index) => {
                  const isSelectedDate = selectedPlannedDate === date;
                  const isDateDisabled = isPastDate(date);

                  return (
                    <ScalePressable
                      accessibilityRole="button"
                      disabled={isAddingMission || isDateDisabled}
                      key={date}
                      onPress={() => onSelectPlannedDate(date)}
                      pressedScale={0.96}
                      style={[styles.dateOption, isSelectedDate && styles.selectedDateOption, (isAddingMission || isDateDisabled) && styles.disabledButton]}>
                      <AppText variant="missionName" style={[styles.dateOptionText, isSelectedDate && styles.selectedDateOptionText]}>{index + 1}</AppText>
                    </ScalePressable>
                  );
                })}
              </ScrollView>
              <ScalePressable
                disabled={!selectedPlannedDate || isAddingMission}
                onPress={() => selectedPlannedDate && onConfirmPlannedDate(selectedPlannedDate)}
                pressedScale={0.97}
                style={[styles.confirmDateButton, (!selectedPlannedDate || isAddingMission) && styles.disabledButton]}>
                {isAddingMission ? (
                  <ActivityIndicator color="#FFFFFF" />
                ) : (
                  <AppText variant="button" style={styles.confirmDateButtonText}>
                    {selectedPlannedDate ? `${getScheduleDateOptions(selectedScheduleForDate).indexOf(selectedPlannedDate) + 1}일차에 하기` : '일차를 선택해 주세요'}
                  </AppText>
                )}
              </ScalePressable>
            </>
          ) : (
            <View style={styles.scheduleList}>
              {schedules.map((schedule) => {
                const isAlreadyAdded = scheduleHasSelectedMission(schedule);

                return (
                  <ScalePressable
                    accessibilityRole="button"
                    disabled={isAlreadyAdded || isAddingMission}
                    key={schedule.scheduleId}
                    onPress={() => onSelectSchedule(schedule)}
                    pressedScale={0.97}
                    style={[styles.scheduleItem, isAlreadyAdded && styles.disabledScheduleItem]}>
                    <View style={styles.scheduleTextGroup}>
                      <AppText variant="cardTitle" style={styles.scheduleName}>{schedule.roomName}</AppText>
                      <AppText variant="meta" style={styles.scheduleDate}>{formatScheduleDate(schedule)}</AppText>
                    </View>
                    <AppText variant="sectionLabel" style={styles.scheduleMissionCount}>{isAlreadyAdded ? '담김' : `${schedule.missions.length}개`}</AppText>
                  </ScalePressable>
                );
              })}
            </View>
          )}
          {isAddingMission ? <ActivityIndicator color={Brand[500]} style={styles.panelLoader} /> : null}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
