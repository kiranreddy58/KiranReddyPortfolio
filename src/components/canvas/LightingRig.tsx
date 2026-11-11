import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface LightingRigProps {
  intensityMultiplier?: number;
}

export function LightingRig({ intensityMultiplier = 1 }: LightingRigProps) {
  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLight1Ref = useRef<THREE.DirectionalLight>(null);
  const rimLight2Ref = useRef<THREE.DirectionalLight>(null);
  const pointGlowRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    // Subtle organic breathing of lights
    const t = state.clock.getElapsedTime();
    if (pointGlowRef.current) {
      pointGlowRef.current.intensity = (0.6 + Math.sin(t * 1.5) * 0.15) * intensityMultiplier;
    }
  });

  return (
    <>
      {/* Base Dark Ambient */}
      <ambientLight intensity={0.55 * intensityMultiplier} color="#111625" />

      {/* Key Softbox Light (Cool white/studio disk) */}
      <directionalLight
        ref={keyLightRef}
        position={[2.5, 3.5, 4.0]}
        intensity={2.2 * intensityMultiplier}
        color="#e6edfa"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />

      {/* Warm Fill Light (Gentle amber skin tone highlight) */}
      <directionalLight
        ref={fillLightRef}
        position={[-3.2, 1.8, 2.5]}
        intensity={0.95 * intensityMultiplier}
        color="#ffd8c2"
      />

      {/* Primary Cyber/Navy Rim Light (Signature look from reference image) */}
      <directionalLight
        ref={rimLight1Ref}
        position={[2.8, 2.2, -3.2]}
        intensity={3.8 * intensityMultiplier}
        color="#4a7cd6"
      />

      {/* Secondary Silver Rim Light */}
      <directionalLight
        ref={rimLight2Ref}
        position={[-2.4, 2.8, -2.8]}
        intensity={2.2 * intensityMultiplier}
        color="#9db4d4"
      />

      {/* Floating chest/cap accent glow */}
      <pointLight
        ref={pointGlowRef}
        position={[0, 1.2, 1.5]}
        distance={4}
        color="#647FA8"
        intensity={0.6 * intensityMultiplier}
      />
    </>
  );
}
