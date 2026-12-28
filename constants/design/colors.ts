export const Brand = {
  50: '#F3F9FC',
  100: '#E3F0F6',
  200: '#C9E4EE',
  300: '#9ACFDF',
  400: '#63B5CD',
  500: '#409CB7',
  600: '#2F7F9A',
  700: '#27667D',
  800: '#235669',
  900: '#224958',
  950: '#172F3A',
} as const;

export type BrandShade = keyof typeof Brand;

export function brandRgba(shade: BrandShade, opacity: number) {
  const rgb = parseInt(Brand[shade].slice(1), 16);
  return `rgba(${rgb >> 16}, ${(rgb >> 8) & 255}, ${rgb & 255}, ${opacity})`;
}
