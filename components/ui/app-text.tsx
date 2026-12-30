import type { TextProps } from 'react-native';

import { LocalizedText } from '@/components/localized-text';
import {
  Typography,
  type TypographyVariant,
} from '@/constants/design';

export type AppTextProps = TextProps & {
  variant?: TypographyVariant;
};

// 다국어 공통 텍스트
export function AppText({
  variant = 'body',
  style,
  ...props
}: AppTextProps) {
  return (
    <LocalizedText
      {...props}
      style={[
        Typography[variant],
        style,
      ]}
    />
  );
}
