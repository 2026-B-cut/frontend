import { StyleSheet, type TextProps } from 'react-native';
import { AppText } from '@/components/ui/app-text';
import {
  Brand,
  FontWeight,
  Typography,
} from '@/constants/design';

import { useThemeColor } from '@/hooks/use-theme-color';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const color = useThemeColor({ light: lightColor, dark: darkColor }, 'text');

  return (
    <AppText
      variant="inherit"
      style={[
        { color },
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'link' ? styles.link : undefined,
        style,
      ]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  default: Typography.bodyLarge,
  defaultSemiBold: {
    ...Typography.bodyLarge,
    fontWeight: FontWeight.semiBold,
  },
  title: Typography.pageTitle,
  subtitle: {
    ...Typography.title,
    fontWeight: FontWeight.bold,
  },
  link: {
    ...Typography.link,
    color: Brand[600],
  },
});
