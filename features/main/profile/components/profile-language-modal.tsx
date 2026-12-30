// 프로필 화면의 언어 선택 모달을 담당합니다.
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Modal, View } from 'react-native';

import {
  Brand,
  IconSize,
} from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { AppText } from '@/components/ui/app-text';
import type { AppLanguage } from '@/lib/language';

import { styles } from '../styles';

type ProfileLanguageModalProps = {
  isSavingLanguage: boolean;
  language: AppLanguage;
  onClose: () => void;
  onSelectLanguage: (language: AppLanguage) => Promise<void>;
  visible: boolean;
};

const languageOptions: { key: AppLanguage; label: string }[] = [
  { key: 'ko', label: '한국어' },
  { key: 'en', label: 'English' },
];

export function ProfileLanguageModal({
  isSavingLanguage,
  language,
  onClose,
  onSelectLanguage,
  visible,
}: ProfileLanguageModalProps) {
  return (
    <Modal animationType="fade" onRequestClose={onClose} transparent visible={visible}>
      <Pressable onPress={onClose} style={styles.modalBackdrop}>
        <Pressable onPress={(event) => event.stopPropagation()} style={styles.languageModal}>
          <View style={styles.modalHeader}>
            <AppText variant="title" style={styles.modalTitle}>언어 설정</AppText>
            <Pressable accessibilityLabel="언어 설정 닫기" onPress={onClose} style={styles.modalCloseButton}>
              <MaterialCommunityIcons color="#4E5259" name="close" size={IconSize.lg} />
            </Pressable>
          </View>
          <AppText variant="body" style={styles.modalDescription}>매거진 생성 및 조회에 사용할 언어를 선택해주세요.</AppText>
          {languageOptions.map((option) => {
            const isSelected = language === option.key;

            return (
              <Pressable
                accessibilityRole="radio"
                accessibilityState={{ checked: isSelected, disabled: isSavingLanguage }}
                disabled={isSavingLanguage}
                key={option.key}
                onPress={async () => {
                  if (isSelected) {
                    onClose();
                    return;
                  }

                  await onSelectLanguage(option.key);
                }}
                style={[styles.languageOption, isSelected && styles.selectedLanguageOption]}>
                <AppText variant="listLabel" style={[styles.languageOptionText, isSelected && styles.selectedLanguageOptionText]}>{option.label}</AppText>
                {isSelected ? <MaterialCommunityIcons color={Brand[500]} name="check" size={IconSize.timer} /> : null}
              </Pressable>
            );
          })}
        </Pressable>
      </Pressable>
    </Modal>
  );
}
