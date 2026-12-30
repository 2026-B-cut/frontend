import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useMemo, useState } from 'react';
import { ActivityIndicator, Pressable, StyleSheet, View } from 'react-native';

import { AppText } from '@/components/ui/app-text';
import {
  Brand,
  FontWeight,
  IconSize,
  Icons,
  LetterSpacing,
  Radius,
  Size,
  Spacing,
  TextSymbol,
} from '@/constants/design';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';
import {
  AuthApiError,
  fetchLegalDocuments,
  saveTermsConsent,
  type LegalDocument,
  type LegalDocumentType,
} from '@/lib/auth-api';
import { getAuthItem } from '@/lib/auth-storage';
import { getRequestErrorMessage } from '@/lib/auth-error';

export default function TermsAgreementScreen() {
  const { bottomSafeInset, height, horizontalPadding } = useResponsiveLayout();
  const [documents, setDocuments] = useState<LegalDocument[]>([]);
  const [requiredVersion, setRequiredVersion] = useState<string | null>(null);
  const [selectedTerms, setSelectedTerms] = useState<LegalDocumentType[]>([]);
  const [isCompleting, setIsCompleting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState('');
  const requiredDocuments = useMemo(() => documents.filter((document) => document.required), [documents]);
  const allSelected = requiredDocuments.length > 0 && requiredDocuments.every(({ type }) => selectedTerms.includes(type));

  useEffect(() => {
    let isActive = true;

    const loadScreen = async () => {
      if (!getAuthItem('access_token')) {
        router.replace('/login');
        return;
      }

      try {
        const response = await fetchLegalDocuments();

        if (!isActive) {
          return;
        }

        setRequiredVersion(response.required_version);
        setDocuments(response.documents);
        setErrorMessage('');
      } catch (error) {
        if (isActive) {
          setErrorMessage(getRequestErrorMessage(error));
        }
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    void loadScreen();

    return () => {
      isActive = false;
    };
  }, []);

  const selectedSet = useMemo(() => new Set(selectedTerms), [selectedTerms]);

  const toggleTerm = (id: LegalDocumentType) => {
    setSelectedTerms((current) => (current.includes(id) ? current.filter((termId) => termId !== id) : [...current, id]));
  };

  const toggleAll = () => {
    setSelectedTerms(allSelected ? [] : requiredDocuments.map((document) => document.type));
  };

  const completeAgreement = async () => {
    if (!getAuthItem('access_token') || !allSelected || isCompleting) {
      return;
    }

    if (!requiredVersion) {
      return;
    }

    setIsCompleting(true);

    try {
      const agreements: Record<LegalDocumentType, boolean> = {
        location: selectedTerms.includes('location'),
        privacy: selectedTerms.includes('privacy'),
        service: selectedTerms.includes('service'),
      };

      await saveTermsConsent(requiredVersion, agreements);
      // 기존 약관 완료 후 온보딩 첫 단계로 진입하는 흐름을 유지합니다.
      router.replace('/onboarding/step1');
    } catch (error) {
      if (error instanceof AuthApiError && error.code === 'TERMS_VERSION_MISMATCH') {
        try {
          const latest = await fetchLegalDocuments(true);
          setRequiredVersion(latest.required_version);
          setDocuments(latest.documents);
          setSelectedTerms([]);
          setErrorMessage('약관이 업데이트되어 최신 내용을 다시 확인해 주세요.');
        } catch (refreshError) {
          setErrorMessage(getRequestErrorMessage(refreshError));
        }
      } else {
        setErrorMessage(getRequestErrorMessage(error));
      }
    } finally {
      setIsCompleting(false);
    }
  };

  if (!getAuthItem('access_token') || isLoading) {
    return <View style={styles.emptyScreen} />;
  }

  if (errorMessage && documents.length === 0) {
    return (
      <View style={styles.errorScreen}>
        <AppText localize={false} variant="body" style={styles.errorText}>{errorMessage}</AppText>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.sheet, { height: Math.min(Math.max(height * 0.58, 480), 580), paddingBottom: Math.max(bottomSafeInset + Spacing.lg, Spacing.termsBottom) }]}>
        <View style={[styles.sheetContent, { paddingHorizontal: horizontalPadding }]}>
          <View style={styles.headingRow}>
              <View style={styles.sheetTitleLine}>
                <AppText localize={false} variant="title" style={styles.sheetTitle}>약관에 동의해 주세요</AppText>
            </View>
          </View>

          <Pressable accessibilityRole="checkbox" accessibilityState={{ checked: allSelected }} onPress={toggleAll} style={styles.selectAllButton}>
            <Image source={allSelected ? Icons.terms.checked : Icons.terms.unchecked} style={styles.checkIcon} />
            <AppText localize={false} variant="sectionTitle" style={[styles.selectAllText, allSelected && styles.selectAllTextSelected]}>필수 항목 모두 체크하기</AppText>
          </Pressable>

          <AppText localize={false} variant="label" style={styles.groupLabel}>찌그까 서비스 약관</AppText>

          <View style={styles.termList}>
            {requiredDocuments.map((document) => {
              const isSelected = selectedSet.has(document.type);

              return (
                <View key={document.type} style={styles.termRow}>
                  <Pressable
                    accessibilityRole="checkbox"
                    accessibilityState={{ checked: isSelected }}
                    onPress={() => toggleTerm(document.type)}
                    style={styles.termCheckButton}>
                    <Image source={isSelected ? Icons.terms.checked : Icons.terms.unchecked} style={styles.rowCheck} />
                    <AppText localize={false} variant="text" style={styles.termLabel}>{`[필수] ${document.title}`}</AppText>
                  </Pressable>
                  <Pressable accessibilityLabel={`${document.title} 상세 보기`} onPress={() => router.push({ pathname: '/terms-detail', params: { document: document.type } })} style={styles.detailButton}>
                    <AppText localize={false} variant="inherit" style={styles.detailChevron}>›</AppText>
                  </Pressable>
                </View>
              );
            })}
          </View>

          <Pressable
            accessibilityRole="button"
            disabled={!allSelected || isCompleting}
            onPress={completeAgreement}
            style={[styles.completeButton, allSelected && styles.completeButtonSelected]}>
            {isCompleting ? (
              <ActivityIndicator color={allSelected ? '#FFFFFF' : Brand[500]} />
            ) : (
              <AppText localize={false} variant="button" style={[styles.completeButtonText, allSelected && styles.completeButtonTextSelected]}>완료</AppText>
            )}
          </Pressable>
          {errorMessage ? <AppText localize={false} variant="body" style={styles.errorText}>{errorMessage}</AppText> : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: 'rgba(0, 0, 0, 0.18)',
    flex: 1,
    justifyContent: 'flex-end',
  },
  emptyScreen: {
    backgroundColor: 'transparent',
    flex: 1,
  },
  errorScreen: {
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.screenHorizontal,
  },
  errorText: {
    color: '#8A9194',
    textAlign: 'center',
  },
  sheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: Radius.termsSheet,
    borderTopRightRadius: Radius.termsSheet,
  },
  sheetContent: {
    flex: 1,
    paddingTop: Spacing[27],
  },
  headingRow: {
    marginBottom: Spacing[25],
  },
  sheetTitleLine: {
    alignItems: 'center',
    flexDirection: 'row',
  },
  sheetTitle: {
    color: '#10161F',
    letterSpacing: LetterSpacing.tight,
  },
  selectAllButton: {
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    borderRadius: Radius.md,
    flexDirection: 'row',
    minHeight: Size.buttonRegular,
    paddingHorizontal: Spacing.buttonHorizontal,
  },
  checkIcon: {
    height: IconSize.lg,
    width: IconSize.lg,
  },
  selectAllText: {
    color: '#8A9194',
    marginLeft: Spacing[14],
  },
  selectAllTextSelected: {
    color: '#667276',
  },
  groupLabel: {
    color: '#6F7376',
    marginTop: Spacing.formSectionTop,
    marginBottom: Spacing[13],
  },
  termList: {
    gap: Spacing[1],
  },
  termRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: Size.compactRow,
  },
  termCheckButton: {
    alignItems: 'center',
    flex: 1,
    flexDirection: 'row',
    minHeight: Size.compactRow,
  },
  rowCheck: {
    height: Size.check,
    width: Size.check,
  },
  termLabel: {
    color: '#6F7376',
    flex: 1,
    fontWeight: FontWeight.medium,
    marginLeft: Spacing[11],
  },
  detailButton: {
    alignItems: 'center',
    height: Size.controlSmall,
    justifyContent: 'center',
    width: Size.detailButtonWidth,
  },
  detailChevron: {
    color: '#8A9194',
    ...TextSymbol.chevron,
  },
  completeButton: {
    alignItems: 'center',
    backgroundColor: Brand[100],
    borderRadius: Radius.buttonSmall,
    justifyContent: 'center',
    marginTop: Spacing.xl,
    minHeight: Size.primaryButtonHeight,
  },
  completeButtonSelected: {
    backgroundColor: Brand[400],
  },
  completeButtonText: {
    color: Brand[500],
  },
  completeButtonTextSelected: {
    color: '#FFFFFF',
  },
});
