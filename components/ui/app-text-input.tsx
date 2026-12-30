import { forwardRef } from 'react';
import { TextInput, type TextInputProps } from 'react-native';

import { LocalizedTextInput } from '@/components/localized-text';
import {
  Typography,
  type TypographyVariant,
} from '@/constants/design';

export type AppTextInputProps = TextInputProps & {
  variant?: TypographyVariant;
  localize?: boolean;
};

// 공통 입력창
export const AppTextInput = forwardRef<TextInput, AppTextInputProps>(function AppTextInput({
  variant = 'input',
  localize = true,
  style,
  ...props
}, ref) {
  const Component = localize ? LocalizedTextInput : TextInput;

  return (
    <Component
      {...props}
      ref={ref}
      style={[
        Typography[variant],
        style,
      ]}
    />
  );
});
