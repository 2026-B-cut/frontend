import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';
import { Defs, LinearGradient, Rect, Stop, Svg } from 'react-native-svg';

import { AppText } from '@/components/ui/app-text';
import {
  Brand,
  FontWeight,
  LetterSpacing,
  LineHeight,
  Size,
  Spacing,
} from '@/constants/design';
import { TopBar } from '@/components/top-bar';
import { useLanguage } from '@/hooks/use-language';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';
import { fetchLegalDocuments, getCachedLegalDocument, type LegalDocument, type LegalDocumentType } from '@/lib/auth-api';

function isLegalDocumentType(value: string | string[] | undefined): value is LegalDocumentType {
  const type = Array.isArray(value) ? value[0] : value;
  return type === 'service' || type === 'privacy' || type === 'location';
}

export default function TermsDetailScreen() {
  const { language } = useLanguage();
  const { bottomSafeInset, height, horizontalPadding, topSafeInset, width } = useResponsiveLayout();
  const params = useLocalSearchParams<{ document?: string | string[] }>();
  const documentType = isLegalDocumentType(params.document) ? (Array.isArray(params.document) ? params.document[0] : params.document) : null;
  const [document, setDocument] = useState<LegalDocument | null>(() => (documentType ? getCachedLegalDocument(documentType) : null));
  const [documents, setDocuments] = useState<LegalDocument[]>([]);
  const [isLoading, setIsLoading] = useState(documentType ? !document : true);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let isActive = true;
    const cachedDocument = documentType ? getCachedLegalDocument(documentType) : null;

    if (documentType) {
      setDocument(cachedDocument);
    } else {
      setDocuments([]);
    }
    setIsLoading(documentType ? !cachedDocument : true);
    setErrorMessage('');

    void fetchLegalDocuments()
      .then((response) => {
        if (!isActive) {
          return;
        }

        if (documentType) {
          setDocument(response.documents.find((item) => item.type === documentType) ?? null);
        } else {
          setDocuments(response.documents);
        }

        setErrorMessage('');
      })
      .catch(() => {
        if (isActive) {
          setErrorMessage('약관 내용을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
        }
      })
      .finally(() => {
        if (isActive) {
          setIsLoading(false);
        }
      });

    return () => {
      isActive = false;
    };
  }, [documentType, language]);

  const visibleDocuments = documentType ? (document ? [document] : []) : documents;
  const pageTitle = documentType ? document?.title ?? '약관' : '이용 약관';

  return (
    <View style={styles.container}>
      <Svg height={height} pointerEvents="none" preserveAspectRatio="none" style={StyleSheet.absoluteFill} width={width}>
        <Defs>
          <LinearGradient id="terms-detail-background" x1="0" x2="0" y1="0" y2="1">
            <Stop offset="0" stopColor={Brand[200]} stopOpacity="0.7" />
            <Stop offset="0.24" stopColor={Brand[200]} stopOpacity="0.32" />
            <Stop offset="0.56" stopColor="#FFFFFF" stopOpacity="0" />
          </LinearGradient>
        </Defs>
        <Rect fill="url(#terms-detail-background)" height={height} width={width} />
      </Svg>
      <ScrollView
        bounces={false}
        contentContainerStyle={{ paddingBottom: bottomSafeInset + Spacing.termsBottom, paddingHorizontal: horizontalPadding, paddingTop: topSafeInset + Spacing.xxl }}
        showsVerticalScrollIndicator={false}>
        <TopBar onBack={() => router.back()} title="" />

        <AppText localize={false} variant="heading" style={styles.title}>{pageTitle}</AppText>

        {isLoading ? (
          <View style={styles.loadingState}>
            <ActivityIndicator color={Brand[400]} />
            <AppText localize={false} variant="text" style={styles.loadingText}>약관 내용을 불러오는 중입니다.</AppText>
          </View>
        ) : errorMessage && visibleDocuments.length === 0 ? (
          <AppText localize={false} variant="body" style={styles.errorText}>{errorMessage}</AppText>
        ) : (
          visibleDocuments.map((item, index) => (
            <View key={`${item.type}-${item.version}`} style={styles.documentSection}>
              {!documentType ? <AppText localize={false} variant="subtitle" style={styles.documentTitle}>{item.title}</AppText> : null}
              <AppText localize={false} variant="body" style={styles.content}>{item.content}</AppText>
              {!documentType && index < visibleDocuments.length - 1 ? <View style={styles.documentDivider} /> : null}
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  title: {
    color: '#10161F',
    lineHeight: LineHeight.termsTitle,
    letterSpacing: LetterSpacing.compact,
    marginBottom: Spacing.lg,
    marginTop: Spacing[39],
  },
  content: {
    color: '#9EA5A9',
    marginTop: Spacing.md,
  },
  documentSection: {
    paddingTop: Spacing[2],
  },
  documentTitle: {
    color: '#10161F',
    fontWeight: FontWeight.semiBold,
    lineHeight: LineHeight.sheetTitle,
    marginTop: Spacing[22],
  },
  documentDivider: {
    backgroundColor: '#E7ECEE',
    height: Size.divider,
    marginTop: Spacing[30],
  },
  loadingState: {
    alignItems: 'center',
    paddingTop: Spacing.termsLoadingTop,
  },
  loadingText: {
    color: '#9EA5A9',
    marginTop: Spacing[14],
  },
  errorText: {
    color: '#8A9194',
    marginTop: Spacing.xxl,
  },
});
