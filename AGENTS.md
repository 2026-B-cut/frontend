# B-Cut 프론트엔드 작업 지침

Read the exact versioned docs at https://docs.expo.dev/versions/v54.0.0/ before writing any code.

위 주소가 최신 SDK로 이동하면 [Expo SDK 54 문서 원본](https://github.com/expo/expo/tree/sdk-54/docs/pages/versions/v54.0.0)에서 해당 모듈을 확인한다.

## 작업 시작

- `git status -sb`로 작업 폴더와 브랜치를 확인한다. 기본 작업 대상은 `frontend-ver2`의 `ver2`다. 별도 배포용 `frontend`의 파일과 브랜치는 유지한다.
- 관련 라우트에서 화면, 훅, API 순서로 사용처를 찾는다. 변경할 동작과 그대로 유지할 동작을 구분하고 기존 사용자 변경을 보존한다.
- 같은 역할의 컴포넌트와 토큰이 있는지 먼저 확인한다. UI만 변경하는 작업에서는 기존 API, 상태 전이, 접근성, 다국어 처리와 딥링크를 유지한다.

## 폴더와 이름

| 위치 | 작성 기준 |
| --- | --- |
| `app/` | Expo Router 경로와 화면 조립을 맡긴다. 파일 이동 시 연결된 URL과 초대 링크를 확인한다. |
| `features/<기능>/` | 화면은 `PascalCaseScreen.tsx`, 하위 컴포넌트는 `components/*.tsx`, 상태와 동작은 `hooks/use-*.ts`에 둔다. |
| `components/`, `hooks/` | 여러 기능에서 공유하는 UI와 훅을 둔다. |
| `lib/` | 인증, API, 저장소, 알림과 소켓 통신을 관리한다. |
| `constants/design/` | 디자인 토큰과 정적 이미지 경로를 정의하고 `index.ts`에서 내보낸다. |

- 기존 기능의 파일 구성을 우선한다. 새 일반 파일은 `kebab-case`, 컴포넌트와 타입은 `PascalCase`, 함수와 변수는 `camelCase`를 쓴다. 경로가 정해진 Expo 파일은 규칙을 유지한다.
- 같은 기능 내에서는 상대 경로를, 공통 모듈은 `@/` 경로를 사용한다. 타입은 `import type`으로 구분한다.
- 여러 속성을 가진 객체, 배열, JSX 속성은 항목별로 줄을 나눈다. 주석은 계산 근거나 예외가 필요한 이유만 한국어로 짧게 적는다.

## 화면과 디자인

토큰은 `@/constants/design`에서 가져온다. 같은 숫자라도 용도가 다르면 독립적으로 조절할 수 있게 이름을 정한다.

| 대상 | 사용할 코드 |
| --- | --- |
| 색상 | `Brand[100]`, `brandRgba(500, 0.2)`. 기존 검정·흰색·회색과 오류, 카카오 등 고유 색상은 유지한다. |
| 글자 | `AppText`, `AppTextInput`의 `variant`를 지정한다. 공통 글꼴과 행간은 `typography.ts`에서 조정한다. |
| 여백과 모서리 | `Spacing.screenHorizontal`, `Spacing.cardPadding`, `Radius.card`처럼 용도에 맞는 토큰을 우선한다. |
| 아이콘과 크기 | `IconSize`, `Size`, `AspectRatio`를 사용한다. 화면 비율, 안전 영역, 원형 반경 등 계산값은 보존한다. |
| 이미지 | `Icons.mission.mountain`, `Images.map.overview`처럼 참조한다. 파일 추가 시 [이미지 관리 방법](assets/README.md)을 따른다. |

- `useResponsiveLayout`으로 화면 너비와 안전 영역을 확인한다. 기존 `TopBar`, `ProfileAvatar`, `MissionCard` 등 공통 UI를 재사용한다.
- 중복 실행을 막아야 하는 버튼은 `GuardedPressable` 또는 `ScalePressable`을 사용한다. 아이콘 버튼에는 접근성 이름을 주고 비동기 처리 중 중복 제출을 막는다.
- UI 문자열은 기본 번역 처리를 유지한다. 사용자 입력이나 고유명사처럼 원문을 유지해야 할 때만 `localize={false}`를 사용한다.

## API와 오류 처리

- `lib/api-config.ts`의 `API_BASE_URL`, `WS_BASE_URL`, `resolveApiAssetUrl`을 사용한다. 화면에서는 `lib/`의 기능별 API 함수를 호출한다.
- 인증 요청은 `@/lib/auth-api`의 `fetchWithAuth`를 사용해 토큰 갱신과 세션 만료 처리를 공유한다. 공개 요청과 파일 읽기는 기존 처리를 유지한다.
- 요청 실패, 빈 결과, 로딩 상태를 분리한다. 오류 문구는 사용자가 취할 수 있는 조치를 담고, 재시도와 화면 이탈 시 중복 응답을 방지한다.
- WebSocket 이벤트 형식과 재연결 조건을 유지한다. 화면 이탈 시 소켓, 구독, 타이머를 정리한다.
- 환경변수는 `.env.local.example`에 이름만 안내한다. 토큰, 실제 앱 키, 인증 URL, 개인 데이터는 코드·로그·커밋에 넣지 않는다.

## 검증과 전달

1. 변경한 동작에 맞춰 정상과 실패 사례를 확인한다. 재현 가능한 회귀는 `tests/`에 Node 테스트로 남긴다.
2. 코드 변경 후 `npm run check`로 타입, ESLint, 이미지 경로와 SVG 색상, 테스트를 확인한다. 오류를 숨기기 위해 규칙을 일괄 해제하지 않는다.
3. 화면 변경은 좁은 화면과 긴 화면, 키보드와 안전 영역을 확인한다. 인증·초대·미션 변경은 해당 실기기 흐름도 확인한다. 실행하지 못한 검증은 결과와 구분해 알린다.
4. `git diff --check`와 `git status -sb`로 변경 범위를 확인한다. 작업 결과, 검증, 남은 문제를 한국어로 간결하게 전달한다.
5. 커밋은 요청받은 범위에서 진행한다. 메시지는 `<유형>: <한국어 요약>` 형식으로 쓰고 `feat`, `fix`, `refactor`, `chore`, `docs`, `test` 중 변경 목적에 맞는 유형을 고른다. 푸시와 배포는 명시적으로 요청받은 경우에만 진행한다.
