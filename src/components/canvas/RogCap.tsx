import { forwardRef, useMemo } from 'react';
import * as THREE from 'three';
import { useGLTF } from '@react-three/drei';

interface RogCapProps {
  useGlb?: boolean;
  isFloating?: boolean;
  glowIntensity?: number;
}

export const RogCap = forwardRef<THREE.Group, RogCapProps>(({ useGlb = true, isFloating = true, glowIntensity = 1 }, ref) => {
  // Attempt GLB load
  let glbScene: THREE.Group | null = null;
  try {
    const gltf = useGLTF('/models/rog_cap.glb');
    glbScene = gltf.scene;
  } catch {
    glbScene = null;
  }

  // Materials for procedural cap
  const materials = useMemo(() => {
    return {
      capFabric: new THREE.MeshStandardMaterial({
        color: 0x0a0e1a, // Midnight navy/deep black cap fabric
        roughness: 0.68,
        metalness: 0.08,
      }),
      visorUnderside: new THREE.MeshStandardMaterial({
        color: 0x060810,
        roughness: 0.8,
        metalness: 0.05,
      }),
      emblem: new THREE.MeshStandardMaterial({
        color: 0xf0f4fc, // Crisp white ROG emblem
        roughness: 0.2,
        metalness: 0.35,
        emissive: 0x223355,
        emissiveIntensity: 0.15,
      }),
      seamDetail: new THREE.MeshStandardMaterial({
        color: 0x141b2d,
        roughness: 0.75,
        metalness: 0.1,
      }),
      glowPuddle: new THREE.MeshBasicMaterial({
        color: 0x647FA8,
        transparent: true,
        opacity: 0.2,
      })
    };
  }, []);

  return (
    <group ref={ref} name="PERSISTENT_ROG_CAP" dispose={null}>
      {useGlb && glbScene ? (
        <primitive object={glbScene.clone()} />
      ) : (
        <group name="PROCEDURAL_ROG_CAP">
          {/* Main Crown Dome */}
          <mesh material={materials.capFabric} position={[0, 0.1, -0.01]} scale={[0.98, 0.72, 1.02]}>
            <sphereGeometry args={[0.34, 36, 26]} />
          </mesh>

          {/* Curved Visor / Brim */}
          <group position={[0, -0.04, 0.31]} rotation={[0.22, 0, 0]}>
            <mesh material={materials.capFabric} scale={[1.02, 0.1, 0.95]}>
              <sphereGeometry args={[0.32, 32, 18]} />
            </mesh>
            {/* Brim Rim Accent Seam */}
            <mesh material={materials.seamDetail} position={[0, -0.005, 0.15]} scale={[1.01, 0.05, 0.8]}>
              <ringGeometry args={[0.28, 0.30, 32]} />
            </mesh>
          </group>

          {/* Crown Seam Piping */}
          <mesh material={materials.seamDetail} position={[0, 0.18, 0]} rotation={[0, 0, 0]}>
            <torusGeometry args={[0.31, 0.006, 8, 32]} />
          </mesh>

          {/* Top Button (Squircle rivet) */}
          <mesh material={materials.capFabric} position={[0, 0.33, -0.01]} scale={[1, 0.5, 1]}>
            <sphereGeometry args={[0.026, 16, 12]} />
          </mesh>

          {/* Front ROG Stylized Crest Emblem */}
          <group name="ROG_Emblem" position={[0, 0.14, 0.32]} rotation={[-0.28, 0, 0]}>
            {/* Upper Wing Angular Crest */}
            <mesh material={materials.emblem} position={[-0.03, 0.025, 0.005]} rotation={[0, 0, Math.PI / 3]}>
              <cylinderGeometry args={[0.016, 0.016, 0.22, 16]} />
            </mesh>
            {/* Lower Wing Return */}
            <mesh material={materials.emblem} position={[0.045, -0.01, 0.008]} rotation={[0, 0, -Math.PI / 4]}>
              <cylinderGeometry args={[0.014, 0.014, 0.18, 16]} />
            </mesh>
            {/* Eye Center Diamond Core */}
            <mesh material={materials.emblem} position={[0.02, 0.01, 0.012]} scale={[1.2, 0.55, 0.3]}>
              <sphereGeometry args={[0.022, 14, 10]} />
            </mesh>
          </group>

          {/* Subtle Dynamic Ambient Halo when traveling */}
          {isFloating && (
            <pointLight
              color="#647FA8"
              intensity={0.4 * glowIntensity}
              distance={1.5}
              position={[0, 0.1, 0]}
            />
          )}
        </group>
      )}
    </group>
  );
});

RogCap.displayName = 'RogCap';

useGLTF.preload('/models/rog_cap.glb');
