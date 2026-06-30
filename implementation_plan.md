# 2D 에셋을 활용한 R3F 드럼 렌더링 구현 계획

이 계획은 기존에 구성된 3D 기본 도형 기반의 `Drum3D.tsx`는 보존하면서, 사용자님이 제공한 2D 이미지 에셋(`assets/last_55.png` 등)을 활용하여 3D 공간 상에 드럼을 렌더링하는 새로운 컴포넌트 `DrumImage3D.tsx`를 생성하고 적용하는 방안입니다.

## User Review Required

> [!IMPORTANT]
> - 기존 `InteractiveDrumSet.tsx`에서 사용하시던 악기별 x,y 좌표 파일(`drumLayouts.ts`)이 제공되지 않아, 제가 임의로 `last_55.png` 이미지 기준의 대략적인 타격 영역(Hitbox) 중심 좌표를 설정하겠습니다. 필요시 나중에 수치를 세밀하게 조정하실 수 있습니다.
> - 에셋 로딩을 위해 `@react-three/drei`를 활용하며, 터치한 악기 부분의 하이라이트 이미지(예: `last_55_red_kick.png`)가 기존 도형처럼 튕기는(Spring Scale) 애니메이션을 적용하여 타격감을 주도록 구성하겠습니다. 

## Open Questions

> [!WARNING]
> - 현재 `assets` 폴더 내 이미지 이름 구조가 악기 수별로 `last_22`, `last_33`, `last_44`, `last_55` 로 구분되어 있습니다. 현재 구현에서는 **최대 구성인 5개 악기(last_55.png)**를 기준으로 우선 구현한 뒤, `instrumentCount`에 따라 하이라이트와 터치 영역만 비활성화하는 방식으로 진행할까요? 아니면 2, 3, 4개일 때 각각의 배경 이미지(`last_22.png` 등)로 실시간 교체되도록 구현할까요? (우선은 실시간 교체가 되도록 구현하겠습니다.)

## Proposed Changes

---

### 1. 2D 이미지 기반의 3D 컴포넌트 생성

#### [NEW] `components/DrumImage3D.tsx`
- **텍스처 로딩**: `@react-three/drei`의 `useTexture`를 활용해 `assets/last_55.png` 등의 이미지를 로드합니다.
- **레이어 구성**:
  1. 가장 뒤쪽(`z=0`): 전체 드럼 세트 배경 텍스처가 매핑된 2D 평면(`PlaneGeometry`)
  2. 그 앞쪽(`z=0.01`): 각 악기별 하이라이트 이미지 텍스처(`last_55_red_kick.png` 등)가 매핑된 평면들. 터치 시 투명도가 1이 되면서 Scale 애니메이션 재생.
  3. 가장 앞쪽(`z=0.1`): 각 악기의 실제 위치에 투명한(보이지 않는) 터치 영역(Hitbox Mesh)을 배치하여 클릭 이벤트(`onPointerDown`) 감지.

### 2. 메인 앱 수정

#### [MODIFY] `App.tsx`
- 기존 `<Drum3D />` 컴포넌트 임포트는 주석 처리하거나 지우지 않고 유지합니다.
- 캔버스 렌더링 부분을 새로운 `<DrumImage3D />`로 교체하여 실제로 웹/앱 화면에서 2D 이미지로 동작하도록 수정합니다.

## Verification Plan

### Manual Verification
1. `npm run web`으로 개발 서버가 돌아가고 있는 상태에서 화면이 실시간으로 교체(HMR)되는지 확인.
2. 3D 기본 도형이 사라지고, 사용자님의 `last_55.png` 드럼 이미지가 화면 중앙에 나타나는지 확인.
3. 각 악기(킥, 스네어 등)의 위치를 클릭하면 하이라이트 이미지가 나타나면서 사운드가 재생되고 튕기는 효과가 나는지 점검.
