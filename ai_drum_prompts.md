# 🥁 AI 드럼 누끼 이미지 생성 프롬프트 가이드

이 문서는 R3F 2.5D 청능 훈련 앱에 사용할 **개별 악기 이미지 15개**를 AI(Midjourney, DALL-E 등)로 생성하기 위한 최적화된 프롬프트입니다.

## ⚙️ 3D(R3F) 모바일 최적화 스펙 가이드 (필독)
개별 누끼 이미지는 모바일 기기의 VRAM(그래픽 메모리) 한계를 고려하여 아래 스펙에 맞게 가공(리사이징/압축)하여 사용해야 합니다.

- **권장 해상도 (크기):** `512x512` 또는 최대 `1024x1024` 픽셀 (개별 악기이므로 2K/4K 등 불필요하게 거대한 해상도는 앱 크래시를 유발합니다.)
- **권장 파일 형식:** `.webp` (알파 채널/투명도를 지원하면서도 PNG 대비 압축률이 압도적으로 뛰어나 R3F 모바일 환경에 가장 적합합니다. 차선책은 `.png`입니다.)
- **권장 용량:** 개별 파일 당 `100KB ~ 200KB` 이하 (이미지가 너무 크면 씬 로딩 속도가 현저히 느려집니다.)

## 🔢 총 이미지 개수
- **테마 3개** (나무, 골드, 네온) × **악기 5개** (킥, 스네어, 하이햇, 탐탐, 심벌)
- **총 15개의 개별 이미지**가 필요합니다.

---

## 1. 공통 필수 프롬프트 (Common Base)
모든 이미지에 기본으로 깔려야 하는 각도, 조명, 배경(누끼용) 설정입니다.
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid white background for easy cutout, 3D render, hyper-realistic, highly detailed, professional studio lighting, 8k resolution, --no background elements`
*(해석: 약간 위에서 내려다보는 아이소메트릭 구도, 중앙에 배치된 단일 객체, 누끼 따기 쉬운 순백색 배경, 초현실적 3D 렌더링, 스튜디오 조명, 배경 요소 없음)*

---

## 2. 복붙용 완성 프롬프트 (15종)
아래 텍스트를 그대로 복사해서 AI 생성기에 붙여넣으시면 됩니다. (영문 프롬프트가 결과물이 가장 좋습니다)

### 🪵 테마 1: 따뜻한 나무 (Wood Acoustic)
편안하고 클래식한 기본 훈련용 테마입니다.

1. **Kick Drum (킥 드럼)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid white background. A large front-facing bass kick drum. Crafted from premium polished mahogany wood, rich warm wood grain textures, elegant acoustic vintage style, soft warm ambient lighting. 3D render, hyper-realistic, 8k resolution, --no background elements`

2. **Snare Drum (스네어 드럼)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid white background. A shallow cylindrical snare drum with tightly tuned white drum head and crisp metallic rims. Crafted from premium polished mahogany wood, rich warm wood grain textures, elegant acoustic vintage style. 3D render, hyper-realistic, 8k resolution, --no background elements`

3. **Hi-Hat (하이햇)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid white background. Two overlapping brass cymbals mounted on a vertical stand with a foot pedal mechanism. Subtle wooden accents on the stand base, elegant acoustic vintage style, soft warm ambient lighting. 3D render, hyper-realistic, 8k resolution, --no background elements`

4. **Tom-Tom (탐탐)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid white background. A medium-sized cylindrical tom-tom drum, angled slightly towards the viewer. Crafted from premium polished mahogany wood, rich warm wood grain textures, elegant acoustic vintage style. 3D render, hyper-realistic, 8k resolution, --no background elements`

5. **Crash Cymbal (크래쉬 심벌)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid white background. A single large thin brass crash cymbal, slightly tilted for a dynamic floating appearance. Subtle wooden accents on the stand base, elegant acoustic vintage style. 3D render, hyper-realistic, 8k resolution, --no background elements`

---

### ✨ 테마 2: 화려한 골드 (Solid Gold)
보상, 특별 스테이지, 럭셔리한 느낌을 주는 테마입니다.

1. **Kick Drum (킥 드럼)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid white background. A large front-facing bass kick drum. Made entirely of solid shiny 24k gold, luxurious heavy metallic reflections, sparkling highlights, extravagant and premium feel. 3D render, hyper-realistic, studio lighting, 8k resolution, --no background elements`

2. **Snare Drum (스네어 드럼)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid white background. A shallow cylindrical snare drum with tightly tuned drum head. Made entirely of solid shiny 24k gold, luxurious heavy metallic reflections, sparkling highlights. 3D render, hyper-realistic, studio lighting, 8k resolution, --no background elements`

3. **Hi-Hat (하이햇)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid white background. Two overlapping cymbals mounted on a vertical stand. Made entirely of solid shiny 24k gold, luxurious heavy metallic reflections, sparkling highlights. 3D render, hyper-realistic, studio lighting, 8k resolution, --no background elements`

4. **Tom-Tom (탐탐)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid white background. A medium-sized cylindrical tom-tom drum, angled slightly towards the viewer. Made entirely of solid shiny 24k gold, luxurious heavy metallic reflections, sparkling highlights. 3D render, hyper-realistic, studio lighting, 8k resolution, --no background elements`

5. **Crash Cymbal (크래쉬 심벌)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid white background. A single large thin crash cymbal, slightly tilted. Made entirely of solid shiny 24k gold, luxurious heavy metallic reflections, sparkling highlights. 3D render, hyper-realistic, studio lighting, 8k resolution, --no background elements`

---

### 🌐 테마 3: 미래지향적 홀로그램 네온 (Hologram Neon)
사이버펑크, 하이테크, 아이들이 좋아하는 게임스러운 느낌을 줍니다. (이 테마는 검은 배경이 더 잘 어울리므로 누끼 배경을 검은색으로 유도합니다)

1. **Kick Drum (킥 드럼)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid black background. A large front-facing bass kick drum. Futuristic cyberpunk style, glowing neon edges in cyan and magenta, translucent holographic digital material, dark high-tech interface. 3D render, hyper-realistic, 8k resolution, --no background elements`

2. **Snare Drum (스네어 드럼)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid black background. A shallow cylindrical snare drum. Futuristic cyberpunk style, glowing neon edges in cyan and magenta, translucent holographic digital material, dark high-tech interface. 3D render, hyper-realistic, 8k resolution, --no background elements`

3. **Hi-Hat (하이햇)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid black background. Two overlapping cymbals mounted on a vertical stand. Futuristic cyberpunk style, glowing neon edges in cyan and magenta, translucent holographic digital material, dark high-tech interface. 3D render, hyper-realistic, 8k resolution, --no background elements`

4. **Tom-Tom (탐탐)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid black background. A medium-sized cylindrical tom-tom drum, angled slightly towards the viewer. Futuristic cyberpunk style, glowing neon edges in cyan and magenta, translucent holographic digital material. 3D render, hyper-realistic, 8k resolution, --no background elements`

5. **Crash Cymbal (크래쉬 심벌)**
> `Slightly high-angle isometric perspective, single object exactly in the center, isolated on a pure solid black background. A single large thin crash cymbal, slightly tilted. Futuristic cyberpunk style, glowing neon edges in cyan and magenta, translucent holographic digital material, dark high-tech interface. 3D render, hyper-realistic, 8k resolution, --no background elements`
