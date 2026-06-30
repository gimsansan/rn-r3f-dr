# 🥁 R3F 기반 3D 청능 훈련 앱 (rn-r3f-dr)

React Native와 React Three Fiber(R3F)를 결합하여 개발한 모바일 및 웹 호환 3D/2.5D 인터랙티브 청능 훈련 애플리케이션입니다.

## 🚀 프로젝트 개요
기존 2D 평면 기반의 청능 훈련(드럼 소리 맞추기 게임)을 3D 그래픽 환경으로 고도화하는 것을 목표로 합니다.
웹(Web)과 네이티브(iOS/Android) 환경 모두에서 동일한 코드로 부드러운 60fps 렌더링과 사운드 제어를 보장합니다.

## 🛠 기술 스택
- **프레임워크:** React Native (Expo SDK 56)
- **3D 렌더링 엔진:** React Three Fiber (`@react-three/fiber`), `@react-three/drei`, `three`
- **사운드 제어:** `expo-av`
- **에셋 관리:** `expo-asset`

## 📁 주요 폴더 구조
```text
rn-r3f-dr/
├── App.tsx                    # 앱 진입점 및 3D 캔버스, UI 패널 레이아웃 구성
├── assets/                    # 이미지(.png) 및 오디오(.wav) 에셋
├── components/
│   ├── Drum3D.tsx             # (참고용) 3D 기본 도형 기반의 드럼 컴포넌트
│   ├── DrumImage3D.tsx        # 현재 사용 중인 2.5D 이미지 기반 드럼 컴포넌트
│   └── TrainingPanelLab.tsx   # 퀴즈 진행, 점수, 설정이 포함된 우측 UI 패널
├── context/
│   └── AudioManager.tsx       # 전역 사운드 제어 및 메모리 관리 (Play Queue)
├── hooks/
│   └── useDrumLogic.ts        # 퀴즈 게임 로직 (라운드, 정답 판별, 상태 관리)
└── constants/
    ├── drumSounds.ts          # 악기별 사운드 에셋 및 난이도 매핑
    └── colors.ts              # 공통 컬러 팔레트
```

## 💻 실행 방법

### 1. 패키지 설치
```bash
npm install
```

### 2. 웹 개발 서버 실행 (추천)
브라우저에서 곧바로 3D 렌더링과 사운드를 테스트할 수 있습니다.
```bash
npm run web
```

### 3. 모바일 개발 서버 실행
Expo Go 앱을 통해 실제 스마트폰 기기에서 테스트할 수 있습니다. (Native 환경)
```bash
npm start
# 이후 터미널에 나타나는 QR 코드를 스마트폰 카메라로 스캔
```

## 📝 주요 특징
- **동적 난이도 조절:** 2개~5개의 악기 구성에 따라 화면의 렌더링 레이아웃이 즉각적으로 변환됩니다.
- **탄성 상호작용 (Spring Animation):** 3D 공간상의 오브젝트(Plane)를 터치하면 크기가 동적으로 튕기며 시각적 피드백을 제공합니다.
- **사운드 최적화:** 큐(Queue) 시스템 기반의 오디오 매니저를 통해 다중 터치 시 사운드 씹힘 현상을 방지합니다.
