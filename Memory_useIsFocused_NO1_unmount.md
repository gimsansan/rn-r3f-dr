# 🚀 React Navigation & R3F 메모리 최적화 가이드 (useIsFocused)

앱 내에 5~6개의 다양한 탭 컨텐츠가 존재하고, 그 중 일부가 3D(R3F)로 구성되어 있을 때 발생하는 **모바일(안드로이드) 성능 이슈를 완벽하게 해결하는 아키텍처 가이드**입니다.

---

## 🚨 문제 상황 (왜 필요한가?)
React Native의 탭 라우팅(예: `createBottomTabNavigator`)은 사용자가 탭을 전환할 때, 화면 전환을 부드럽게 하고 상태를 유지하기 위해 **이전 탭의 컴포넌트를 파괴(Unmount)하지 않고 백그라운드 메모리에 그대로 살려둡니다.**

이때, 특정 탭에 3D 렌더링 엔진인 R3F의 `<Canvas>`가 포함되어 있다면 문제가 발생합니다.
사용자가 다른 탭(2D 화면 등)으로 넘어가더라도 `<Canvas>`는 백그라운드에서 계속 비디오 메모리(VRAM)를 점유하고 GPU 렌더링 루프를 돌리게 됩니다. 만약 이런 탭이 여러 개 겹치게 되면, 모바일 기기는 WebGL 메모리 초과로 인해 **앱이 강제 종료(Crash)되거나 하얗게 얼어버립니다.**

---

## 🛠 해결 방안: `useIsFocused`를 활용한 언마운트
가장 확실하고 유지보수가 쉬운 해결책은 **"현재 화면에 보이는 탭일 때만 `<Canvas>`를 렌더링하고, 탭을 벗어나면 3D 캔버스를 즉각 파괴(Unmount)하는 것"**입니다. 

이를 통해 각 탭이 어떻게 짜여 있든 독립성을 보장하면서도 메모리 누수를 완벽히 차단할 수 있습니다.

### 구현 원리 및 핵심 코드 예제
`@react-navigation/native`에서 제공하는 `useIsFocused` 훅은 현재 스크린이 활성화되어 있으면 `true`, 벗어나면 `false`를 반환합니다.

```tsx
import React from 'react';
import { View } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { Canvas } from '@react-three/fiber';
import { DrumImage3D } from './components/DrumImage3D';
// ...기타 import

export default function DrumTabScreen() {
  // 1. 현재 이 탭(화면)을 유저가 보고 있는지 확인
  const isFocused = useIsFocused();

  // 2. 다른 탭으로 벗어났을 경우 (isFocused === false)
  // 무거운 Canvas를 렌더링하지 않고 빈 View를 반환합니다.
  // 이 순간 Canvas는 파괴(Unmount)되며 점유하던 메모리(VRAM)를 모두 토해냅니다.
  if (!isFocused) {
    return <View style={{ flex: 1, backgroundColor: '#1e1e1e' }} />;
  }

  // 3. 현재 탭을 보고 있을 경우 (isFocused === true)
  // 비로소 무거운 3D Canvas를 화면에 띄우고 그래픽 연산을 시작합니다.
  return (
    <View style={{ flex: 1 }}>
      <Canvas dpr={[1, 1.5]}>
        <ambientLight intensity={0.6} />
        <DrumImage3D instrumentCount={5} onNotePress={() => {}} />
      </Canvas>
    </View>
  );
}
```

---

## ✨ 이 아키텍처의 장점

1. **완벽한 컨텐츠 독립성 보장**
   - 피아노 탭, 드럼 탭, 일반 UI 탭 등 5~6개의 컨텐츠가 각자 완전히 다른 라이브러리와 폴더 구조로 짜여 있어도 억지로 하나의 캔버스(Canvas)에 통합할 필요가 없습니다. 
2. **안드로이드 강제종료(Crash) 원천 차단**
   - 화면 밖의 3D 엔진은 확실하게 메모리를 반환하므로, 저사양 기기에서도 GPU 과부하를 막아줍니다.
3. **매우 간편한 적용 방식**
   - 기존에 짜두신 라우팅 로직(App.js 등의 네비게이터 설정)을 건드릴 필요가 없습니다. 그저 3D 렌더링이 들어가는 화면 컴포넌트의 최상단에 `useIsFocused` 조건문 몇 줄만 추가하면 끝납니다.

---

> **💡 추가 최적화 팁 (사운드 에셋 관리)**
> 3D 그래픽뿐만 아니라 오디오 에셋(`expo-av`) 역시 메모리를 꽤 차지합니다. 탭을 벗어날 때(`!isFocused` 상태일 때) 재생 중이거나 로드된 소리 파일들을 `unloadAsync()`를 통해 비워주도록 설계하면, 메모리 관리가 더욱 완벽해집니다. (현재 프로젝트의 `AudioManager.tsx` 내부에는 이 기능이 이미 탑재되어 있습니다.)
