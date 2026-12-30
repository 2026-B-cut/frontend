import { Text, type TextProps } from 'react-native';

import { LocalizedText } from '@/components/localized-text';
import {
  Typography,
  type TypographyVariant,
} from '@/constants/design';

export type AppTextProps = TextProps & {
  variant?: TypographyVariant | 'inherit';
  localize?: boolean;
};

// 다국어 공통 텍스트
export function AppText({
  variant = 'body',
  localize = true,
  style,
  ...props
}: AppTextProps) {
  const Component = localize ? LocalizedText : Text;

  return (
    <Component
      {...props}
      style={[
        variant === 'inherit' ? undefined : Typography[variant],
        style,
      ]}
    />
  );
}
