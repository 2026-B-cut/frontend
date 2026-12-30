// 모서리 반경
const scale = {
  none: 0,
  xs: 4,
  sm: 8,
  smPlus: 10,
  md: 12,
  mdPlus: 14,
  lg: 16,
  lgPlus: 18,
  xl: 20,
  xxl: 24,
  full: 999,
} as const;

export const Radius = {
  ...scale,

  // 작은 요소
  dot: 2,
  badge: 6,
  thumbnail: scale.sm,
  chip: scale.lgPlus,
  unreadDot: 99,
  placeTag: 50,
  matchReason: 15,
  avatar: 44,
  removePerson: 15,
  calendarRange: 28,
  tutorialHighlight: scale.lgPlus,

  // 입력창과 버튼
  input: scale.md,
  checkbox: 13,
  buttonSmall: scale.smPlus,
  button: scale.mdPlus,
  pill: scale.full,
  searchField: 28,
  deleteButton: 13,
  reviewButton: 19,
  kakaoButton: 38,
  buttonLarge: 42,
  voteButton: 100,

  // 카드와 패널
  cardSmall: scale.mdPlus,
  card: scale.xl,
  cardLarge: 32,
  panel: 22,
  modal: scale.xxl,
  sheet: 28,
  dialog: 30,
  themeCard: 11,
  resultCard: 17,
  termsSheet: 27,
  missionStrip: 28,

  // 카메라 가이드
  cameraGuide: 44,
} as const;

export type RadiusKey = keyof typeof Radius;
