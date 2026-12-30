import { Image } from 'expo-image';
import { ActivityIndicator, ScrollView, View } from 'react-native';

import {
  Brand,
  Spacing,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { AppText } from '@/components/ui/app-text';
import { ScalePressable } from '@/components/scale-pressable';
import { TopBar } from '@/components/top-bar';
import { useTutorialTarget } from '@/components/tutorial-provider';
import { ScheduleCard } from '@/features/trip/hub/components/schedule-card';
import { styles } from '@/features/trip/hub/trip-hub-styles';
import type { TripSchedule } from '@/lib/trip-schedule-api';

const birdIcon = require('@/assets/svg/active/3d_bird.svg');

type TripHubContentProps = {
  activeDrag: { dragY: number; scheduleId: string } | null;
  bottomActionInset: number;
  confirmDeleteSchedule: (schedule: TripSchedule) => void;
  deletingScheduleId: string | null;
  getSchedulePreviewOffset: (scheduleId: string, index: number) => number;
  handleDragEnd: (scheduleId: string, dragY: number) => Promise<void>;
  handleDragMove: (scheduleId: string, dragY: number) => void;
  horizontalPadding: number;
  isCreatorSchedule: (schedule: TripSchedule) => boolean;
  isEditing: boolean;
  isInProgressSchedule: (schedule: TripSchedule) => boolean;
  isLoading: boolean;
  isSavingOrder: boolean;
  message: string;
  onCreateTrip: () => void;
  onOpenSchedule: (schedule: TripSchedule) => void;
  onGoBack: () => void;
  schedules: TripSchedule[];
  setActiveDrag: (drag: { dragY: number; scheduleId: string } | null) => void;
  setIsEditing: (editing: boolean) => void;
  topInset: number;
};

// 여행 일정 목록과 일정 관리 액션을 보여주는 화면입니다.
export function TripHubContent({
  activeDrag,
  bottomActionInset,
  confirmDeleteSchedule,
  deletingScheduleId,
  getSchedulePreviewOffset,
  handleDragEnd,
  handleDragMove,
  horizontalPadding,
  isCreatorSchedule,
  isEditing,
  isInProgressSchedule,
  isLoading,
  isSavingOrder,
  message,
  onCreateTrip,
  onOpenSchedule,
  onGoBack,
  schedules,
  setActiveDrag,
  setIsEditing,
  topInset,
}: TripHubContentProps) {
  const createTarget = useTutorialTarget('trip-create', { offsetY: 27 });
  const listTarget = useTutorialTarget('trip-list', { offsetY: 27 });

  return (
    <View style={[styles.container, { paddingHorizontal: horizontalPadding, paddingTop: topInset }]}>
      <TopBar onBack={onGoBack} title="일정 관리" />

      <ScrollView contentContainerStyle={[styles.content, { paddingBottom: bottomActionInset + Spacing.scrollBottom }]} keyboardShouldPersistTaps="handled" removeClippedSubviews={false} scrollEnabled={!isEditing} showsVerticalScrollIndicator={false} style={styles.scrollArea}>
        <View style={styles.createCard}>
          <View style={styles.createTopRow}>
            <Image source={birdIcon} style={styles.birdIcon} contentFit="contain" />
            <View style={styles.createCopy}>
              <AppText variant="header" style={styles.createTitle}>여행을 떠나볼까요?</AppText>
              <AppText variant="caption" style={styles.createSubtitle}>여행 날짜와 동행자를 설정해요</AppText>
            </View>
          </View>
          <View onLayout={createTarget.onLayout} ref={createTarget.ref}>
            <ScalePressable accessibilityRole="button" onPress={onCreateTrip} pressedScale={0.98} style={styles.createButton}>
              <AppText variant="label" style={styles.createButtonText}>새 일정 만들기</AppText>
            </ScalePressable>
          </View>
        </View>

        <View style={styles.sectionHeader}>
          <AppText variant="header" style={styles.sectionTitle}>여행 목록</AppText>
          <View style={styles.sectionActions}>
            {isLoading || isSavingOrder ? <ActivityIndicator color={Brand[500]} /> : null}
            <Pressable accessibilityLabel={isEditing ? '여행 목록 편집 완료' : '여행 목록 편집'} onPress={() => { setActiveDrag(null); setIsEditing(!isEditing); }} style={styles.moreButton}>
              <AppText variant="inherit" style={[styles.moreIcon, isEditing && styles.doneText]}>{isEditing ? '완료' : '•••'}</AppText>
            </Pressable>
          </View>
        </View>

        <View onLayout={listTarget.onLayout} ref={listTarget.ref}>
          {schedules.length > 0 ? (
            <View style={styles.scheduleList}>
              {schedules.map((schedule, index) => (
                <ScheduleCard
                  deletingScheduleId={deletingScheduleId}
                  dragPreviewOffset={getSchedulePreviewOffset(schedule.scheduleId, index)}
                  isCreator={isCreatorSchedule(schedule)}
                  isDragging={activeDrag?.scheduleId === schedule.scheduleId}
                  isEditing={isEditing}
                  isPinned={isInProgressSchedule(schedule)}
                  key={schedule.scheduleId}
                  onDelete={confirmDeleteSchedule}
                  onDragCancel={() => setActiveDrag(null)}
                  onDragEnd={handleDragEnd}
                  onDragMove={handleDragMove}
                  onDragStart={(scheduleId) => setActiveDrag({ dragY: 0, scheduleId })}
                  onOpen={onOpenSchedule}
                  schedule={schedule}
                />
              ))}
            </View>
          ) : (
            <View style={styles.emptyBox}>
              <AppText variant="sectionTitle" style={styles.emptyTitle}>아직 만든 일정이 없어요</AppText>
              <AppText variant="label" style={styles.emptyDescription}>새 일정 만들기로 여행을 시작해보세요.</AppText>
            </View>
          )}
        </View>

        {message ? <AppText variant="label" style={styles.messageText}>{message}</AppText> : null}
      </ScrollView>
    </View>
  );
}
