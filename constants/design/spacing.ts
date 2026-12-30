// 기본 여백
const scale = {
  none: 0,
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

export const Spacing = {
  ...scale,

  // 화면 좌우 여백
  screenHorizontalCompact: scale.lg,
  screenHorizontal: scale.xl,

  // 요소 사이 간격
  inlineGap: 2,
  descriptionGap: 5,
  iconGap: 6,
  optionGap: 7,
  sectionTitleGap: 9,
  buttonGap: 10,
  formGap: 11,
  listGap: scale.sm,
  dividerGap: 13,
  itemGap: 14,
  cardGap: scale.md,
  actionGap: 18,
  sectionGap: scale.xl,

  // 내부 여백
  badgeVertical: 3,
  badgeHorizontal: 7,
  buttonHorizontal: scale.md,
  buttonVertical: 14,
  cardPadding: scale.md,
  panelPadding: 22,
  sheetPadding: 28,
  dialogPadding: 30,

  // 섹션 여백
  sectionTop: 26,
  sectionBottom: scale.xxl,
  formSectionTop: 38,
  detailSectionTop: 42,
  contentBottom: 48,
} as const;

export type SpacingKey = keyof typeof Spacing;
