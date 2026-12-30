// 관광지 검색 화면의 검색 전, 입력 중, 검색 후 상태를 조립합니다.
import {
  Brand,
  IconSize,
  Spacing,
} from '@/constants/design';
import { AppText } from '@/components/ui/app-text';
import { AppTextInput } from '@/components/ui/app-text-input';
import { useLanguage } from '@/hooks/use-language';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';
import {
  getRecentTourismSearches,
  getRecommendedTourismKeywords,
  prefetchTourismPlaceDetails,
  TourismSearchApiError,
  normalizeTourismPlaceImageUrl,
  searchTourismPlaces,
  type TourismPlaceSearchItem,
} from '@/lib/tourism-api';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Keyboard, FlatList, Pressable, TextInput as NativeTextInput, View } from 'react-native';
import { translateText } from '@/lib/language';

import { useSearch } from './hooks/use-search';
import { styles } from './styles';

const fallbackRecommendedSearches = ['부산 맛집 투어', '커플 여행코스', '가족과 함께', '아이들이 좋아하는', '바다 근처'];

function getLocation(place: TourismPlaceSearchItem) {
  return place.address || place.detail_address || '부산';
}

function getImageUrl(place: TourismPlaceSearchItem) {
  return normalizeTourismPlaceImageUrl(place.image_url || place.thumbnail_url);
}

function isAbortError(error: unknown) {
  return error instanceof Error && error.name === 'AbortError';
}

function TourismResultCard({ place, onPress }: { place: TourismPlaceSearchItem; onPress: (place: TourismPlaceSearchItem) => void }) {
  const imageUrl = getImageUrl(place);

  return (
    <Pressable onPress={() => onPress(place)} style={styles.resultCard}>
      <View style={styles.resultHeader}>
        <View style={styles.resultHeading}>
          <AppText variant="header" style={styles.resultTitle}>{place.title}</AppText>
          <AppText variant="sectionTitle" style={styles.resultLocation}>{getLocation(place)}</AppText>
        </View>
        {imageUrl ? <Image cachePolicy="memory-disk" contentFit="cover" source={{ uri: imageUrl }} style={styles.resultImage} /> : <View style={styles.resultImagePlaceholder} />}
      </View>

      <AppText variant="label" style={styles.resultDescription}>
        {place.detail_address || '부산 지역의 관광 정보를 확인해보세요.'}
      </AppText>

      <View style={styles.resultTags}>
        <View style={styles.resultTag}>
          <MaterialCommunityIcons color={Brand[500]} name="map-marker-outline" size={IconSize.metadata} />
          <AppText variant="label" style={styles.resultTagText}>부산 관광지</AppText>
        </View>
        <View style={styles.resultTag}>
          <MaterialCommunityIcons color={Brand[500]} name="paw" size={IconSize.metadata} />
          <AppText variant="label" style={styles.resultTagText}>상세 정보</AppText>
        </View>
        <Feather color={Brand[600]} name="arrow-right" size={IconSize.sm} />
      </View>
    </Pressable>
  );
}

export default function SearchScreen() {
  const { topSafeInset } = useResponsiveLayout();
  const { language } = useLanguage();
  const inputRef = useRef<NativeTextInput>(null);
  const requestIdRef = useRef(0);
  const [results, setResults] = useState<TourismPlaceSearchItem[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [page, setPage] = useState(1);
  const [isSearching, setIsSearching] = useState(false);
  const [isLoadingMore, setIsLoadingMore] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const {
    query,
    recentSearches,
    setQuery,
    addRecentSearch,
    clearSearch,
    removeRecentSearch,
    clearRecentSearches,
    replaceRecentSearches,
  } = useSearch();
  const [recommendedSearches, setRecommendedSearches] = useState(fallbackRecommendedSearches);
  const hasQuery = Boolean(query.trim());
  const hasMoreResults = results.length < totalCount;

  useEffect(() => {
    const controller = new AbortController();

    void getRecentTourismSearches(controller.signal)
      .then((response) => replaceRecentSearches(response.items.map((item) => item.keyword)))
      .catch((error: unknown) => {
        if (!isAbortError(error)) {
          // The local search history remains available when the server history cannot be read.
        }
      });

    void getRecommendedTourismKeywords(controller.signal)
      .then((response) => {
        if (response.keywords.length > 0) {
          setRecommendedSearches(response.keywords);
        }
      })
      .catch((error: unknown) => {
        if (!isAbortError(error)) {
          // Keep the fallback recommendations when the server recommendations cannot be read.
        }
      });

    return () => controller.abort();
  }, [language, replaceRecentSearches]);

  useEffect(() => {
    const keyword = query.trim();
    const requestId = requestIdRef.current + 1;
    requestIdRef.current = requestId;
    const controller = new AbortController();

    if (!keyword) {
      setResults([]);
      setTotalCount(0);
      setPage(1);
      setHasSearched(false);
      setIsSearching(false);
      setErrorMessage(null);
      return () => controller.abort();
    }

    setResults([]);
    setTotalCount(0);
    setPage(1);
    setHasSearched(false);
    setErrorMessage(null);
    setIsSearching(true);

    const timeoutId = setTimeout(() => {
      void searchTourismPlaces(keyword, 1, 20, controller.signal)
        .then((response) => {
          if (requestIdRef.current !== requestId) {
            return;
          }

          setResults(response.items);
          setTotalCount(response.total_count);
          setPage(response.page);
          setHasSearched(true);
          addRecentSearch(keyword);
          void prefetchTourismPlaceDetails(response.items.map((item) => item.content_id));
        })
        .catch((error: unknown) => {
          if (requestIdRef.current !== requestId || isAbortError(error)) {
            return;
          }

          setHasSearched(true);
          setErrorMessage(error instanceof TourismSearchApiError ? error.message : '관광지 검색에 실패했어요.');
        })
        .finally(() => {
          if (requestIdRef.current === requestId) {
            setIsSearching(false);
          }
        });
    }, 400);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [addRecentSearch, language, query]);

  const loadMoreResults = () => {
    if (!hasSearched || isSearching || isLoadingMore || !hasMoreResults || !query.trim()) {
      return;
    }

    const nextPage = page + 1;
    setIsLoadingMore(true);

    void searchTourismPlaces(query, nextPage, 20)
      .then((response) => {
        setResults((current) => [...current, ...response.items]);
        setTotalCount(response.total_count);
        setPage(response.page);
        void prefetchTourismPlaceDetails(response.items.map((item) => item.content_id));
      })
      .catch((error: unknown) => {
        setErrorMessage(error instanceof TourismSearchApiError ? error.message : '관광지 검색에 실패했어요.');
      })
      .finally(() => {
        setIsLoadingMore(false);
      });
  };

  const selectSearch = (value: string) => {
    setQuery(value);
    inputRef.current?.focus();
  };

  const openPlaceDetail = (place: TourismPlaceSearchItem) => {
    void prefetchTourismPlaceDetails([place.content_id]);
    router.push({
      pathname: '/search-detail',
      params: {
        address: place.address ?? place.detail_address ?? '',
        contentId: place.content_id,
        title: place.title,
      },
    } as never);
  };

  const showResults = hasQuery && hasSearched && !isSearching;

  return (
    <View style={[styles.container, { paddingTop: topSafeInset + Spacing.contentTop }]}>
      <AppText variant="header" style={styles.title}>관광지 검색</AppText>

      <View style={styles.searchField}>
        <Feather color="#8A9194" name="search" size={IconSize.lg} />
        <AppTextInput
          ref={inputRef}
          maxLength={100}
          onChangeText={setQuery}
          onSubmitEditing={Keyboard.dismiss}
          placeholder="관광지를 검색해주세요..."
          placeholderTextColor="#8A9194"
          returnKeyType="search"
          style={styles.input}
          value={query}
        />
        {hasQuery ? (
          <Pressable accessibilityLabel={translateText('검색어 지우기')} hitSlop={10} onPress={clearSearch} style={styles.clearButton}>
            <Feather color="#FFFFFF" name="x" size={IconSize.xs} />
          </Pressable>
        ) : null}
      </View>

      {showResults ? (
        <FlatList
          contentContainerStyle={styles.resultsContent}
          data={results}
          keyExtractor={(item) => item.content_id}
          ListEmptyComponent={errorMessage ? <AppText variant="label" style={styles.searchMessage}>{errorMessage}</AppText> : <AppText variant="label" style={styles.searchMessage}>검색 결과가 없습니다.</AppText>}
          ListFooterComponent={isLoadingMore ? <ActivityIndicator color={Brand[400]} style={styles.loadingMore} /> : null}
          onEndReached={loadMoreResults}
          onEndReachedThreshold={0.6}
          renderItem={({ item }) => <TourismResultCard onPress={openPlaceDetail} place={item} />}
          showsVerticalScrollIndicator={false}
        />
      ) : hasQuery && isSearching ? (
        <View style={styles.loadingState}>
          <ActivityIndicator color={Brand[400]} size="small" />
        </View>
      ) : hasQuery && hasSearched && errorMessage ? (
        <View style={styles.errorState}>
          <AppText variant="label" style={styles.searchMessage}>{errorMessage}</AppText>
        </View>
      ) : (
        <FlatList
          contentContainerStyle={styles.content}
          data={[]}
          keyboardShouldPersistTaps="handled"
          ListHeaderComponent={(
            <>
              <View style={styles.recentHeader}>
                <AppText variant="sectionTitle" style={styles.sectionTitle}>최근 검색어</AppText>
                {recentSearches.length > 0 ? (
                  <Pressable onPress={clearRecentSearches}>
                    <AppText variant="label" style={styles.deleteAll}>전체 삭제</AppText>
                  </Pressable>
                ) : null}
              </View>

              {recentSearches.length > 0 ? (
                <View style={styles.chipList}>
                  {recentSearches.map((item) => (
                    <View key={item} style={styles.recentChip}>
                      <Pressable onPress={() => selectSearch(item)} style={styles.recentChipPressable}>
                        <AppText variant="label" style={styles.recentChipText}>{item}</AppText>
                      </Pressable>
                      <Pressable accessibilityLabel={translateText(`${item} 검색어 삭제`)} hitSlop={8} onPress={() => removeRecentSearch(item)}>
                        <Feather color="#8A9194" name="x" size={IconSize.xs} />
                      </Pressable>
                    </View>
                  ))}
                </View>
              ) : (
                <AppText variant="label" style={styles.emptyRecent}>최근 검색어가 없습니다</AppText>
              )}

              <AppText variant="sectionTitle" style={[styles.sectionTitle, styles.recommendedTitle]}>추천 검색어</AppText>
              <View style={styles.chipList}>
                {recommendedSearches.map((item) => (
                  <Pressable key={item} onPress={() => selectSearch(item)} style={styles.recommendedChip}>
                    <AppText variant="label" style={styles.recommendedChipText}>{item}</AppText>
                  </Pressable>
                ))}
              </View>
            </>
          )}
          renderItem={() => null}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
  );
}
