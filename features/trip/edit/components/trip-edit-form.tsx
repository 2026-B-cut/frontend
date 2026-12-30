import { Image } from 'expo-image';
import { ActivityIndicator, ScrollView, View } from 'react-native';

import {
  Brand,
  Spacing,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { AppText } from '@/components/ui/app-text';
import { AppTextInput } from '@/components/ui/app-text-input';

import { ProfileAvatar } from '@/components/profile-avatar';
import { ScalePressable } from '@/components/scale-pressable';
import { TopBar } from '@/components/top-bar';
import { TripDatePicker } from '@/components/trip-date-picker';
import { TripInviteSheet } from '@/components/trip-invite-sheet';
import { formatDateLabel } from '@/features/trip/edit/trip-edit-data';
import type { TripInvite } from '@/lib/trip-invite-api';
import type { TripSchedule, TripScheduleMission, TripScheduleUser } from '@/lib/trip-schedule-api';

import { styles } from '@/features/trip/edit/trip-edit-styles';

const crownIcon = require('@/assets/svg/active/crown_black.svg');
const blackChevronIcon = require('@/assets/svg/active/inv_chevron_black.svg');
const greyChevronIcon = require('@/assets/svg/active/inv_chevron_grey.svg');

type TripEditFormProps = {
  bottomSafeInset: number;
  busyCompanionId: string | null;
  canManageMissions: boolean;
  canSubmit: boolean;
  confirmRemoveCompanion: (participant: TripScheduleUser) => void;
  confirmRemoveMission: (mission: TripScheduleMission) => void;
  dateCount: number;
  datePickerVisible: boolean;
  endDate: string | null;
  handleCopyInvite: () => Promise<void>;
  handleCreateInvite: () => Promise<void>;
  handleDateConfirm: (nextStartDate: string, nextEndDate: string) => void;
  handleMissionDateConfirm: (nextStartDate: string) => Promise<void>;
  handleSave: () => Promise<void>;
  handleShareInvite: () => Promise<void>;
  horizontalPadding: number;
  invite: TripInvite | null;
  isCreatingInvite: boolean;
  isEndDateChanged: boolean;
  isCreator: boolean;
  isSaving: boolean;
  isSharingInvite: boolean;
  isStartDateChanged: boolean;
  isTripStarted: boolean;
  message: string;
  missionForDatePicker?: TripScheduleMission;
  missionListVisible: boolean;
  schedule: TripSchedule | null;
  scheduleName: string;
  setDatePickerVisible: (visible: boolean) => void;
  setInvite: (invite: TripInvite | null) => void;
  setMissionDatePickerId: (id: string | null) => void;
  setMissionListVisible: (visible: boolean) => void;
  setScheduleName: (name: string) => void;
  startDate: string | null;
  topInset: number;
};

// 여행 일정 수정 화면의 입력·동행자·미션 관리 UI를 담당합니다.
export function TripEditForm({
  bottomSafeInset,
  busyCompanionId,
  canManageMissions,
  canSubmit,
  confirmRemoveCompanion,
  confirmRemoveMission,
  dateCount,
  datePickerVisible,
  endDate,
  handleCopyInvite,
  handleCreateInvite,
  handleDateConfirm,
  handleMissionDateConfirm,
  handleSave,
  handleShareInvite,
  horizontalPadding,
  invite,
  isCreatingInvite,
  isEndDateChanged,
  isCreator,
  isSaving,
  isSharingInvite,
  isStartDateChanged,
  isTripStarted,
  message,
  missionForDatePicker,
  missionListVisible,
  schedule,
  scheduleName,
  setDatePickerVisible,
  setInvite,
  setMissionDatePickerId,
  setMissionListVisible,
  setScheduleName,
  startDate,
  topInset,
}: TripEditFormProps) {
  return (
    <View style={styles.container}>
      <View style={{ paddingHorizontal: horizontalPadding, paddingTop: topInset }}><TopBar title="여행 수정" /></View>
      <ScrollView contentContainerStyle={{ paddingBottom: bottomSafeInset + Spacing.tripEditBottom, paddingHorizontal: horizontalPadding }} showsVerticalScrollIndicator={false}>
        <AppText variant="listTitle" style={styles.sectionTitle}>일정 이름</AppText>
        <View style={styles.inputBox}>
          <AppTextInput variant="textLarge" accessibilityLabel="일정 이름" onChangeText={setScheduleName} placeholder="우정 여행" placeholderTextColor="#A3AAAE" style={styles.input} value={scheduleName} />
          {scheduleName ? <Pressable accessibilityLabel="일정 이름 지우기" onPress={() => setScheduleName('')}><AppText variant="inherit" style={styles.clearText}>×</AppText></Pressable> : null}
        </View>
        {!scheduleName.trim() ? <AppText variant="date" style={styles.inputMessage}>일정 이름을 입력해 주세요.</AppText> : null}

        <AppText variant="listTitle" style={[styles.sectionTitle, styles.periodTitle]}>기간</AppText>
        <Pressable accessibilityRole="button" accessibilityState={{ disabled: !isCreator || isTripStarted }} disabled={!isCreator || isTripStarted} onPress={() => setDatePickerVisible(true)} style={[styles.periodRow, isTripStarted && styles.periodDisabled]}>
          <View style={[styles.dateBox, isStartDateChanged && styles.changedDateBox]}>
            <AppText variant="listLabel" style={[styles.dateText, isStartDateChanged && styles.changedDateText]}>{formatDateLabel(startDate, false)}</AppText>
            <Image source={isStartDateChanged ? blackChevronIcon : greyChevronIcon} style={styles.chevronIcon} />
          </View>
          <AppText variant="textLarge" style={styles.wave}>~</AppText>
          <View style={[styles.dateBox, isEndDateChanged && styles.changedDateBox]}>
            <AppText variant="listLabel" style={[styles.dateText, isEndDateChanged && styles.changedDateText]}>{formatDateLabel(endDate, false)}</AppText>
            <Image source={isEndDateChanged ? blackChevronIcon : greyChevronIcon} style={styles.chevronIcon} />
          </View>
        </Pressable>
        <AppText variant="meta" style={styles.durationText}>{dateCount > 0 ? `${dateCount}일간 여행` : '여행 기간을 선택해 주세요.'}</AppText>

        <AppText variant="listTitle" style={[styles.sectionTitle, styles.companionTitle]}>동행자</AppText>
        <ScrollView contentContainerStyle={styles.peopleRow} horizontal showsHorizontalScrollIndicator={false}>
          <Pressable accessibilityLabel="동행자 추가" disabled={!isCreator || isCreatingInvite} onPress={() => void handleCreateInvite()} style={styles.personItem}>
            <View style={styles.addPerson}><AppText variant="inherit" style={styles.plus}>＋</AppText></View><AppText variant="meta" style={styles.personName}>추가</AppText>
          </Pressable>
          {(schedule?.participants ?? []).map((participant, index) => {
            const isOwner = participant.id === schedule?.creatorId || index === 0;
            const isBusy = busyCompanionId === participant.id;
            return <View key={`${participant.id ?? participant.email ?? index}`} style={styles.personItem}>
              <View style={styles.avatar}><ProfileAvatar profileEmoji={participant.profileEmoji} profileImageUrl={participant.profileImageUrl} size={56} />{isOwner ? <Image source={crownIcon} style={styles.crown} contentFit="contain" /> : null}{!isOwner && isCreator ? <Pressable accessibilityLabel="동행자 삭제" disabled={isBusy} onPress={() => confirmRemoveCompanion(participant)} style={styles.removePerson}><AppText variant="inherit" style={styles.removePersonText}>{isBusy ? '…' : '×'}</AppText></Pressable> : null}</View>
              <AppText variant="meta" numberOfLines={1} style={styles.personName}>{participant.nickname || participant.email || '동행자'}</AppText>
            </View>;
          })}
        </ScrollView>

        <Pressable accessibilityRole="button" onPress={() => setMissionListVisible(!missionListVisible)} style={styles.missionHeader}>
          <AppText variant="listTitle" style={styles.sectionTitle}>미션 리스트</AppText><AppText variant="inherit" style={styles.missionChevron}>{missionListVisible ? '⌃' : '›'}</AppText>
        </Pressable>
        <AppText variant="meta" style={styles.missionSubtitle}>담아둔 미션을 일정별로 관리해 보세요.</AppText>
        {missionListVisible ? <View style={styles.missionList}>
          {(schedule?.missions ?? []).length === 0 ? <AppText variant="text" style={styles.emptyMission}>담아둔 미션이 없어요.</AppText> : (schedule?.missions ?? []).map((mission) => {
            const canEdit = canManageMissions && mission.status !== 'COMPLETED';
            return <View key={mission.scheduleMissionId} style={styles.missionItem}>
              <View style={styles.missionCopy}><AppText variant="cardTitle" numberOfLines={1} style={styles.missionTitle}>{mission.title}</AppText><AppText variant="meta" style={styles.missionDate}>{formatDateLabel(mission.plannedDate, false)}</AppText></View>
              <Pressable accessibilityLabel="미션 날짜 변경" disabled={!canEdit} onPress={() => setMissionDatePickerId(mission.scheduleMissionId)} style={[styles.missionAction, !canEdit && styles.disabledAction]}><AppText variant="inherit">▣</AppText></Pressable>
              <Pressable accessibilityLabel="미션 삭제" disabled={!canEdit} onPress={() => confirmRemoveMission(mission)} style={[styles.missionAction, !canEdit && styles.disabledAction]}><AppText variant="inherit" style={styles.deleteText}>⌫</AppText></Pressable>
            </View>;
          })}
        </View> : null}
        {message ? <AppText variant="message" style={styles.message}>{message}</AppText> : null}
      </ScrollView>

      <View style={[styles.bottomBar, { paddingBottom: bottomSafeInset + Spacing[10], paddingHorizontal: horizontalPadding }]}>
        <ScalePressable accessibilityRole="button" disabled={isSaving || !canSubmit} onPress={() => void handleSave()} pressedScale={0.98} style={[styles.saveButton, canSubmit && styles.activeSaveButton]}>{isSaving ? <ActivityIndicator color={canSubmit ? '#FFFFFF' : Brand[500]} /> : <AppText variant="button" style={[styles.saveText, canSubmit && styles.activeSaveText]}>수정 완료</AppText>}</ScalePressable>
      </View>

      <TripDatePicker endDate={endDate} onClose={() => setDatePickerVisible(false)} onConfirm={handleDateConfirm} startDate={startDate} visible={datePickerVisible} />
      <TripDatePicker endDate={missionForDatePicker?.plannedDate ?? startDate} maxDate={endDate ?? undefined} minDate={startDate ?? undefined} onClose={() => setMissionDatePickerId(null)} onConfirm={(nextStartDate) => void handleMissionDateConfirm(nextStartDate)} startDate={missionForDatePicker?.plannedDate ?? startDate} visible={Boolean(missionForDatePicker)} />
      <TripInviteSheet
        bottomSafeInset={bottomSafeInset}
        invite={invite}
        isSharing={isSharingInvite}
        message={message}
        onClose={() => setInvite(null)}
        onCopy={() => void handleCopyInvite()}
        onShare={() => void handleShareInvite()}
        visible={Boolean(invite)}
      />
    </View>
  );
}
