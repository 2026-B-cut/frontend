// 세부 여백
const steps = {
  0: 0,
  1: 1,
  2: 2,
  3: 3,
  4: 4,
  5: 5,
  6: 6,
  7: 7,
  8: 8,
  9: 9,
  10: 10,
  11: 11,
  12: 12,
  13: 13,
  14: 14,
  15: 15,
  16: 16,
  17: 17,
  18: 18,
  19: 19,
  20: 20,
  21: 21,
  22: 22,
  23: 23,
  24: 24,
  25: 25,
  26: 26,
  27: 27,
  28: 28,
  30: 30,
  31: 31,
  32: 32,
  34: 34,
  35: 35,
  36: 36,
  38: 38,
  39: 39,
  40: 40,
  41: 41,
  42: 42,
  44: 44,
} as const;

// 기본 여백
const scale = {
  none: steps[0],
  xxs: steps[4],
  xs: steps[8],
  sm: steps[12],
  md: steps[16],
  lg: steps[20],
  xl: steps[24],
  xxl: steps[32],
  xxxl: steps[40],
} as const;

export const Spacing = {
  ...steps,
  ...scale,

  // 화면 좌우 여백
  screenHorizontalCompact: scale.lg,
  screenHorizontal: scale.xl,

  // 요소 사이 간격
  inlineGap: steps[2],
  descriptionGap: steps[5],
  iconGap: steps[6],
  optionGap: steps[7],
  sectionTitleGap: steps[9],
  buttonGap: steps[10],
  formGap: steps[11],
  listGap: scale.sm,
  dividerGap: steps[13],
  itemGap: steps[14],
  cardGap: scale.md,
  actionGap: steps[18],
  sectionGap: scale.xl,

  // 내부 여백
  badgeVertical: steps[3],
  badgeHorizontal: steps[7],
  buttonHorizontal: scale.md,
  buttonVertical: steps[14],
  cardPadding: scale.md,
  panelPadding: steps[22],
  sheetPadding: steps[28],
  dialogPadding: steps[30],

  // 섹션 여백
  sectionTop: steps[26],
  sectionBottom: scale.xxl,
  formSectionTop: steps[38],
  detailSectionTop: steps[42],
  contentBottom: 48,

  // 공통 화면 여백
  contentTop: 48,
  headerBottom: 48,
  scrollBottom: steps[28],
  announcementMessageTop: 70,
  onboardingTop: 52,
  onboardingImageGap: 76,
  termsBottom: steps[38],
  termsLoadingTop: 50,
  magazineBottom: 96,

  // 로그인과 프로필
  homeLogoTop: 72,
  loginFormTop: 62,
  easyLoginTop: 83,
  keyboardScrollMin: 120,
  profileAvatarTop: 66,
  profileFormTop: 64,

  // 지도와 검색
  mapOverlayTop: 132,
  recommendationTop: 70,
  missionSectionBottom: 50,
  missionCardTop: 45,

  // 여행과 미션
  tripButtonVertical: steps[15],
  tripButtonVerticalTall: steps[18],
  tripSetupTop: 58,
  inviteModalBottom: 63,
  tripEditBottom: 120,
  routeTop: 51,
  routeMissionIndent: 103,
  participationTop: 47,
  leaderCardTop: 99,
  missionScreenTop: 90,
  captureWaitingBottom: 64,
  reviewInputRight: 58,
  reviewWaitingTop: 86,
  voteGridTop: 52,
  voteWaitingTop: 100,
  voteBottom: 118,
} as const;

export type SpacingKey = keyof typeof Spacing;
