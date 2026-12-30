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
| 전체 검사 | `npm run check` |
| 타입 검사 | `npm run typecheck` |
| 코드 검사 | `npm run lint` |
| 이미지 경로와 SVG 색상 검사 | `npm run check:assets` |
| 자동 테스트 | `npm test` |

## 개발 규칙과 검증

[AGENTS.md](AGENTS.md)에 화면 구성, 디자인 토큰, API 처리, 검증과 커밋 기준을 정리했습니다. Claude Code도 `CLAUDE.md`를 통해 같은 문서를 읽습니다.

코드 변경 후 프로젝트 루트에서 `npm run check`를 실행합니다. 검증에 사용한 환경은 Node.js 22.19.0과 npm 11.20.0입니다. 검사 스크립트는 TypeScript로 작성된 색상 정의를 Node에서 직접 읽습니다.

- `bcut/design-tokens`는 UI 코드의 고정 스타일과 브랜드 색상 직접 입력을 검사합니다. 예를 들어 `padding: 16`은 용도에 따라 `Spacing.cardPadding` 또는 `Spacing.md`를 사용합니다.
- `bcut/ui-boundaries`는 React Native 기본 텍스트의 직접 렌더링, 이미지 경로와 서버 주소의 직접 입력, 화면에서의 `fetch` 및 `new WebSocket` 호출을 검사합니다.
- `check:assets`는 이미지 경로의 대소문자와 SVG의 `data-brand` 색상을 확인합니다. 색상 변경이 의도된 경우 `npm run colors:sync`로 동기화한 뒤 변경 내역을 확인합니다.
- 전체 검사는 파일을 자동 수정하거나 커밋하지 않습니다. 화면 배치와 실기기 동작은 별도로 확인합니다.

## 주요 폴더

- `app/`에서 화면 경로를 관리하고 `features/`에 기능별 화면과 로직을 둡니다.
- `components/`와 `hooks/`에는 여러 화면에서 공유하는 코드를 둡니다.
- `lib/`에서 API, 인증, 저장소와 알림을 관리합니다.
- `constants/design/`에서 색상, 글자, 여백, 모서리, 크기와 이미지를 관리합니다. [이미지 관리 방법](assets/README.md)을 참고하세요.
- `compat/decode-uri-component/`는 Expo Router의 URL 처리를 위한 로컬 의존성입니다. `npm ci`에 필요합니다.
- Expo SDK 54의 파일 변경 감지를 위해 Metro는 `@expo/metro`가 지정한 버전을 사용합니다. `compat/image-size/`는 Metro 0.83.3에서 `image-size` 2를 쓰기 위한 로컬 의존성입니다.
