// 로그인 정보와 활동 정보를 보여주는 계정 관리 화면의 본문입니다.
import { ActivityIndicator, View } from 'react-native';

import { Brand } from '@/constants/design';
import { AppText } from '@/components/ui/app-text';

import { styles } from '../styles';

type ProfileAccountSummaryProps = {
  completedMissionCount: number;
  contentMaxWidth: number;
  createdAt: string;
  createdMagazineCount: number;
  email: string;
  horizontalPadding: number;
  isLoading: boolean;
  nickname: string;
  provider: string;
};

function formatJoinDate(value: string) {
  const match = value.match(/^(\d{4})-(\d{2})-(\d{2})/);

  return match ? `${match[1]}.${match[2]}.${match[3]}` : '-';
}

export function ProfileAccountSummary({
  completedMissionCount,
  contentMaxWidth,
  createdAt,
  createdMagazineCount,
  email,
  horizontalPadding,
  isLoading,
  nickname,
  provider,
}: ProfileAccountSummaryProps) {
  const isKakao = provider.toLowerCase().includes('kakao');
  const loginType = isKakao ? '카카오' : '이메일';
  const account = email || (isKakao ? '카카오 계정으로 연결됨' : '이메일 정보 없음');

  return (
    <View style={[styles.accountSummarySection, { paddingHorizontal: horizontalPadding }]}>
      {isLoading ? (
        <View style={styles.accountLoadingState}>
          <ActivityIndicator color={Brand[500]} />
          <AppText variant="message" style={styles.accountLoadingText}>계정 정보를 불러오는 중이에요.</AppText>
        </View>
      ) : null}
      {!isLoading ? (
        <>
          <View style={[styles.accountSection, { maxWidth: contentMaxWidth }]}>
            <AppText variant="sectionLabel" style={styles.accountSectionTitle}>로그인 정보</AppText>
            <View style={styles.accountCard}>
              <View style={styles.accountDetailRow}>
                <AppText variant="listLabel" style={styles.accountRowLabel}>로그인 방식</AppText>
                <AppText variant="sectionTitle" style={styles.accountRowValue}>{loginType}</AppText>
              </View>
              <View style={styles.accountDetailRow}>
                <AppText variant="listLabel" style={styles.accountRowLabel}>{isKakao ? '카카오 메일' : '이메일'}</AppText>
                <AppText variant="sectionTitle" numberOfLines={1} style={styles.accountRowValue}>{account}</AppText>
              </View>
            </View>
          </View>

          <View style={[styles.accountSection, { maxWidth: contentMaxWidth }]}>
            <AppText variant="sectionLabel" style={styles.accountSectionTitle}>계정 정보</AppText>
            <View style={styles.accountCard}>
              <View style={styles.accountDetailRow}>
                <AppText variant="listLabel" style={styles.accountRowLabel}>닉네임</AppText>
                <AppText variant="sectionTitle" numberOfLines={1} style={styles.accountRowValue}>{nickname}</AppText>
              </View>
              <View style={styles.accountDetailRow}>
                <AppText variant="listLabel" style={styles.accountRowLabel}>가입일</AppText>
                <AppText variant="sectionTitle" style={styles.accountRowValue}>{formatJoinDate(createdAt)}</AppText>
              </View>
            </View>
          </View>

          <View style={[styles.accountSection, { maxWidth: contentMaxWidth }]}>
            <AppText variant="sectionLabel" style={styles.accountSectionTitle}>내 활동</AppText>
            <View style={styles.accountCard}>
              <View style={styles.accountDetailRow}>
                <AppText variant="listLabel" style={styles.accountRowLabel}>완료 미션</AppText>
                <AppText variant="sectionTitle" style={styles.accountRowValue}>{completedMissionCount}개</AppText>
              </View>
              <View style={styles.accountDetailRow}>
                <AppText variant="listLabel" style={styles.accountRowLabel}>만든 매거진</AppText>
                <AppText variant="sectionTitle" style={styles.accountRowValue}>{createdMagazineCount}개</AppText>
              </View>
            </View>
          </View>
        </>
      ) : null}
    </View>
  );
}
