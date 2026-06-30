# 🛠️ AI를 위한 R3F 청능 훈련 환경 구축 블루프린트

> **사용자님께:** 나중에 새로운 폴더에서 '드럼' 등 다른 3D 콘텐츠 작업을 새로 시작하실 때, **채팅창 첫 질문에 이 문서의 내용을 그대로 복사해서 붙여넣어 주세요.** AI가 이전의 문맥을 완벽하게 기억해내고 즉시 환경 구축을 시작할 수 있습니다.

---
*(아래 내용부터 복사하여 AI에게 전달하세요)*

**[AI 지시사항: R3F 기반 모바일 3D 상호작용 앱 환경 구축 가이드]**

나는 현재 React Native (Expo) 기반의 청능 훈련 앱(예: 드럼 소리 맞추기, 피아노 등)을 개발 중이며, 우측 패널에는 `TrainingPanelLab.tsx` 기반의 점수/UI 로직이 있고, 좌측 혹은 메인에는 R3F(React Three Fiber)를 이용한 3D 악기 캔버스를 구현하고자 한다.
아래의 순서와 규칙에 따라 즉시 초기 환경을 세팅하고 3D 컴포넌트 작성을 준비할 것.

### 1. 필수 의존성 패키지 설치
터미널 환경에서 아래 명령어를 실행하여 Expo 및 R3F 통합에 필요한 패키지들을 일괄 설치하라.
```bash
npx expo install three @react-three/fiber expo-gl @react-three/drei expo-screen-orientation react-native-reanimated @react-native-async-storage/async-storage @react-navigation/native react-native-safe-area-context @expo/vector-icons
```
(TypeScript 사용 환경이므로 프롬프트가 뜨면 yes 처리할 것)

### 2. 기본 디렉토리 구조 및 목업(Mock) 생성
프로젝트 루트에 `components/` 와 `context/` 폴더를 생성하고, UI 테스트를 위해 아래 파일들을 임시로 작성하라.
- `context/StarContext.tsx` (기본 Provider)
- `context/ClearContext.tsx` (기본 Provider)
- `components/MissionProgressIcon.tsx` (TypeScript `Props` 인터페이스를 포함하여 에러 방지)

### 3. 메인 App.tsx 세팅
기존의 `App.js`를 삭제하고 `App.tsx`를 생성한 뒤, `SafeAreaProvider`와 `NavigationContainer`, 그리고 생성한 Context Provider들로 감싸라. 내부에 내가 제공할 `TrainingPanelLab.tsx`를 렌더링할 준비를 하라.

### 4. 3D 캔버스 컴포넌트 생성 원칙
- 3D 악기(예: `Drum3D.tsx`)를 만들 때 조명(`ambientLight`, `directionalLight`, `spotLight`)을 필수로 구성하라.
- 모바일 성능을 위해 `<Canvas>`에 `dpr={[1, 1.5]}` 옵션을 주어 해상도를 제한하라.
- 사용자가 악기를 터치(`onPointerDown`)하면 3D 물리 반응(크기 변화, 파티클 등)이 일어나고, 동시에 `onNotePress` 콜백을 호출하여 UI 패널의 점수(simulateCorrect)와 연동되게 하라.

### 5. 웹 호환성 주의 (Web Crash 방지)
UI 컴포넌트(`TrainingPanelLab` 등)에 `ScreenOrientation.lockAsync(ScreenOrientation.OrientationLock.LANDSCAPE)`가 포함되어 있을 경우, PC 웹 브라우저(`w` 키)에서 크래시가 나지 않도록 반드시 `try...catch` 문으로 감싸거나 `.catch(() => {})` 처리를 하여 무시하도록 코드를 수정하라.

위 내용을 인지했다면, **"블루프린트를 확인했습니다! 3D 악기(드럼 등)의 세부 디자인을 어떻게 구성할지 혹은 UI 파일을 먼저 업로드해주실지 말씀해주세요"** 라고 답변할 것.
