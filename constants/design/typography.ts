import type { TextStyle } from 'react-native';

// 기본 글꼴
export const FontFamily: TextStyle['fontFamily'] = undefined;

// 글자 굵기
export const FontWeight = {
  light: '300',
  regular: '400',
  medium: '500',
  semiBold: '600',
  bold: '700',
  extraBold: '800',
  black: '900',
} as const satisfies Record<string, TextStyle['fontWeight']>;

// 자간
export const LetterSpacing = {
  normal: 0,
  snug: -0.3,
  tight: -0.7,
  compact: -0.8,
} as const;

// 줄 높이
export const LineHeight = {
  captionTight: 15,
  helper: 16,
  caption: 17,
  captionRelaxed: 18,
  description: 19,
  bodySmall: 20,
  body: 21,
  header: 22,
  resultTitle: 23,
  bodyLarge: 24,
  article: 25,
  sheetTitle: 27,
  dialogTitle: 28,
  missionCardTitle: 29,
  heading: 30,
  detailTitle: 31,
  pageTitle: 32,
  onboardingTitle: 34,
  termsTitle: 35,
  chip: 36,
  tripTitle: 37,
} as const;

// 여행 생성과 초대 제목
export const TripHeadingSize = {
  create: {
    compact: 21,
    regular: 23,
  },
  invite: {
    compact: 23,
    regular: 25,
  },
} as const;

// 공통 글자 스타일
const base = {
  fontFamily: FontFamily,
  letterSpacing: LetterSpacing.normal,
};

// 용도별 글자 스타일
export const Typography = {
  // 제목
  display: {
    ...base,
    fontSize: 28,
    fontWeight: FontWeight.bold,
  },
  heading: {
    ...base,
    fontSize: 24,
    fontWeight: FontWeight.semiBold,
    lineHeight: LineHeight.heading,
  },
  title: {
    ...base,
    fontSize: 20,
    fontWeight: FontWeight.semiBold,
  },
  subtitle: {
    ...base,
    fontSize: 18,
    fontWeight: FontWeight.bold,
  },
  header: {
    ...base,
    fontSize: 16,
    fontWeight: FontWeight.semiBold,
    lineHeight: LineHeight.header,
  },
  dialogTitle: {
    ...base,
    fontSize: 21,
    fontWeight: FontWeight.bold,
  },
  previewTitle: {
    ...base,
    fontSize: 23,
    fontWeight: FontWeight.extraBold,
  },

  // 목록
  cardTitle: {
    ...base,
    fontSize: 15,
    fontWeight: FontWeight.bold,
  },
  sectionTitle: {
    ...base,
    fontSize: 14,
    fontWeight: FontWeight.semiBold,
  },
  sectionLabel: {
    ...base,
    fontSize: 13,
    fontWeight: FontWeight.bold,
  },
  listTitle: {
    ...base,
    fontSize: 16,
    fontWeight: FontWeight.semiBold,
  },
  listLabel: {
    ...base,
    fontSize: 16,
    fontWeight: FontWeight.medium,
  },
  missionName: {
    ...base,
    fontSize: 17,
    fontWeight: FontWeight.medium,
  },

  // 본문
  bodyLarge: {
    ...base,
    fontSize: 16,
    fontWeight: FontWeight.regular,
    lineHeight: LineHeight.bodyLarge,
  },
  bodyMedium: {
    ...base,
    fontSize: 15,
    fontWeight: FontWeight.regular,
    lineHeight: LineHeight.article,
  },
  body: {
    ...base,
    fontSize: 14,
    fontWeight: FontWeight.regular,
    lineHeight: LineHeight.body,
  },
  bodySmall: {
    ...base,
    fontSize: 13,
    fontWeight: FontWeight.regular,
    lineHeight: LineHeight.bodySmall,
  },

  // 보조 문구
  caption: {
    ...base,
    fontSize: 12,
    fontWeight: FontWeight.regular,
    lineHeight: LineHeight.caption,
  },
  helper: {
    ...base,
    fontSize: 11,
    fontWeight: FontWeight.regular,
    lineHeight: LineHeight.helper,
  },

  // 한 줄 문구
  textLarge: {
    ...base,
    fontSize: 16,
    fontWeight: FontWeight.regular,
  },
  textMedium: {
    ...base,
    fontSize: 15,
    fontWeight: FontWeight.regular,
  },
  text: {
    ...base,
    fontSize: 14,
    fontWeight: FontWeight.regular,
  },
  message: {
    ...base,
    fontSize: 13,
    fontWeight: FontWeight.regular,
  },
  meta: {
    ...base,
    fontSize: 12,
    fontWeight: FontWeight.regular,
  },
  date: {
    ...base,
    fontSize: 11,
    fontWeight: FontWeight.regular,
  },

  // 버튼
  button: {
    ...base,
    fontSize: 16,
    fontWeight: FontWeight.medium,
  },
  buttonMedium: {
    ...base,
    fontSize: 15,
    fontWeight: FontWeight.bold,
  },
  buttonSmall: {
    ...base,
    fontSize: 14,
    fontWeight: FontWeight.bold,
  },

  // 입력창
  input: {
    ...base,
    fontSize: 14,
    fontWeight: FontWeight.regular,
  },

  // 라벨과 배지
  label: {
    ...base,
    fontSize: 12,
    fontWeight: FontWeight.medium,
  },
  status: {
    ...base,
    fontSize: 11,
    fontWeight: FontWeight.bold,
  },
  badge: {
    ...base,
    fontSize: 10,
    fontWeight: FontWeight.bold,
  },

  // 테마 텍스트
  pageTitle: {
    ...base,
    fontSize: 32,
    fontWeight: FontWeight.bold,
    lineHeight: LineHeight.pageTitle,
  },
  link: {
    ...base,
    fontSize: 16,
    fontWeight: FontWeight.regular,
    lineHeight: LineHeight.heading,
  },
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof Typography;

// 기호와 이모지는 시스템 글꼴 유지
export const TextSymbol = {
  back: {
    fontSize: 42,
    lineHeight: 42,
  },
  backLarge: {
    fontSize: 44,
    lineHeight: 44,
  },
  backExtraLarge: {
    fontSize: 46,
    lineHeight: 48,
  },
  swipe: {
    fontSize: 36,
    fontWeight: FontWeight.medium,
    lineHeight: 40,
  },
  monthArrow: {
    fontSize: 34,
    lineHeight: 28,
  },
  calendarArrow: {
    fontSize: 38,
    lineHeight: 28,
  },
  chevron: {
    fontSize: 35,
    fontWeight: FontWeight.regular,
    lineHeight: 31,
  },
  scheduleChevron: {
    fontSize: 44,
    fontWeight: FontWeight.light,
    lineHeight: 44,
  },
  missionChevron: {
    fontSize: 30,
  },
  routeArrow: {
    fontSize: 24,
    lineHeight: 20,
  },
  clear: {
    fontSize: 32,
    fontWeight: FontWeight.light,
    lineHeight: 42,
  },
  clearSmall: {
    fontSize: 19,
    lineHeight: 22,
  },
  add: {
    fontSize: 27,
    fontWeight: FontWeight.regular,
    lineHeight: 40,
  },
  plus: {
    fontSize: 20,
    fontWeight: FontWeight.medium,
  },
  remove: {
    fontSize: 21,
    lineHeight: 24,
  },
  delete: {
    fontSize: 20,
  },
  more: {
    fontSize: 13,
    fontWeight: FontWeight.black,
    lineHeight: 13,
  },
  drag: {
    fontSize: 24,
    fontWeight: FontWeight.extraBold,
    lineHeight: 26,
  },
  kakao: {
    fontSize: 10,
    fontWeight: FontWeight.extraBold,
  },
  kakaoSmall: {
    fontSize: 9,
    fontWeight: FontWeight.extraBold,
  },
  kakaoContact: {
    fontSize: 5,
    fontWeight: FontWeight.extraBold,
  },
  reward: {
    fontSize: 64,
    lineHeight: 72,
  },
  wave: {
    fontSize: 28,
    lineHeight: 32,
  },
  avatar: {
    lineHeight: 62,
  },
} as const satisfies Record<string, TextStyle>;

export function avatarEmojiSize(size: number) {
  return size * 0.5;
}
