import { PropsWithChildren } from 'react';
import { StyleSheet, View } from 'react-native';
import { AppText } from '@/components/ui/app-text';
import { FontWeight } from '@/constants/design';

import { ScalePressable } from '@/components/scale-pressable';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';

type FlowScreenProps = PropsWithChildren<{
  title: string;
  subtitle?: string;
}>;

type FlowButtonProps = {
  label: string;
  onPress: () => void;
};

export function FlowScreen({ title, subtitle, children }: FlowScreenProps) {
  const { contentMaxWidth, horizontalPadding } = useResponsiveLayout();

  return (
    <View style={[styles.container, { paddingHorizontal: horizontalPadding }]}>
      <AppText variant="display" style={styles.title}>{title}</AppText>
      {subtitle ? <AppText variant="bodyLarge" style={styles.subtitle}>{subtitle}</AppText> : null}
      <View style={[styles.actions, { maxWidth: contentMaxWidth }]}>{children}</View>
    </View>
  );
}

export function FlowButton({ label, onPress }: FlowButtonProps) {
  return (
    <ScalePressable style={styles.button} onPress={onPress}>
      <AppText variant="button" style={styles.buttonText}>{label}</AppText>
    </ScalePressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
    paddingVertical: 24,
  },
  title: {
    textAlign: 'center',
  },
  subtitle: {
    color: '#555555',
    textAlign: 'center',
  },
  actions: {
    width: '100%',
    gap: 10,
    marginTop: 8,
  },
  button: {
    alignItems: 'center',
    borderRadius: 8,
    backgroundColor: '#222222',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: FontWeight.semiBold,
  },
});

