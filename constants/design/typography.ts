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
    lineHeight: 30,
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
    lineHeight: 22,
  },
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

  // 본문
  bodyLarge: {
    ...base,
    fontSize: 16,
    fontWeight: FontWeight.regular,
    lineHeight: 24,
  },
  body: {
    ...base,
    fontSize: 14,
    fontWeight: FontWeight.regular,
    lineHeight: 21,
  },
  bodySmall: {
    ...base,
    fontSize: 13,
    fontWeight: FontWeight.regular,
    lineHeight: 20,
  },

  // 보조 문구
  caption: {
    ...base,
    fontSize: 12,
    fontWeight: FontWeight.regular,
    lineHeight: 17,
  },
  helper: {
    ...base,
    fontSize: 11,
    fontWeight: FontWeight.regular,
    lineHeight: 16,
  },

  // 버튼
  button: {
    ...base,
    fontSize: 16,
    fontWeight: FontWeight.medium,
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
  badge: {
    ...base,
    fontSize: 10,
    fontWeight: FontWeight.bold,
  },
} as const satisfies Record<string, TextStyle>;

export type TypographyVariant = keyof typeof Typography;
