import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';
import { InstrumentType } from '../constants/drumSounds';

interface DrumPartProps {
  instrument: InstrumentType;
  position: [number, number, number];
  color: string;
  name: string;
  onPress: (instrument: InstrumentType) => void;
  scale?: [number, number, number];
  shape?: 'cylinder' | 'box';
}

const DrumPart = ({ instrument, position, color, name, onPress, scale = [1, 1, 1], shape = 'cylinder' }: DrumPartProps) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const [active, setActive] = useState(false);

  // 간단한 터치 반응 스프링 효과
  useFrame(() => {
    if (meshRef.current) {
      const targetScale = active ? 1.2 : 1;
      meshRef.current.scale.lerp(
        new THREE.Vector3(targetScale * scale[0], targetScale * scale[1], targetScale * scale[2]),
        0.2
      );
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onPointerDown={(e) => {
          e.stopPropagation();
          setActive(true);
          onPress(instrument);
        }}
        onPointerUp={(e) => {
          e.stopPropagation();
          setActive(false);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setActive(false);
        }}
      >
        {shape === 'cylinder' ? (
          <cylinderGeometry args={[1, 1, 1, 32]} />
        ) : (
          <boxGeometry args={[1, 1, 1]} />
        )}
        <meshStandardMaterial color={active ? '#ffffff' : color} />
      </mesh>
      
      {/* 악기 라벨 */}
      <Text position={[0, 1.2, 0]} fontSize={0.3} color="white">
        {name}
      </Text>
    </group>
  );
};

export interface Drum3DProps {
  instrumentCount: number;
  onNotePress: (instrument: InstrumentType) => void;
}

export const Drum3D: React.FC<Drum3DProps> = ({ instrumentCount, onNotePress }) => {
  return (
    <group position={[0, -0.5, 0]}>
      {/* 2개 이상일 때 기본 구성 */}
      <DrumPart
        instrument="kick"
        name="킥드럼"
        position={[0, -1.5, 0]}
        color="#e74c3c"
        scale={[1.5, 1, 1.5]}
        onPress={onNotePress}
      />
      
      <DrumPart
        instrument="snare"
        name="스네어"
        position={[-1.5, 0.5, 1]}
        color="#3498db"
        scale={[1, 0.5, 1]}
        onPress={onNotePress}
      />

      {/* 3개 이상: 하이햇 추가 */}
      {instrumentCount >= 3 && (
        <DrumPart
          instrument="hihat"
          name="하이햇"
          position={[-2.5, 1.5, 0]}
          color="#2ecc71"
          scale={[1.2, 0.1, 1.2]}
          onPress={onNotePress}
        />
      )}

      {/* 4개 이상: 심벌 추가 */}
      {instrumentCount >= 4 && (
        <DrumPart
          instrument="cymbal"
          name="심벌"
          position={[2.5, 2, -1]}
          color="#f1c40f"
          scale={[1.5, 0.1, 1.5]}
          onPress={onNotePress}
        />
      )}

      {/* 5개 이상: 탐 추가 */}
      {instrumentCount >= 5 && (
        <DrumPart
          instrument="tom"
          name="탐"
          position={[1.5, 1, 0.5]}
          color="#e67e22"
          scale={[1, 0.8, 1]}
          onPress={onNotePress}
        />
      )}
    </group>
  );
};
