# B-Cut 프론트엔드

Expo SDK 54와 React Native 기반의 `ver2` 작업 폴더입니다.

## 개발 환경

새로 내려받은 경우 `.env.local.example`을 `.env.local`로 복사하고 카카오 네이티브 앱 키와 초대 템플릿 ID를 입력합니다. 기존 `.env`가 있으면 그대로 사용할 수 있습니다.

카카오 키가 없으면 로그인과 공유 링크의 네이티브 설정이 생략됩니다. EAS 빌드 환경에도 예시 파일의 변수들을 설정하세요. `EXPO_PUBLIC_` 값은 앱에서 확인할 수 있으므로 서버 비밀키를 넣지 마세요.

처음 설치하거나 잠금 파일이 변경되면 프로젝트 루트에서 `npm ci`를 실행합니다.

| 작업 | 명령어 |
| --- | --- |
| Android 개발용 앱 빌드 및 설치 | `npm run android` |
| 설치된 개발용 앱으로 연결 | `npx expo start --dev-client` |
| 웹 실행 | `npm run web` |
| 타입 검사 | `npx tsc --noEmit` |
| 코드 검사 | `npm run lint` |

## 주요 폴더

- `app/`에서 화면 경로를 관리하고 `features/`에 기능별 화면과 로직을 둡니다.
- `components/`와 `hooks/`에는 여러 화면에서 공유하는 코드를 둡니다.
- `lib/`에서 API, 인증, 저장소와 알림을 관리합니다.
- `constants/design/`에서 색상, 글자, 여백, 모서리, 크기와 이미지를 관리합니다. [이미지 관리 방법](assets/README.md)을 참고하세요.
- `compat/decode-uri-component/`는 Expo Router의 URL 처리를 위한 로컬 의존성입니다. `npm ci`에 필요합니다.
