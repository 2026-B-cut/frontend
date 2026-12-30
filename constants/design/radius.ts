// 모서리 반경
const scale = {
  none: 0,
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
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
  chip: 18,

  // 입력창과 버튼
  input: scale.md,
  checkbox: 13,
  buttonSmall: 10,
  button: 14,
  pill: scale.full,

  // 카드와 패널
  cardSmall: 14,
  card: scale.xl,
  cardLarge: 32,
  panel: 22,
  modal: scale.xxl,
  sheet: 28,
  dialog: 30,

  // 카메라 가이드
  cameraGuide: 44,
} as const;

export type RadiusKey = keyof typeof Radius;
