import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { useTexture } from '@react-three/drei';
import * as THREE from 'three';
import { Asset } from 'expo-asset';
import { InstrumentType } from '../constants/drumSounds';

// Hitbox configuration (relative to center 0,0,0)
// Plane size is roughly 10x6
const HITBOXES = {
  2: {
    kick: { position: [-1.5, -0.5, 0.5], scale: [2, 2, 1] },
    snare: { position: [1.5, -0.5, 0.5], scale: [2, 2, 1] },
  },
  3: {
    kick: { position: [0, -1, 0.5], scale: [2.5, 2.5, 1] },
    snare: { position: [-2.5, -0.5, 0.5], scale: [2, 2, 1] },
    hihat: { position: [2.5, 0.5, 0.5], scale: [2, 2, 1] },
  },
  4: {
    kick: { position: [-1.5, -1, 0.5], scale: [2.5, 2.5, 1] },
    snare: { position: [1.5, -0.5, 0.5], scale: [2, 2, 1] },
    hihat: { position: [-3.5, 0.5, 0.5], scale: [2, 2, 1] },
    cymbal: { position: [3.5, 1, 0.5], scale: [2, 2, 1] },
  },
  5: {
    kick: { position: [0, -1.2, 0.5], scale: [2.5, 2.5, 1] },
    snare: { position: [-2, -0.5, 0.5], scale: [2, 2, 1] },
    hihat: { position: [-3.5, 0.5, 0.5], scale: [2, 2, 1] },
    cymbal: { position: [3.5, 1.2, 0.5], scale: [2, 2, 1] },
    tom: { position: [1.8, 0, 0.5], scale: [2, 2, 1] },
  }
};

const TEXTURES = {
  2: {
    base: Asset.fromModule(require('../assets/last_22.png')).uri,
    kick: Asset.fromModule(require('../assets/last_22_red_kick.png')).uri,
    snare: Asset.fromModule(require('../assets/last_22_blue_snare.png')).uri,
  },
  3: {
    base: Asset.fromModule(require('../assets/last_33.png')).uri,
    kick: Asset.fromModule(require('../assets/last_33_red_kick.png')).uri,
    snare: Asset.fromModule(require('../assets/last_33_blue_snare.png')).uri,
    hihat: Asset.fromModule(require('../assets/last_33_green_hihat.png')).uri,
  },
  4: {
    base: Asset.fromModule(require('../assets/last_44.png')).uri,
    kick: Asset.fromModule(require('../assets/last_44_red_kick.png')).uri,
    snare: Asset.fromModule(require('../assets/last_44_blue_snare.png')).uri,
    hihat: Asset.fromModule(require('../assets/last_44_green_hihat.png')).uri,
    cymbal: Asset.fromModule(require('../assets/last_44_pink_cymbal.png')).uri,
  },
  5: {
    base: Asset.fromModule(require('../assets/last_55.png')).uri,
    kick: Asset.fromModule(require('../assets/last_55_red_kick.png')).uri,
    snare: Asset.fromModule(require('../assets/last_55_blue_snare.png')).uri,
    hihat: Asset.fromModule(require('../assets/last_55_green_hihat.png')).uri,
    cymbal: Asset.fromModule(require('../assets/last_55_pink_cymbal.png')).uri,
    tom: Asset.fromModule(require('../assets/last_55_orange_tom.png')).uri,
  }
};

const PLANE_ARGS: [number, number] = [10, 6.5]; // 캔버스 비율에 맞춘 배경 크기

const HighlightLayer = ({ textureReq, active, zIndex }: { textureReq: any, active: boolean, zIndex: number }) => {
  const texture = useTexture(textureReq);
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (meshRef.current) {
      const targetScale = active ? 1.05 : 1;
      const targetOpacity = active ? 1 : 0;
      
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, 1), 0.25);
      const mat = meshRef.current.material as THREE.MeshBasicMaterial;
      mat.opacity = THREE.MathUtils.lerp(mat.opacity, targetOpacity, 0.3);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, zIndex]}>
      <planeGeometry args={PLANE_ARGS} />
      <meshBasicMaterial map={texture} transparent opacity={0} depthWrite={false} />
    </mesh>
  );
};

export const DrumImage3D = ({ instrumentCount, onNotePress }: { instrumentCount: number, onNotePress: (i: InstrumentType) => void }) => {
  const count = (instrumentCount >= 2 && instrumentCount <= 5) ? instrumentCount : 5;
  const assets = TEXTURES[count as keyof typeof TEXTURES];
  const hitboxes = HITBOXES[count as keyof typeof HITBOXES];
  const baseTexture = useTexture(assets.base);
  
  const [activeInst, setActiveInst] = useState<InstrumentType | null>(null);

  const renderHitbox = (instrument: InstrumentType, config: { position: number[], scale: number[] }) => {
    if (!config) return null;
    return (
      <mesh
        key={instrument}
        position={config.position as [number, number, number]}
        scale={config.scale as [number, number, number]}
        onPointerDown={(e) => {
          e.stopPropagation();
          setActiveInst(instrument);
          onNotePress(instrument);
        }}
        onPointerUp={(e) => {
          e.stopPropagation();
          setActiveInst(null);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setActiveInst(null);
        }}
      >
        <planeGeometry args={[1, 1]} />
        {/* 투명도 0으로 설정하여 화면엔 안 보이지만 터치는 감지되도록 함 */}
        <meshBasicMaterial transparent opacity={0} depthWrite={false} color="red" />
      </mesh>
    );
  };

  return (
    <group position={[0, -0.5, 0]}>
      {/* Base Layer */}
      <mesh position={[0, 0, -0.1]}>
        <planeGeometry args={PLANE_ARGS} />
        <meshBasicMaterial map={baseTexture} transparent depthWrite={false} />
      </mesh>

      {/* Highlights & Hitboxes */}
      {Object.entries(assets).map(([key, textureReq], index) => {
        if (key === 'base') return null;
        const instrument = key as InstrumentType;
        const hitboxConfig = (hitboxes as any)[instrument];
        
        return (
          <group key={instrument}>
            <HighlightLayer 
              textureReq={textureReq} 
              active={activeInst === instrument} 
              zIndex={index * 0.01} 
            />
            {renderHitbox(instrument, hitboxConfig)}
          </group>
        );
      })}
    </group>
  );
};
