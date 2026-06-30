Viewed App.tsx:109-148

네, 기존의 React Native (Expo) 기반 환경 구축 블루프린트를 **React (Web, Vite 기준)** 에 맞게 수정한 버전입니다. 나중에 웹 기반 프로젝트를 새로 시작하실 때 아래 내용을 복사해서 사용하시면 됩니다.

---

**[AI 지시사항: R3F 기반 웹 3D 상호작용 앱 환경 구축 가이드]**

나는 현재 React (Vite) 기반의 웹 청능 훈련 앱(예: 드럼 소리 맞추기, 피아노 등)을 개발 중이며, 우측 패널에는 `TrainingPanelLab.tsx` 기반의 점수/UI 로직이 있고, 좌측 혹은 메인에는 R3F(React Three Fiber)를 이용한 3D 악기 캔버스를 구현하고자 한다.
아래의 순서와 규칙에 따라 즉시 초기 환경을 세팅하고 3D 컴포넌트 작성을 준비할 것.

### 1. 필수 의존성 패키지 설치
터미널 환경에서 Vite 기반 React 프로젝트를 생성하고 R3F 및 웹용 패키지들을 일괄 설치하라.
```bash
npm create vite@latest . -- --template react-ts
npm install three @react-three/fiber @react-three/drei react-router-dom lucide-react framer-motion
npm install -D @types/three
```

### 2. 기본 디렉토리 구조 및 목업(Mock) 생성
프로젝트의 `src/` 폴더 내부에 `components/` 와 `context/` 폴더를 생성하고, UI 테스트를 위해 아래 파일들을 임시로 작성하라.
- `src/context/StarContext.tsx` (기본 Provider)
- `src/context/ClearContext.tsx` (기본 Provider)
- `src/components/MissionProgressIcon.tsx` (TypeScript `Props` 인터페이스를 포함하여 에러 방지)

### 3. 메인 App.tsx 세팅
기존의 `src/App.tsx`를 비우고, `BrowserRouter`(`react-router-dom`)와 생성한 Context Provider들로 전체를 감싸라. 내부에 내가 제공할 `TrainingPanelLab.tsx`를 렌더링할 준비를 하라. 화면 배치는 React Native의 `View` 대신 HTML `div`와 CSS(Flexbox)를 사용하여 좌측 3D 캔버스와 우측 패널로 분할하라.

### 4. 3D 캔버스 컴포넌트 생성 원칙
- 3D 악기(예: `Drum3D.tsx`)를 만들 때 조명(`ambientLight`, `directionalLight`, `spotLight`)을 필수로 구성하라.
- 성능을 위해 `<Canvas>`에 `dpr={[1, 2]}` 옵션을 주어 픽셀 비율을 제한하라.
- 사용자가 악기를 마우스로 클릭(`onPointerDown`)하면 3D 물리 반응(크기 변화, 파티클 등)이 일어나고, 동시에 `onNotePress` 콜백을 호출하여 UI 패널의 점수(simulateCorrect)와 연동되게 하라.

### 5. 가로 모드(Landscape) 호환성 주의 (Web Crash 방지)
웹 브라우저에서 가로 모드를 강제하기 위해 `screen.orientation.lock('landscape')` API를 사용할 경우, 데스크톱 환경이나 일부 모바일 브라우저(Safari 등)에서는 해당 API를 지원하지 않거나 전체 화면(Fullscreen)에서만 동작한다. 브라우저 크래시가 나지 않도록 반드시 `try...catch` 문으로 감싸거나 해당 기능을 무시하도록 방어 코드를 작성하라.

위 내용을 인지했다면, **"웹용 블루프린트를 확인했습니다! 3D 악기(드럼 등)의 세부 디자인을 어떻게 구성할지 혹은 UI 파일을 먼저 업로드해주실지 말씀해주세요"** 라고 답변할 것.

---

### 주요 변경점 (RN ➔ React Web) 요약
1. **패키지 변경:** Expo, React Navigation, React Native 특정 패키지들을 제거하고 Vite, React Router DOM, Framer Motion(애니메이션용), Lucide React(아이콘용)로 교체했습니다.
2. **UI 요소 변경:** RN의 `<View>`, `<SafeAreaProvider>` 구조 대신 `<BrowserRouter>`와 표준 웹 엘리먼트(`<div>`)를 사용하도록 지시했습니다.
3. **가로 모드 고정 방식 변경:** 웹 표준인 `screen.orientation` API의 특징과 브라우저별 파편화(에러 발생 가능성)를 명시하여 방어 코드를 짜도록 수정했습니다.