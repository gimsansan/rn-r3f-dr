# R3F 공간 입체감 향상 가이드 🚀

현재 평면적인 2D 느낌을 탈피하고, 생동감 넘치는 3D 또는 2.5D 공간감을 구현하기 위한 두 가지 방법의 상세 가이드입니다. 사용자님의 에셋 준비 상황과 선호하는 그래픽 스타일에 따라 선택하실 수 있습니다.

---

## 1. True 3D 방식 (실제 3D 모델 활용)

가장 정석적인 방법으로, 도화지(Plane)가 아닌 **진짜 부피를 가진 3D 메쉬(.glb / .gltf)**를 렌더링하는 방식입니다.

### 📦 준비물
- 블렌더(Blender) 등으로 제작되거나 에셋 스토어에서 구한 드럼 3D 모델 파일
  - 예: `kick.glb`, `snare.glb`, `hihat.glb` (개별 파일)
  - 또는 각 부위가 분리된 채로 하나로 묶인 `drumset.glb`

### 💻 구현 핵심 원리
`@react-three/drei`의 `useGLTF` 훅을 사용하면 3D 모델을 React 컴포넌트처럼 손쉽게 불러올 수 있습니다. 모델의 특정 부위(노드)에 클릭 이벤트를 달아 상호작용합니다.

```tsx
import React, { useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';

export function DrumModel3D() {
  // 1. 3D 모델(GLTF/GLB) 로드
  const { nodes, materials } = useGLTF(require('../assets/models/drumset.glb'));
  const snareRef = useRef();

  // 2. 터치 애니메이션 (통통 튀는 효과)
  useFrame(() => {
    // snareRef.current.scale.lerp(...) 로 애니메이션 적용
  });

  return (
    <group dispose={null}>
      {/* 킥 드럼 렌더링 (빛의 영향을 받는 3D 메쉬) */}
      <mesh 
        geometry={nodes.Kick.geometry} 
        material={materials.DrumMaterial} 
        position={[0, -1, 0]} 
      />
      
      {/* 스네어 드럼 렌더링 및 터치 이벤트 */}
      <mesh 
        ref={snareRef}
        geometry={nodes.Snare.geometry} 
        material={materials.DrumMaterial}
        position={[-1.5, 0.5, 1]} // Z축으로 튀어나오게 배치
        onPointerDown={() => console.log("스네어 터치!")}
      />
    </group>
  );
}
```

### ✨ 장점
- **완벽한 입체감**: 우리가 설치한 조명(`spotLight`, `directionalLight`)에 따라 그림자가 지고 광택이 살아납니다.
- **카메라 이동의 자유**: 나중에 카메라를 회전시키거나 시점을 자유롭게 변경(OrbitControls)할 수 있습니다.

---

## 2. 2.5D Parallax 방식 (개별 2D 누끼 + 카메라 트래킹)

실제 3D 모델을 구하기 힘들거나, 기존 2D 일러스트 특유의 화풍을 그대로 살리고 싶을 때 사용하는 **'공간 착시 기법(Parallax)'**입니다. 종이 인형극(팝업북)을 상상하시면 됩니다.

### 📦 준비물
- 배경이 완전히 투명한(PNG) 개별 악기 이미지 파일들
  - 예: `kick_only.png`, `snare_only.png`, `hihat_only.png`, `background.png`

### 💻 구현 핵심 원리
각 악기 이미지를 별도의 `Plane`에 입힌 뒤, **Z축(앞뒤 깊이)을 다르게 배치**합니다. 그리고 마우스 포인터나 스마트폰의 자이로 센서에 따라 **카메라가 미세하게 움직이도록(흔들리도록)** 처리하면, 앞의 물체는 크게/빨리 움직이고 뒤의 물체는 작게/느리게 움직여 뇌가 입체공간으로 착각하게 됩니다.

```tsx
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import { Asset } from 'expo-asset';
import * as THREE from 'three';

// 1. 마우스나 센서에 따라 카메라를 흔들어주는 컴포넌트
function ParallaxCamera() {
  useFrame((state) => {
    // 마우스/터치 위치에 따라 카메라 x, y 좌표를 부드럽게 이동
    const targetX = (state.pointer.x * 2);
    const targetY = (state.pointer.y * 2);
    
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, targetX, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, targetY, 0.05);
    state.camera.lookAt(0, 0, 0); // 항상 중앙을 바라봄
  });
  return null;
}

export function DrumParallax2D() {
  const kickTex = useTexture(Asset.fromModule(require('../assets/kick_only.png')).uri);
  const snareTex = useTexture(Asset.fromModule(require('../assets/snare_only.png')).uri);

  return (
    <group>
      <ParallaxCamera />
      
      {/* 킥은 Z: -1 로 약간 뒤에 배치 */}
      <mesh position={[0, -1, -1]}>
        <planeGeometry args={[4, 4]} />
        <meshBasicMaterial map={kickTex} transparent />
      </mesh>

      {/* 스네어는 Z: 1 로 화면 가까이에 띄움 */}
      <mesh position={[-2, 0, 1]}>
        <planeGeometry args={[3, 3]} />
        <meshBasicMaterial map={snareTex} transparent />
      </mesh>
    </group>
  );
}
```

### ✨ 장점
- **화풍 보존**: 기존 2D 디자이너가 작업한 느낌을 100% 그대로 활용할 수 있습니다.
- **착시 효과**: 개발 공수 대비 시각적으로 매우 화려하고 현대적인 모바일 UI 느낌을 줍니다.
- 모바일 환경에서는 Expo의 `expo-sensors` 패키지(자이로스코프)를 연동하여 기기를 기울일 때마다 드럼들이 입체적으로 겹쳐 보이게 만들 수 있습니다.

---

> [!TIP]
> 두 가지 방법 중 원하시는 방향을 결정하시면, 필요한 에셋(개별 PNG 또는 GLB 파일)을 `assets` 폴더에 넣어주세요. 곧바로 현재 앱 구조에 맞게 코드를 전면 개편해 드릴 수 있습니다!
