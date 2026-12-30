// 일정 생성 화면의 라우트 진입점입니다.

import { router, useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import {
  Spacing,
  TripHeadingSize,
} from '@/constants/design';
import { AppText } from '@/components/ui/app-text';

import { TripCreateCalendar } from '@/features/trip/create/components/trip-create-calendar';
import { TripCreateNameForm } from '@/features/trip/create/components/trip-create-name-form';
import { TripInviteModal } from '@/features/trip/create/components/trip-invite-modal';
import { useTripCreate } from '@/features/trip/create/hooks/use-trip-create';
import { shiftMonth } from '@/features/trip/create/trip-create-data';
import { styles } from '@/features/trip/create/trip-create-styles';
import { getParamValue } from '@/features/trip/trip-data';
import { ScalePressable } from '@/components/scale-pressable';
import { TopBar } from '@/components/top-bar';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';

export default function TripCreateScreen() {
  const params = useLocalSearchParams<{ pendingMissionId?: string | string[] }>();
  const pendingMissionId = getParamValue(params.pendingMissionId);
  const { bottomActionInset, horizontalPadding, isCompactWidth, isTallScreen, topInset } = useResponsiveLayout();
  const contentTopGap = isTallScreen ? Spacing[36] : Spacing[22];
  const nextButtonPadding = isTallScreen ? Spacing.tripButtonVerticalTall : Spacing.tripButtonVertical;
  const bottomButtonInset = Math.max(bottomActionInset - Spacing.xs, Spacing.none);
  const nextButtonOffset = Spacing.xxl;
  const titleSize = isCompactWidth ? TripHeadingSize.create.compact : TripHeadingSize.create.regular;
  const {
    calendarDays,
    calendarMonth,
    canGoNextMonth,
    canGoPrevMonth,
    closeInviteSheet,
    endDate,
    handleBack,
    handleCopyInviteLink,
    handleDateSelect,
    handleDateStepNext,
    handleNext,
    handleScheduleNameChange,
    handleShareInvite,
    inviteSheetVisible,
    isBottomButtonDisabled,
    isCreatingSchedule,
    isSharingInvite,
    message,
    occupiedDateValues,
    setCalendarMonth,
    setScheduleName,
    scheduleName,
    startDate,
    step,
  } = useTripCreate({
    onBack: () => router.back(),
    onCreated: (scheduleId, createdPendingMissionId) => {
      if (createdPendingMissionId) {
        router.replace({ pathname: '/trip/active', params: { scheduleId } });
        return;
      }

      router.replace('/trip/hub');
    },
    pendingMissionId,
  });

  return (
    <View
      style={[
        styles.container,
        {
          paddingBottom: bottomButtonInset,
          paddingHorizontal: horizontalPadding,
          paddingTop: topInset,
        },
      ]}>
      <TopBar title="여행 시작하기" onBack={handleBack} />

      <View style={[styles.content, { paddingBottom: Spacing[14], paddingTop: contentTopGap }]}>
        {step === 'date' ? (
          <>
            <View>
              <AppText variant="listTitle" style={styles.stepText}>1/2</AppText>
              <AppText variant="heading" style={[styles.heading, { fontSize: titleSize }]}>여행 기간을 알려주세요</AppText>
              <AppText variant="meta" style={styles.description}>여행 기간에 맞춰 미션이 부여돼요.</AppText>
            </View>
            <TripCreateCalendar
              calendarDays={calendarDays}
              calendarMonth={calendarMonth}
              canGoNextMonth={canGoNextMonth}
              canGoPrevMonth={canGoPrevMonth}
              endDate={endDate}
              occupiedDateValues={occupiedDateValues}
              onChangeMonth={(offset) => setCalendarMonth((current) => shiftMonth(current, offset))}
              onSelectDate={handleDateSelect}
              startDate={startDate}
            />
          </>
        ) : (
          <>
            <View>
              <AppText variant="listTitle" style={styles.stepText}>2/2</AppText>
              <AppText variant="heading" style={[styles.heading, { fontSize: titleSize }]}>어떤 여행인가요?</AppText>
              <AppText variant="meta" style={styles.description}>일정 이름을 작성해주세요</AppText>
            </View>
            <TripCreateNameForm onChangeName={handleScheduleNameChange} onClearName={() => setScheduleName('')} scheduleName={scheduleName} />
          </>
        )}

        {message ? <AppText variant="caption" style={styles.messageText}>{message}</AppText> : null}
      </View>

      <View style={{ transform: [{ translateY: nextButtonOffset }] }}>
        <ScalePressable
          disabled={isBottomButtonDisabled}
          onPress={step === 'date' ? handleDateStepNext : handleNext}
          pressedScale={0.97}
          style={[styles.nextButton, { paddingVertical: nextButtonPadding }, step === 'people' && styles.startTripButton, isBottomButtonDisabled && styles.disabledButton]}>
          {isCreatingSchedule ? <ActivityIndicator color="#ffffff" /> : <AppText variant="button" style={[styles.nextButtonText, step === 'people' && styles.startTripButtonText]}>{step === 'date' ? '다음' : '여행 시작'}</AppText>}
        </ScalePressable>
      </View>

      <TripInviteModal
        isSharingInvite={isSharingInvite}
        message={message}
        onClose={closeInviteSheet}
        onCopyLink={handleCopyInviteLink}
        onShare={handleShareInvite}
        visible={inviteSheetVisible}
      />
    </View>
  );
}
