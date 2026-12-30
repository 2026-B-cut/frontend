import { StyleSheet } from 'react-native';

import {
  Brand,
  FontWeight,
  LineHeight,
  Radius,
  Spacing,
  Typography,
} from '@/constants/design';

// review 화면의 댓글·사진·입력 영역 스타일입니다.
export const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingBottom: Spacing.sm,
  },
  backButton: {
    alignItems: 'center',
    height: 42,
    justifyContent: 'center',
    width: 42,
  },
  title: {
    color: '#111111',
    flex: 1,
    ...Typography.header,
    textAlign: 'center',
  },
  doneButton: {
    alignItems: 'center',
    height: 42,
    justifyContent: 'center',
    width: 42
  },
  nextArrowIcon: {
    height: 14,
    width: 18,
  },
  centerState: {
    alignItems: 'center',
    flex: 1,
    gap: Spacing[10],
    justifyContent: 'center',
  },
  stateText: {
    color: '#7D868C',
  },
  readyWrap: {
    flex: 1,
    justifyContent: 'center',
    position: 'relative',
  },
  readyTitle: {
    color: '#2D3C43',
    ...Typography.heading,
    left: 0,
    position: 'absolute',
    right: 0,
    textAlign: 'center',
    top: 20,
  },
  readyCard: {
    backgroundColor: '#ffffff',
    borderRadius: Radius.lgPlus,
    padding: Spacing.panelPadding,
  },
  memberList: {
    gap: Spacing[10],
    marginVertical: Spacing[22],
  },
  memberRow: {
    alignItems: 'center',
    borderBottomColor: '#EEF1F3',
    borderBottomWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: Spacing[10],
  },
  memberName: {
    color: '#111820',
    ...Typography.cardTitle,
  },
  memberStatus: {
    color: '#A1A9AE',
    ...Typography.label,
    fontWeight: FontWeight.extraBold,
  },
  memberReady: {
    color: Brand[500],
  },
  readyGuide: {
    alignItems: 'center',
    left: 0,
    position: 'absolute',
    right: 0,
  },
  readyGuideText: {
    color: '#8A9194',
    ...Typography.body,
    fontWeight: FontWeight.medium,
    lineHeight: LineHeight.captionRelaxed,
    textAlign: 'center',
  },
  readyAutoText: {
    color: Brand[500],
    ...Typography.body,
    fontWeight: FontWeight.medium,
    marginTop: Spacing.xxl,
    textAlign: 'center',
  },
  content: {
    flexGrow: 1,
    paddingBottom: Spacing[14],
  },
  reviewStage: {
    flex: 1
  },
  pageDots: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: Spacing.xs,
    height: 27,
    justifyContent: 'center',
    paddingTop: Spacing.xxs
  },
  pageDot: {
    backgroundColor: '#D0D3D5',
    borderRadius: Radius.full,
    height: 8,
    width: 8
  },
  pageDotActive: {
    backgroundColor: Brand[300]
  },
  progressBox: {
    backgroundColor: Brand[100],
    borderRadius: Radius.cardSmall,
    padding: Spacing[14],
  },
  progressTitle: {
    color: '#111820',
    ...Typography.listTitle,
    fontWeight: FontWeight.extraBold,
  },
  timerText: {
    color: '#D86C59',
    ...Typography.subtitle,
    fontWeight: FontWeight.black,
    marginTop: Spacing[6],
  },
  timerDangerText: {
    color: '#C94435',
  },
  progressDangerBox: {
    backgroundColor: '#FDEBE8',
  },
  progressText: {
    color: '#5C737D',
    ...Typography.message,
    marginTop: Spacing.xxs,
  },
  photoCard: {
    alignItems: 'center',
    overflow: 'hidden',
    position: 'relative',
  },
  photoTransitionOverlay: {
    alignItems: 'center',
    backgroundColor: 'rgba(12, 24, 30, 0.52)',
    borderRadius: Radius.xl,
    bottom: 0,
    justifyContent: 'center',
    left: '5%',
    position: 'absolute',
    right: '5%',
    top: 0,
  },
  transitionCheck: {
    alignItems: 'center',
    borderColor: '#FFFFFF',
    borderRadius: Radius.full,
    borderWidth: 2,
    height: 30,
    justifyContent: 'center',
    marginBottom: Spacing.sm,
    width: 30,
  },
  transitionTitle: {
    color: '#FFFFFF',
    textAlign: 'center',
  },
  transitionDescription: {
    color: '#FFFFFF',
    marginTop: Spacing[3],
    textAlign: 'center',
  },
  keyboardPhotoCard: {
    alignSelf: 'center',
    width: '62%',
  },
  photo: {
    aspectRatio: 3 / 4,
    borderRadius: Radius.xl,
    width: '90%',
  },
  anonymousLabel: {
    color: '#7D868C',
    ...Typography.text,
    marginTop: Spacing[10],
  },
  commentPanel: {
    gap: Spacing[9],
    paddingTop: Spacing[10],
  },
  sectionTitle: {
    color: '#111820',
    ...Typography.subtitle,
    fontWeight: FontWeight.extraBold,
  },
  commentBubble: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: '#F6F9FB',
    borderRadius: Radius.xl,
    flexDirection: 'row',
    maxWidth: '96%',
    minHeight: 58,
    paddingHorizontal: Spacing[14],
    paddingVertical: Spacing.xs,
  },
  avatar: {
    alignItems: 'center',
    backgroundColor: '#D7DADD',
    borderRadius: Radius.full,
    height: 35,
    justifyContent: 'center',
    marginRight: Spacing.sm,
    overflow: 'hidden',
    width: 35
  },
  commentCopy: {
    flexShrink: 1,
    paddingRight: Spacing[5]
  },
  commentAuthor: {
    color: '#30363A',
    fontWeight: FontWeight.semiBold,
    marginBottom: Spacing.inlineGap,
  },
  commentText: {
    color: '#8A9194',
    lineHeight: LineHeight.captionRelaxed,
  },
  emptyText: {
    color: '#8A9194',
  },
  emptyComments: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center', minHeight: 140
  },
  emptyTitle: {
    color: '#10161F',
    marginBottom: Spacing.xs,
  },
  inputPanel: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    paddingBottom: Spacing[14],
    paddingHorizontal: Spacing[30],
    paddingTop: Spacing.xs,
  },
  input: {
    backgroundColor: '#F5F7F8',
    borderRadius: Radius.pill,
    color: '#111820',
    flex: 1,
    height: 58,
    paddingLeft: Spacing[22],
    paddingRight: Spacing.reviewInputRight,
  },
  sendButton: {
    alignItems: 'center',
    backgroundColor: Brand[300],
    borderRadius: Radius.full,
    height: 38,
    justifyContent: 'center',
    position: 'absolute',
    right: 42,
    top: 18,
    width: 38,
  },
  sendButtonDisabled: {
    backgroundColor: '#E1EAEE',
  },
  primaryButton: {
    alignItems: 'center',
    backgroundColor: Brand[400],
    borderRadius: Radius.button,
    justifyContent: 'center',
    minHeight: 52,
    paddingHorizontal: Spacing.buttonHorizontal,
  },
  primaryButtonText: {
    color: '#ffffff',
    ...Typography.button,
    fontWeight: FontWeight.extraBold,
  },
  disabledButton: {
    opacity: 0.45,
  },
  message: {
    alignSelf: 'center',
    backgroundColor: '#111820',
    borderRadius: Radius.pill,
    color: '#ffffff',
    maxWidth: '90%',
    overflow: 'hidden',
    paddingHorizontal: Spacing[14],
    paddingVertical: Spacing[9],
    position: 'absolute',
  },
});

