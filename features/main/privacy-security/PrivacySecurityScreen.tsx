import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Camera } from 'expo-camera';
import * as Location from 'expo-location';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import {
  Alert,
  Linking,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import {
  Brand,
  IconSize,
  Radius,
  Size,
  Spacing,
  Typography,
} from '@/constants/design';
import { AppText } from '@/components/ui/app-text';
import { ScalePressable } from '@/components/scale-pressable';
import { TopBar } from '@/components/top-bar';
import { useResponsiveLayout } from '@/hooks/use-responsive-layout';
import { fetchLegalDocuments, type LegalDocument, type LegalDocumentType } from '@/lib/auth-api';
import { translateText } from '@/lib/language';

type PermissionKey = 'location' | 'camera';

type PermissionState = {
  canAskAgain: boolean;
  granted: boolean;
};

type PermissionResponseLike = PermissionState;

const defaultPermissionState: Record<PermissionKey, PermissionState> = {
  camera: { canAskAgain: true, granted: false },
  location: { canAskAgain: true, granted: false },
};

const permissionItems: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  key: PermissionKey;
  label: string;
  reason: string;
}[] = [
  {
    icon: 'map-marker-outline',
    key: 'location',
    label: '위치',
    reason: '여행 위치 기록과 주변 장소 추천을 위해 사용합니다.',
  },
  {
    icon: 'camera-outline',
    key: 'camera',
    label: '카메라',
    reason: '미션 사진을 촬영하기 위해 사용합니다.',
  },
];

const policyTitles: Record<LegalDocumentType, string> = {
  location: '위치기반서비스 이용약관',
  privacy: '개인정보처리방침',
  service: '서비스 이용약관',
};

/*
const dataItems: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  label: string;
  message: string;
}[] = [
  {
    icon: 'file-account-outline',
    label: '내 개인정보 열람',
    message: '개인정보 열람 요청 기능은 서버 API 연결 후 사용할 수 있습니다.',
  },
  {
    icon: 'text-box-remove-outline',
    label: '동의 철회',
    message: '동의 철회 기능은 서버 API 연결 후 사용할 수 있습니다.',
  },
];
*/

export default function PrivacySecurityScreen() {
  const { bottomActionInset, contentMaxWidth, horizontalPadding, topInset } = useResponsiveLayout();
  const [documents, setDocuments] = useState<LegalDocument[]>([]);
  const [documentsError, setDocumentsError] = useState('');
  const [isLoadingDocuments, setIsLoadingDocuments] = useState(true);
  const [permissions, setPermissions] = useState(defaultPermissionState);
  const [loadingPermission, setLoadingPermission] = useState<PermissionKey | null>(null);

  const loadPermissions = useCallback(async () => {
    try {
      const [location, camera] = await Promise.all([
        getLocationPermission(),
        getCameraPermission(),
      ]);

      setPermissions({ camera, location });
    } catch {
      // 권한 상태를 읽을 수 없는 환경에서는 기본값을 유지합니다.
    }
  }, []);

  const loadDocuments = useCallback(async () => {
    setIsLoadingDocuments(true);

    try {
      const response = await fetchLegalDocuments();
      setDocuments(response.documents);
      setDocumentsError('');
    } catch {
      setDocumentsError('약관을 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.');
    } finally {
      setIsLoadingDocuments(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      void loadPermissions();
      void loadDocuments();
    }, [loadDocuments, loadPermissions]),
  );

  const openSystemSettings = () => {
    void Linking.openSettings().catch(() => {
      Alert.alert(translateText('설정 열기 실패'), translateText('휴대폰 설정에서 앱 권한을 직접 변경해 주세요.'));
    });
  };

  const requestPermission = async (key: PermissionKey) => {
    setLoadingPermission(key);

    try {
      const current = permissions[key];

      if (!current.canAskAgain && !current.granted) {
        Alert.alert(translateText('권한이 필요합니다'), translateText('권한을 변경하려면 휴대폰 설정에서 허용해 주세요.'), [
          { text: translateText('취소'), style: 'cancel' },
          { text: translateText('설정 열기'), onPress: openSystemSettings },
        ]);
        return;
      }

      const next = await askForPermission(key);
      setPermissions((previous) => ({ ...previous, [key]: next }));
    } catch {
      Alert.alert(translateText('권한 요청 실패'), translateText('잠시 후 다시 시도해 주세요.'));
    } finally {
      setLoadingPermission(null);
    }
  };

  const handlePermissionToggle = (key: PermissionKey, enabled: boolean) => {
    if (enabled) {
      void requestPermission(key);
      return;
    }

    Alert.alert(translateText('권한 관리'), translateText('권한을 끄려면 휴대폰 설정에서 변경해 주세요.'), [
      { text: translateText('취소'), style: 'cancel' },
      { text: translateText('설정 열기'), onPress: openSystemSettings },
    ]);
  };

  /*
  const showDataActionInfo = (label: string, message: string) => {
    Alert.alert(translateText(label), translateText(message), [{ text: translateText('확인') }]);
  };
  */

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={{ paddingBottom: bottomActionInset + Spacing.scrollBottom, paddingHorizontal: horizontalPadding, paddingTop: topInset }}
        showsVerticalScrollIndicator={false}>
        <View style={[styles.inner, { maxWidth: contentMaxWidth }]}>
          <TopBar onBack={() => router.back()} title="개인정보 / 보안" />

          <View style={styles.body}>
            <AppText variant="sectionLabel" style={styles.sectionTitle}>약관 및 정책</AppText>
            <View style={styles.settingCard}>
            {isLoadingDocuments ? (
              <AppText variant="helper" style={styles.helperText}>약관을 불러오는 중입니다.</AppText>
            ) : documentsError ? (
              <AppText variant="helper" style={styles.helperText}>{documentsError}</AppText>
            ) : (
              documents.map((document) => (
                <PolicyRow
                  document={document}
                  key={`${document.type}-${document.version}`}
                  onPress={() => router.push({ pathname: '/terms-detail', params: { document: document.type } })}
                />
              ))
            )}
            </View>

            <AppText variant="sectionLabel" style={styles.sectionTitle}>앱 권한</AppText>
            <View style={styles.settingCard}>
              {permissionItems.map((item) => (
                <PermissionRow
                  icon={item.icon}
                  isLoading={loadingPermission === item.key}
                  isGranted={permissions[item.key].granted}
                  key={item.key}
                  label={item.label}
                  reason={item.reason}
                  onToggle={(enabled) => handlePermissionToggle(item.key, enabled)}
                />
              ))}
            </View>

            {/*
            <AppText variant="sectionLabel" style={styles.sectionTitle}>내 데이터 관리</AppText>
            <View style={styles.settingCard}>
              {dataItems.map((item) => (
                <ActionRow
                  icon={item.icon}
                  key={item.label}
                  label={item.label}
                  onPress={() => showDataActionInfo(item.label, item.message)}
                />
              ))}
            </View>
            */}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function PolicyRow({ document, onPress }: { document: LegalDocument; onPress: () => void }) {
  return (
    <ScalePressable accessibilityRole="button" onPress={onPress} pressedScale={0.98} style={styles.settingRow}>
      <View style={styles.settingIconWrap}>
        <MaterialCommunityIcons color="#10161F" name="file-document-outline" size={IconSize.menu} />
      </View>
      <View style={styles.settingTextGroup}>
        <AppText variant="listLabel" style={styles.settingLabel}>{policyTitles[document.type]}</AppText>
      </View>
      <MaterialCommunityIcons color="#8A9194" name="chevron-right" size={IconSize.setting} />
    </ScalePressable>
  );
}

function PermissionRow({
  icon,
  isLoading,
  isGranted,
  label,
  reason,
  onToggle,
}: {
  icon: keyof typeof MaterialCommunityIcons.glyphMap;
  isLoading: boolean;
  isGranted: boolean;
  label: string;
  reason: string;
  onToggle: (enabled: boolean) => void;
}) {
  return (
    <View style={styles.settingRow}>
      <View style={styles.settingIconWrap}>
        <MaterialCommunityIcons color="#10161F" name={icon} size={IconSize.menu} />
      </View>
      <View style={styles.settingTextGroup}>
        <AppText variant="listLabel" style={styles.settingLabel}>{label}</AppText>
        <AppText variant="helper" style={styles.settingDescription}>{reason}</AppText>
      </View>
      <PermissionToggle disabled={isLoading} onToggle={() => onToggle(!isGranted)} value={isGranted} />
    </View>
  );
}

/*
function ActionRow({ icon, label, onPress }: { icon: keyof typeof MaterialCommunityIcons.glyphMap; label: string; onPress: () => void }) {
  return (
    <ScalePressable accessibilityRole="button" onPress={onPress} pressedScale={0.98} style={styles.settingRow}>
      <View style={styles.settingIconWrap}>
        <MaterialCommunityIcons color="#10161F" name={icon} size={25} />
      </View>
      <View style={styles.settingTextGroup}>
        <AppText variant="listLabel" style={styles.settingLabel}>{label}</AppText>
      </View>
      <MaterialCommunityIcons color="#8A9194" name="chevron-right" size={26} />
    </ScalePressable>
  );
}
*/

function PermissionToggle({ disabled = false, onToggle, value }: { disabled?: boolean; onToggle: () => void; value: boolean }) {
  const toggle = (
    <View accessible={!onToggle} accessibilityRole="switch" accessibilityState={{ checked: value, disabled }} style={[styles.toggleGroup, disabled && styles.disabledToggle]}>
      <View style={[styles.toggle, value ? styles.toggleOn : styles.toggleOff]}>
        <View style={[styles.toggleThumb, value ? styles.toggleThumbOn : styles.toggleThumbOff]} />
      </View>
      <AppText variant="badge" style={[styles.toggleState, value ? styles.toggleStateOn : styles.toggleStateOff]}>{value ? '켜짐' : '꺼짐'}</AppText>
    </View>
  );

  return (
    <ScalePressable accessibilityRole="switch" accessibilityState={{ checked: value, disabled }} disabled={disabled} onPress={onToggle} pressedScale={0.96}>
      {toggle}
    </ScalePressable>
  );
}

async function getLocationPermission(): Promise<PermissionResponseLike> {
  const permission = await Location.getForegroundPermissionsAsync();
  return { canAskAgain: permission.canAskAgain, granted: permission.granted };
}

async function getCameraPermission(): Promise<PermissionResponseLike> {
  const permission = await Camera.getCameraPermissionsAsync();
  return { canAskAgain: permission.canAskAgain, granted: permission.granted };
}

async function askForPermission(key: PermissionKey): Promise<PermissionResponseLike> {
  if (key === 'location') {
    const permission = await Location.requestForegroundPermissionsAsync();
    return { canAskAgain: permission.canAskAgain, granted: permission.granted };
  }

  const permission = await Camera.requestCameraPermissionsAsync();
  return { canAskAgain: permission.canAskAgain, granted: permission.granted };
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    flex: 1,
  },
  inner: {
    width: '100%',
  },
  body: {
    paddingHorizontal: Spacing.xs,
  },
  header: {
    alignItems: 'center',
    flexDirection: 'row',
    height: Size.headerCompact,
    justifyContent: 'space-between',
  },
  backButton: {
    alignItems: 'flex-start',
    height: Size.touchTarget,
    justifyContent: 'center',
    width: Size.touchTarget,
  },
  headerTitle: {
    color: '#10161F',
    ...Typography.header,
  },
  headerSpacer: {
    width: Size.touchTarget,
  },
  sectionTitle: {
    color: '#53666D',
    marginBottom: Spacing.sectionTitleGap,
    marginTop: Spacing.sectionTop,
  },
  settingCard: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: Spacing.none,
  },
  settingRow: {
    alignItems: 'center',
    flexDirection: 'row',
    minHeight: Size.settingRowHeight,
    paddingVertical: Spacing[14],
  },
  settingIconWrap: {
    alignItems: 'center',
    height: Size.menuIconSlot,
    justifyContent: 'center',
    marginRight: Spacing.md,
    width: Size.menuIconSlot,
  },
  settingTextGroup: {
    flex: 1,
    minWidth: 0,
  },
  settingLabel: {
    color: '#10161F',
    flexShrink: 1,
  },
  settingDescription: {
    color: '#8A9194',
    marginTop: Spacing.xxs,
  },
  rowDivider: {
    borderBottomColor: '#E7ECEE',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  helperText: {
    color: '#8A9194',
    paddingVertical: Spacing[14],
  },
  toggleGroup: {
    alignItems: 'flex-end',
    marginLeft: Spacing[10],
  },
  disabledToggle: {
    opacity: 0.5,
  },
  toggle: {
    borderRadius: Radius.full,
    height: Size.toggleHeight,
    justifyContent: 'center',
    width: Size.toggleWidth,
  },
  toggleOn: {
    backgroundColor: Brand[400],
  },
  toggleOff: {
    backgroundColor: '#D9E4E7',
  },
  toggleThumb: {
    backgroundColor: '#FFFFFF',
    borderRadius: Radius.full,
    height: Size.toggleThumb,
    position: 'absolute',
    top: 3,
    width: Size.toggleThumb,
  },
  toggleThumbOn: {
    right: 3,
  },
  toggleThumbOff: {
    left: 3,
  },
  toggleState: {
    marginTop: Spacing[3],
  },
  toggleStateOn: {
    color: Brand[600],
  },
  toggleStateOff: {
    color: '#8A9194',
  },
});
