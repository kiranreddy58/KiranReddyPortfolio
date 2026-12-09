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
  const pointGlowRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (pointGlowRef.current) {
      pointGlowRef.current.intensity = (0.5 + Math.sin(t * 1.5) * 0.1) * intensityMultiplier;
    }
  });

  return (
    <>
      {/* High-Key Clean Daylight Ambient for White Theme */}
      <ambientLight intensity={0.95 * intensityMultiplier} color="#ffffff" />

      {/* Key Studio Light */}
      <directionalLight
        ref={keyLightRef}
        position={[3.0, 4.0, 4.0]}
        intensity={2.4 * intensityMultiplier}
        color="#ffffff"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />

      {/* Warm Soft Fill Light */}
      <directionalLight
        ref={fillLightRef}
        position={[-3.5, 2.0, 3.0]}
        intensity={1.1 * intensityMultiplier}
        color="#f8fafc"
      />

      {/* Deep Navy/Slate Edge Definition for Cap Visibility against White */}
      <directionalLight
        ref={rimLight1Ref}
        position={[2.5, 2.5, -3.0]}
        intensity={3.2 * intensityMultiplier}
        color="#3b82f6"
      />

      {/* Subtle Floating Cap Accent Light */}
      <pointLight
        ref={pointGlowRef}
        position={[0, 1.2, 1.5]}
        distance={4.5}
        color="#60a5fa"
        intensity={0.6 * intensityMultiplier}
      />
    </>
  );
}
