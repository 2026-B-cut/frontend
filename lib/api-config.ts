const defaultApiBaseUrl = 'https://api.zzigkka.app';
const legacyApiOrigin = /^(?:https?:)?\/\/jjigeukka\.kro\.kr(?::(?:80|443))?(?=[/?#]|$)/i;
const configuredApiBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim().replace(/\/+$/, '');

// 이전 배포 환경에 남은 주소는 무시하되 로컬 개발 서버 설정은 유지합니다.
export const API_BASE_URL = configuredApiBaseUrl && !legacyApiOrigin.test(configuredApiBaseUrl)
  ? configuredApiBaseUrl
  : defaultApiBaseUrl;
export const WS_BASE_URL = API_BASE_URL.replace(/^http/i, 'ws');

// 기존 응답과 캐시에 저장된 절대 주소도 처리합니다. 외부 CDN과 기기 파일은 그대로 둡니다.
export function resolveApiAssetUrl(path: string | null | undefined) {
  const value = path?.trim();
  if (!value) return null;
  if (legacyApiOrigin.test(value)) return value.replace(legacyApiOrigin, API_BASE_URL);
  if (value.startsWith('//')) return `https:${value}`;
  if (/^[a-z][a-z\d+.-]*:/i.test(value)) return value;
  return `${API_BASE_URL}/${value.replace(/^\//, '')}`;
}
