// 미션 상세 목록 화면을 조합하고 화면 이동 및 반응형 레이아웃을 연결합니다.

import { router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import {
  Spacing,
} from '@/constants/design';
import { AppText } from '@/components/ui/app-text';
import { TopBar } from '@/components/top-bar';
import { useLanguage } from '@/hooks/use-language';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';
import type { MissionItem } from '@/lib/mission-api';

import { MissionList } from './components/mission-list';
import { SchedulePickerModal } from './components/schedule-picker-modal';
import { MissionThemeSelector } from './components/mission-theme-selector';
import { getDistrictCode, getParamValue, getValidTheme } from './mission-data';
import { styles } from './styles';
import { useMissionDetail } from './hooks/use-mission-detail';

export default function MissionDetailScreen() {
  const { language } = useLanguage();
  const { bottomActionInset, bottomSafeInset, contentMaxWidth, horizontalPadding, topInset } = useResponsiveLayout();
  const params = useLocalSearchParams<{ district?: string; districtCode?: string; missionCode?: string; scheduleId?: string; theme?: string }>();
  const focusedDistrict = getParamValue(params.district) ?? '금정구';
  const focusedDistrictCode = getParamValue(params.districtCode) || getDistrictCode(focusedDistrict);
  const focusedMissionCode = getParamValue(params.missionCode) ?? '';
  const targetScheduleId = getParamValue(params.scheduleId);
  const missionDetail = useMissionDetail({
    language,
    focusedDistrict,
    focusedDistrictCode,
    focusedMissionCode,
    initialTheme: getValidTheme(params.theme),
    onCreateScheduleForMission: (mission: MissionItem) => {
      router.push({
        pathname: '/trip',
        params: { pendingMissionId: mission.id },
      });
    },
    targetScheduleId,
  });
  const {
    actionMessage,
    closeSchedulePicker,
    errorMessage,
    getAddedMissionState,
    handleAddPress,
    handleSelectPlannedDate,
    handleSelectSchedule,
    isAddingMission,
    isLoading,
    isLoadingTargetSessions,
    isSchedulePickerVisible,
    missions,
    schedules,
    selectedMission,
    selectedPlannedDate,
    selectedScheduleForDate,
    selectedTheme,
    setSelectedPlannedDate,
    setSelectedTheme,
    scheduleHasSelectedMission,
    targetSchedule,
  } = missionDetail;

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom: bottomActionInset + Spacing.scrollBottom,
            paddingHorizontal: horizontalPadding,
            paddingTop: topInset,
          },
        ]}
        showsVerticalScrollIndicator={false}>
        <View style={[styles.inner, { maxWidth: contentMaxWidth }]}>
          <TopBar onBack={() => router.back()} title="" />
          <AppText variant="header" style={styles.title}>미션 상세 리스트</AppText>

          <MissionThemeSelector selectedTheme={selectedTheme} onSelectTheme={setSelectedTheme} />

          {actionMessage ? <AppText variant="bodySmall" style={styles.actionMessage}>{actionMessage}</AppText> : null}

          {isLoading ? (
            <View style={styles.stateBox}>
              <ActivityIndicator color="#2B2F33" />
              <AppText variant="body" style={styles.stateText}>미션 정보를 불러오는 중입니다.</AppText>
            </View>
          ) : errorMessage ? (
            <View style={styles.stateBox}>
              <AppText variant="body" style={styles.stateText}>{errorMessage}</AppText>
            </View>
          ) : missions.length === 0 ? (
            <View style={styles.stateBox}>
              <AppText variant="body" style={styles.stateText}>표시할 미션이 없습니다.</AppText>
            </View>
          ) : (
            <MissionList
              getAddedMissionState={getAddedMissionState}
              isAddingMission={isAddingMission}
              isLoadingTargetSessions={isLoadingTargetSessions}
              missions={missions}
              onAddMission={handleAddPress}
              selectedMission={selectedMission}
              targetSchedule={targetSchedule}
              targetScheduleId={targetScheduleId}
            />
          )}
        </View>
      </ScrollView>

      <SchedulePickerModal
        bottomSafeInset={bottomSafeInset}
        isAddingMission={isAddingMission}
        onClose={closeSchedulePicker}
        onConfirmPlannedDate={handleSelectPlannedDate}
        onSelectPlannedDate={setSelectedPlannedDate}
        onSelectSchedule={handleSelectSchedule}
        schedules={schedules}
        scheduleHasSelectedMission={scheduleHasSelectedMission}
        selectedPlannedDate={selectedPlannedDate}
        selectedScheduleForDate={selectedScheduleForDate}
        visible={isSchedulePickerVisible}
      />
    </View>
  );
}
