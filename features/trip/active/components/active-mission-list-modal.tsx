import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { ActivityIndicator, Modal, ScrollView, View } from 'react-native';

import {
  IconSize,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { AppText } from '@/components/ui/app-text';
import { ScalePressable } from '@/components/scale-pressable';
import type { TripScheduleMission } from '@/lib/trip-schedule-api';
import { getMissionDateLabel, isCompletedScheduleMission } from '../active-data';
import { styles } from './active-mission-list-modal-styles';

type MissionDateGroup = {
  date: string;
  missions: TripScheduleMission[];
};

type ActiveMissionListModalProps = {
  visible: boolean;
  missionListMessage: string;
  visibleMissions: TripScheduleMission[];
  missionDateGroups: MissionDateGroup[];
  scheduleDateOptions: string[];
  dateEditorMissionId: string | null;
  busyScheduleMissionId: string | null;
  canRemoveMission: boolean;
  isMissionLockedForEdit: (mission: TripScheduleMission) => boolean;
  isTemporaryMission: (mission: TripScheduleMission) => boolean;
  isMissionBlockedForPlay: (mission: TripScheduleMission) => boolean;
  onClose: () => void;
  onOpenMissionSession: (mission: TripScheduleMission) => void;
  onToggleDateEditor: (missionId: string) => void;
  onRemoveMission: (mission: TripScheduleMission) => void;
  onChangeMissionDate: (mission: TripScheduleMission, plannedDate: string) => void;
};

// active 여행 화면에서 날짜별 미션 조회, 시작, 날짜 변경, 삭제를 담당합니다.
export function ActiveMissionListModal({
  busyScheduleMissionId,
  canRemoveMission,
  dateEditorMissionId,
  isMissionBlockedForPlay,
  isMissionLockedForEdit,
  isTemporaryMission,
  missionDateGroups,
  missionListMessage,
  onChangeMissionDate,
  onClose,
  onOpenMissionSession,
  onRemoveMission,
  onToggleDateEditor,
  scheduleDateOptions,
  visible,
  visibleMissions,
}: ActiveMissionListModalProps) {
  return (
    <Modal animationType="fade" transparent visible={visible} onRequestClose={onClose}>
      <Pressable accessibilityLabel="담긴 미션 닫기" onPress={onClose} style={styles.modalBackdrop}>
        <Pressable style={styles.missionPanel}>
          <AppText variant="subtitle" style={styles.panelTitle}>날짜별 담긴 미션</AppText>
          {missionListMessage ? <AppText variant="label" style={styles.missionListMessage}>{missionListMessage}</AppText> : null}
          <ScrollView contentContainerStyle={styles.panelMissionList} showsVerticalScrollIndicator={false}>
            {visibleMissions.length === 0 ? (
              <View style={styles.panelEmptyBox}>
                <AppText variant="listTitle" style={styles.emptyTitle}>담긴 미션이 없어요</AppText>
                <AppText variant="caption" style={styles.emptyText}>미션 상세 리스트에서 원하는 미션을 담아보세요.</AppText>
              </View>
            ) : missionDateGroups.map((group) => (
              <View key={group.date} style={styles.missionDateGroup}>
                <AppText variant="message" style={styles.missionDateTitle}>{getMissionDateLabel(group.date)}</AppText>
                {group.missions.length === 0 ? (
                  <View style={styles.emptyDateBox}>
                    <AppText variant="label" style={styles.emptyDateText}>담긴 미션 없음</AppText>
                  </View>
                ) : group.missions.map((mission) => {
                  const isBusy = busyScheduleMissionId === mission.scheduleMissionId;
                  const isLocked = isMissionLockedForEdit(mission);
                  const isTemporary = isTemporaryMission(mission);
                  const isPlayBlocked = isMissionBlockedForPlay(mission);
                  const canEditMission = !isLocked && !isBusy;
                  const canDeleteMission = !isBusy && !isCompletedScheduleMission(mission) && (!isLocked || isTemporary);

                  return (
                    <View key={mission.scheduleMissionId} style={styles.panelMissionItem}>
                      <ScalePressable accessibilityRole="button" disabled={isBusy || isPlayBlocked} onPress={() => onOpenMissionSession(mission)} pressedScale={0.98} style={[styles.panelMissionOpenArea, isPlayBlocked && styles.blockedMissionOpenArea]}>
                        {mission.photoUrl ? <Image source={{ uri: mission.photoUrl }} style={styles.panelMissionPhoto} contentFit="cover" /> : <View style={styles.panelMissionPhotoPlaceholder} />}
                        <View style={styles.panelMissionCopy}>
                          <AppText variant="cardTitle" numberOfLines={1} style={styles.panelMissionTitle}>{mission.title}</AppText>
                          <AppText variant="caption" numberOfLines={2} style={styles.panelMissionDescription}>{mission.description}</AppText>
                          <AppText variant="status" style={styles.panelMissionStatus}>{mission.status ?? 'ADDED'}</AppText>
                        </View>
                      </ScalePressable>
                      <View style={styles.panelMissionActions}>
                        <ScalePressable accessibilityLabel="미션 날짜 변경" disabled={!canEditMission} onPress={() => onToggleDateEditor(mission.scheduleMissionId)} pressedScale={0.9} style={[styles.iconActionButton, !canEditMission && styles.disabledButton]}>
                          {isBusy ? <ActivityIndicator color="#626E75" /> : <Ionicons color="#626E75" name="calendar-outline" size={IconSize.sm} />}
                        </ScalePressable>
                        <ScalePressable accessibilityLabel="미션 삭제" disabled={!canDeleteMission || !canRemoveMission} onPress={() => onRemoveMission(mission)} pressedScale={0.9} style={[styles.iconActionButton, (!canDeleteMission || !canRemoveMission) && styles.disabledButton]}>
                          <Ionicons color="#D06958" name="trash-outline" size={IconSize.sm} />
                        </ScalePressable>
                      </View>
                      {dateEditorMissionId === mission.scheduleMissionId ? (
                        <View style={styles.dateEditorGrid}>
                          {scheduleDateOptions.map((date) => {
                            const isSelectedDate = mission.plannedDate === date;

                            return (
                              <ScalePressable
                                accessibilityRole="button"
                                disabled={isSelectedDate || isBusy}
                                key={date}
                                onPress={() => onChangeMissionDate(mission, date)}
                                pressedScale={0.96}
                                style={[styles.dateEditorOption, isSelectedDate && styles.selectedDateEditorOption, isBusy && styles.disabledButton]}>
                                <AppText variant="label" style={[styles.dateEditorText, isSelectedDate && styles.selectedDateEditorText]}>{date}</AppText>
                              </ScalePressable>
                            );
                          })}
                        </View>
                      ) : null}
                    </View>
                  );
                })}
              </View>
            ))}
          </ScrollView>
        </Pressable>
      </Pressable>
    </Modal>
  );
}
