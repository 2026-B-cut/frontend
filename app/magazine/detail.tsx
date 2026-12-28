import { useFocusEffect } from '@react-navigation/native';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useCallback, useState } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, View } from 'react-native';

import { Brand } from '@/constants/design';
import { GuardedPressable as Pressable } from '@/components/guarded-pressable';
import { LocalizedText as Text } from '@/components/localized-text';
import { TopBar } from '@/components/top-bar';

import { useResponsiveLayout } from '@/hooks/use-responsive-layout';
import {
  createMagazine,
  getMagazine,
  getMagazineCandidates,
  MagazineApiError,
  type MagazineCandidate,
} from '@/lib/magazine-api';

function getParamValue(value: string | string[] | undefined) {
  return Array.isArray(value) ? value[0] : value;
}

export default function MagazineDetailScreen() {
  const params = useLocalSearchParams<{ scheduleId?: string | string[] }>();
  const scheduleId = getParamValue(params.scheduleId);
  const { bottomSafeInset, horizontalPadding, topInset } = useResponsiveLayout();
  const [imageUrls, setImageUrls] = useState<string[]>([]);
  const [candidates, setCandidates] = useState<MagazineCandidate[]>([]);
  const [maxSelectable, setMaxSelectable] = useState(0);
  const [selectionRequired, setSelectionRequired] = useState(false);
  const [selectedMissionIds, setSelectedMissionIds] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isCreating, setIsCreating] = useState(false);
  const [message, setMessage] = useState('');

  const loadMagazine = useCallback(async () => {
    setIsLoading(true);
    setMessage('');
    setCandidates([]);
    setSelectedMissionIds([]);

    if (!scheduleId) {
      setImageUrls([]);
      setMessage('매거진 일정 정보가 없습니다.');
      setIsLoading(false);
      return;
    }

    try {
      const magazine = await getMagazine(scheduleId);
      setImageUrls(magazine.imageUrls);

      if (magazine.imageUrls.length === 0) {
        setMessage('표시할 매거진 이미지가 없습니다.');
      }
      setIsLoading(false);
      return;
    } catch (error) {
      if (!(error instanceof MagazineApiError) || error.status !== 404) {
        setImageUrls([]);
        setMessage(error instanceof Error ? error.message : '매거진을 불러오지 못했어요.');
        setIsLoading(false);
        return;
      }
    }

    try {
      const available = await getMagazineCandidates(scheduleId);
      setCandidates(available.candidates);
      setMaxSelectable(available.maxSelectable);
      setSelectionRequired(available.selectionRequired);

      if (available.candidates.length === 0) {
        setImageUrls([]);
        setMessage('매거진에 넣을 수 있는 완료 미션 사진이 아직 없어요.');
        return;
      }

      if (!available.selectionRequired) {
        setIsCreating(true);
        const magazine = await createMagazine(scheduleId);
        setImageUrls(magazine.imageUrls);

        if (magazine.imageUrls.length === 0) {
          setMessage('생성된 매거진 이미지가 없습니다.');
        }
      } else {
        setImageUrls([]);
        setMessage('매거진에 넣을 미션을 선택해주세요.');
      }
    } catch (error) {
      setImageUrls([]);
      setMessage(error instanceof Error ? error.message : '매거진을 생성하지 못했어요.');
    } finally {
      setIsCreating(false);
      setIsLoading(false);
    }
  }, [scheduleId]);

  useFocusEffect(
    useCallback(() => {
      void loadMagazine();
    }, [loadMagazine]),
  );

  const toggleMission = (missionId: string) => {
    setSelectedMissionIds((current) => {
      if (current.includes(missionId)) {
        return current.filter((id) => id !== missionId);
      }

      if (current.length >= maxSelectable) {
        return current;
      }

      return [...current, missionId];
    });
  };

  const handleCreateSelectedMagazine = async () => {
    if (!scheduleId || selectedMissionIds.length === 0 || isCreating) {
      return;
    }

    setIsCreating(true);
    setMessage('');

    try {
      const magazine = await createMagazine(scheduleId, { scheduleMissionIds: selectedMissionIds });
      setCandidates([]);
      setImageUrls(magazine.imageUrls);
      setMessage(magazine.imageUrls.length > 0 ? '' : '생성된 매거진 이미지가 없습니다.');
    } catch (error) {
      setMessage(error instanceof Error ? error.message : '매거진을 생성하지 못했어요.');
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{ flexGrow: 1, paddingBottom: bottomSafeInset + 96, paddingTop: topInset }}
        removeClippedSubviews={false}
        showsVerticalScrollIndicator={false}>
        <View style={{ marginBottom: 0, paddingHorizontal: horizontalPadding }}>
          <TopBar onBack={() => router.back()} title="매거진" />
        </View>

        {isLoading || isCreating ? (
          <View style={styles.centerState}>
            <ActivityIndicator color={Brand[500]} />
            <Text style={styles.message}>{isCreating ? '매거진을 만들고 있어요.' : '매거진을 불러오는 중이에요.'}</Text>
          </View>
        ) : imageUrls.length > 0 ? (
          imageUrls.map((imageUrl, index) => (
            <Image
              key={imageUrl + '-' + index}
              contentFit="contain"
              source={{ uri: imageUrl }}
              style={styles.magazineImage}
            />
          ))
        ) : candidates.length > 0 && selectionRequired ? (
          <View style={[styles.selectionContent, { paddingBottom: bottomSafeInset + 32, paddingHorizontal: horizontalPadding }]}>
            <Text style={styles.selectionTitle}>매거진에 넣을 미션을 선택해주세요</Text>
            <Text style={styles.selectionSubtitle}>최대 {maxSelectable}개까지 선택할 수 있어요.</Text>
            {candidates.map((candidate) => {
              const isSelected = selectedMissionIds.includes(candidate.scheduleMissionId);

              return (
                <Pressable
                  key={candidate.scheduleMissionId}
                  onPress={() => toggleMission(candidate.scheduleMissionId)}
                  style={[styles.candidateCard, isSelected && styles.selectedCandidateCard]}>
                  {candidate.photoUrl ? <Image contentFit="cover" source={{ uri: candidate.photoUrl }} style={styles.candidatePhoto} /> : null}
                  <View style={styles.candidateCopy}>
                    <Text style={styles.candidateTitle}>{candidate.title}</Text>
                    {candidate.placeLabel ? <Text style={styles.candidateMeta}>{candidate.placeLabel}</Text> : null}
                  </View>
                  <View style={[styles.check, isSelected && styles.selectedCheck]}>
                    {isSelected ? <Text style={styles.checkText}>✓</Text> : null}
                  </View>
                </Pressable>
              );
            })}
            <Pressable
              disabled={selectedMissionIds.length === 0}
              onPress={handleCreateSelectedMagazine}
              style={[styles.createButton, selectedMissionIds.length === 0 && styles.disabledCreateButton]}>
              <Text style={styles.createButtonText}>{selectedMissionIds.length}개 미션으로 매거진 만들기</Text>
            </Pressable>
          </View>
        ) : (
          <View style={styles.centerState}>
            <Text style={styles.message}>{message}</Text>
          </View>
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
  centerState: {
    alignItems: 'center',
    flex: 1,
    gap: 12,
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  message: {
    color: '#6E767B',
    fontSize: 15,
    textAlign: 'center',
  },
  magazineImage: {
    aspectRatio: 360 / 2112,
    width: '100%',
  },
  selectionContent: {
    paddingTop: 36,
  },
  selectionTitle: {
    color: '#252B30',
    fontSize: 16,
    fontWeight: '600',
  },
  selectionSubtitle: {
    color: '#6E767B',
    fontSize: 12,
    marginBottom: 16,
    marginTop: 6,
  },
  candidateCard: {
    alignItems: 'center',
    borderColor: '#E2E7E9',
    borderRadius: 16,
    borderWidth: 1,
    flexDirection: 'row',
    gap: 12,
    marginBottom: 10,
    minHeight: 76,
    padding: 10,
  },
  selectedCandidateCard: {
    backgroundColor: Brand[50],
    borderColor: Brand[500],
  },
  candidatePhoto: {
    borderRadius: 10,
    height: 56,
    width: 56,
  },
  candidateCopy: {
    flex: 1,
  },
  candidateTitle: {
    color: '#252B30',
    fontSize: 15,
    fontWeight: '600',
  },
  candidateMeta: {
    color: '#8A9194',
    fontSize: 12,
    marginTop: 4,
  },
  check: {
    alignItems: 'center',
    borderColor: '#B8C2C6',
    borderRadius: 999,
    borderWidth: 1,
    height: 24,
    justifyContent: 'center',
    width: 24,
  },
  selectedCheck: {
    backgroundColor: Brand[500],
    borderColor: Brand[500],
  },
  checkText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  createButton: {
    alignItems: 'center',
    backgroundColor: Brand[500],
    borderRadius: 999,
    marginTop: 20,
    paddingVertical: 16,
  },
  disabledCreateButton: {
    backgroundColor: '#B8C2C6',
  },
  createButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '500',
  },
});
