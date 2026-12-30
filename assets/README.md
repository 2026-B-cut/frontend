# 앱 이미지 관리

화면에서 쓰는 파일은 기능별로 모으고, 파일명은 영문 소문자와 밑줄로 작성합니다.

| 용도 | 저장할 위치 | 코드에서 불러오는 예 |
| --- | --- | --- |
| 미션 테마 | `mission/themes/` | `Icons.mission.mountain` |
| 지도 테마 버튼 | `map/themes/` | `Icons.map.mountain` |
| 지도 배경 | `map/backgrounds/` | `Images.map.mountain` |
| 여행 공통 | `trip/` | `Icons.trip.crown` |
| 여행 진행 화면 | `trip/active/` | `Icons.trip.add` |

## 추가와 교체

1. 벡터 도형은 SVG로, 사진이나 입체 일러스트는 PNG로 저장합니다. SVG 안에 PNG가 들어 있다면 원본의 잘림과 좌우 반전을 유지해 내보냅니다.
2. 아이콘은 `constants/design/icons.ts`, 배경과 일러스트는 `constants/design/images.ts`에 정적 `require`로 등록합니다. 같은 역할의 파일을 교체할 때는 기존 키를 유지합니다.
3. 화면에서는 `@/constants/design`에서 불러옵니다. 표시 크기는 `constants/design/sizes.ts`의 `IconSize`, `Size`, `AspectRatio`로 조정합니다.

```tsx
import { Icons, IconSize } from '@/constants/design';

<Image
  source={Icons.mission.mountain}
  contentFit="contain"
  style={{
    height: IconSize.missionTheme,
    width: IconSize.missionTheme,
  }}
/>
```

## 앱 설정과 원본

- 앱 아이콘과 웹 파비콘은 `public/favicon.png`, 시작 화면 이미지는 `assets/app/splash_icon.png`를 사용합니다. 경로는 `app.json`에서 관리합니다.
- 브랜드 색상을 변경한 뒤 `npm run colors:sync`를 실행하면 `assets/`의 SVG에서 `data-brand` 표시가 있는 색상이 갱신됩니다.
- `asset-archive/originals/`에는 PNG와 같은 기능별 경로로 변환 전 SVG를 보관합니다.
- `asset-archive/unused/`에는 정리할 때 직접 참조를 찾지 못한 파일을 기존 경로대로 보관합니다. 다시 사용할 때는 해당 기능 폴더로 옮긴 뒤 등록합니다.
