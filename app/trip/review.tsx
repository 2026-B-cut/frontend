import Ionicons from '@expo/vector-icons/Ionicons';
import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { ActivityIndicator, KeyboardAvoidingView, Platform, ScrollView, View } from 'react-native';
import {
  Brand,
  IconSize,
  Icons,
  Size,
  Spacing,
} from '@/constants/design';
import { AppText } from '@/components/ui/app-text';
import { AppTextInput } from '@/components/ui/app-text-input';

import { ScalePressable } from '@/components/scale-pressable';
import { TopBar } from '@/components/top-bar';
import { MissionFailureView } from '@/features/trip/review/components/mission-failure-view';
import { useMissionReview } from '@/features/trip/review/hooks/use-mission-review';
import { getUserLabel } from '@/features/trip/review/mission-review-data';
import { styles } from '@/features/trip/review/mission-review-styles';
import { getParamValue } from '@/features/trip/trip-data';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';
import { getAuthItem } from '@/lib/auth-storage';

// 미션 review 화면의 댓글 UI와 결과 이동 화면을 담당합니다.
export default function MissionReviewScreen() {
  const params = useLocalSearchParams<{ scheduleId?: string | string[]; scheduleMissionId?: string | string[]; sessionId?: string | string[] }>();
  const scheduleId = getParamValue(params.scheduleId);
  const scheduleMissionId = getParamValue(params.scheduleMissionId);
  const sessionId = getParamValue(params.sessionId);
  const currentUserId = getAuthItem('user_id');
  const { bottomSafeInset, horizontalPadding, topSafeInset } = useResponsiveLayout();
  const {
    commentText,
    currentSubmission,
    currentSubmissionIndex,
    goBackToTrip,
    goNext,
    handleSubmitComment,
    hasCommentedCurrentPhoto,
    isCommentExpired,
    isLoading,
    isSubmitting,
    isWaitingForReveal,
    keyboardHeight,
    message,
    passedSubmissions,
    session,
    setCommentText,
    transitionCountdown,
    transitionSubmissionId,
  } = useMissionReview({ currentUserId, scheduleId, scheduleMissionId, sessionId });

  if (session?.status === 'CANCELLED' && passedSubmissions.length === 0) {
    return <MissionFailureView onGoBack={goBackToTrip} />;
  }

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} style={styles.container}>
      <View style={{ paddingHorizontal: horizontalPadding, paddingTop: topSafeInset }}>
        <TopBar
          onBack={goBackToTrip}
          rightContent={(
            <ScalePressable accessibilityLabel="다음" onPress={goNext} pressedScale={0.9} style={[styles.doneButton, { width: Size.headerAction }]}>
              <Image source={Icons.trip.nextArrow} style={styles.nextArrowIcon} contentFit="contain" />
            </ScalePressable>
          )}
          title={session?.missionTitle ?? '미션'}
        />
      </View>

      {isLoading && !session ? (
        <View style={styles.centerState}>
          <ActivityIndicator color={Brand[500]} />
          <AppText variant="text" style={styles.stateText}>서버에서 세션을 불러오는 중이에요.</AppText>
        </View>
      ) : isWaitingForReveal ? (
        <View style={styles.centerState}>
          <ActivityIndicator color={Brand[500]} />
          <AppText variant="text" style={styles.stateText}>참여자들의 촬영이 끝나면 댓글 화면이 열려요.</AppText>
        </View>      ) : (
        <View style={styles.reviewStage}>
          <View style={styles.pageDots}>
            {passedSubmissions.map((submission, index) => <View key={submission.id} style={[styles.pageDot, index === currentSubmissionIndex && styles.pageDotActive]} />)}
          </View>
          <ScrollView contentContainerStyle={[styles.content, { paddingHorizontal: horizontalPadding }]} keyboardShouldPersistTaps="handled">

          {currentSubmission ? (
            <View style={[styles.photoCard, keyboardHeight > 0 && styles.keyboardPhotoCard]}>
              <Image source={{ uri: currentSubmission.imageUrl }} style={styles.photo} contentFit="cover" />
              {transitionSubmissionId === currentSubmission.id && transitionCountdown !== null ? (
                <View style={styles.photoTransitionOverlay}>
                  <View style={styles.transitionCheck}><Ionicons color="#FFFFFF" name="checkmark" size={IconSize.sm} /></View>
                  <AppText variant="label" style={styles.transitionTitle}>모두 댓글 작성을 완료했어요!</AppText>
                  <AppText variant="label" style={styles.transitionDescription}>{transitionCountdown}초 뒤 다음 사진으로 넘어가요!</AppText>
                </View>
              ) : null}
            </View>
          ) : (
            <View style={styles.centerState}>
              <AppText variant="text" style={styles.stateText}>아직 공개된 사진이 없어요.</AppText>
            </View>
          )}

          <View style={styles.commentPanel}>
            {currentSubmission?.comments.length ? currentSubmission.comments.map((comment, index) => (
              <View key={`${comment.id}-${index}`} style={styles.commentBubble}>
                <View style={styles.avatar}><Ionicons color="#FFFFFF" name="person" size={IconSize.md} /></View>
                <View style={styles.commentCopy}>
                  <AppText variant="label" style={styles.commentAuthor}>{getUserLabel(index)}</AppText>
                  <AppText variant="label" style={styles.commentText}>{comment.content}</AppText>
                </View>
              </View>
            )) : <View style={styles.emptyComments}><AppText variant="sectionTitle" style={styles.emptyTitle}>아직 댓글이 없어요</AppText><AppText variant="meta" style={styles.emptyText}>익명으로 한마디 남겨보세요.</AppText></View>}
          </View>
          </ScrollView>
          <View style={[styles.inputPanel, { paddingBottom: Math.max(Spacing[14], bottomSafeInset + Spacing.xs), transform: [{ translateY: keyboardHeight > 0 ? -(keyboardHeight) : -8 }] }]}>
            <AppTextInput
              editable={!hasCommentedCurrentPhoto && !isSubmitting && !isCommentExpired && Boolean(currentSubmission)}
              onChangeText={setCommentText}
              onSubmitEditing={handleSubmitComment}
              placeholder={isCommentExpired ? '댓글 시간이 종료됐어요.' : hasCommentedCurrentPhoto ? '다른 댓글을 기다리는 중이에요.' : '댓글을 남겨주세요...'}
              placeholderTextColor="#9AA3A8"
              style={styles.input}
              value={commentText}
            />
            <ScalePressable accessibilityLabel="댓글 보내기" disabled={!commentText.trim() || hasCommentedCurrentPhoto || isSubmitting || isCommentExpired || !currentSubmission} onPress={handleSubmitComment} pressedScale={0.9} style={[styles.sendButton, (!commentText.trim() || hasCommentedCurrentPhoto || isSubmitting || isCommentExpired || !currentSubmission) && styles.sendButtonDisabled]}>
              {isSubmitting ? <ActivityIndicator color="#ffffff" size="small" /> : <Ionicons color="#ffffff" name="paper-plane" size={IconSize.md} />}
            </ScalePressable>
          </View>
        </View>
      )}

      {message ? <AppText variant="message" style={[styles.message, { bottom: bottomSafeInset + 12 }]}>{message}</AppText> : null}
    </KeyboardAvoidingView>
  );
}
