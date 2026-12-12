import { forwardRef, useMemo, useEffect } from 'react';
import * as THREE from 'three';
import { useGLTF, useTexture } from '@react-three/drei';

interface SuppliedCapProps {
  isFloating?: boolean;
  glowIntensity?: number;
  opacity?: number;
}

export const SuppliedCap = forwardRef<THREE.Group, SuppliedCapProps>(
  ({ isFloating = true, glowIntensity = 1, opacity = 1 }, ref) => {
    // Load 3D cap geometry
    const gltf = useGLTF('/models/supplied_cap.glb');

    // Load 2K PBR textures supplied in package
    const textures = useTexture({
      map: '/cap/textures_2k/CapTXT_Cap_BaseColor.png',
      normalMap: '/cap/textures_2k/CapTXT_Cap_Normal.png',
      roughnessMap: '/cap/textures_2k/CapTXT_Cap_Roughness.png',
      metalnessMap: '/cap/textures_2k/CapTXT_Cap_Metallic.png',
      aoMap: '/cap/textures_2k/CapTXT_Cap_AO.png',
    });

    // Configure texture color space and settings
    useMemo(() => {
      if (textures.map) {
        textures.map.colorSpace = THREE.SRGBColorSpace;
        textures.map.needsUpdate = true;
      }
    }, [textures]);

    // Apply high-fidelity PBR material to cap mesh
    const { clonedScene, capMaterial } = useMemo(() => {
      const clone = gltf.scene.clone(true);
      const mat = new THREE.MeshStandardMaterial({
        map: textures.map,
        normalMap: textures.normalMap,
        normalScale: new THREE.Vector2(0.9, 0.9),
        roughnessMap: textures.roughnessMap,
        metalnessMap: textures.metalnessMap,
        aoMap: textures.aoMap,
        aoMapIntensity: 1.0,
        roughness: 0.65,
        metalness: 0.25,
        transparent: true,
        opacity: opacity,
        depthWrite: opacity > 0.5,
      });

      clone.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          mesh.material = mat;
          // Ensure second set of UVs exists for AO map if needed
          if (mesh.geometry && !mesh.geometry.attributes.uv2 && mesh.geometry.attributes.uv) {
            mesh.geometry.setAttribute('uv2', mesh.geometry.attributes.uv);
          }
        }
      });
      return { clonedScene: clone, capMaterial: mat };
    }, [gltf, textures]);

    useEffect(() => {
      return () => {
        capMaterial.dispose();
      };
    }, [capMaterial]);

    // Smoothly update material opacity when prop changes
    useEffect(() => {
      if (capMaterial) {
        capMaterial.opacity = opacity;
        capMaterial.transparent = opacity < 1.0;
        capMaterial.depthWrite = opacity > 0.5;
        capMaterial.needsUpdate = true;
      }
    }, [capMaterial, opacity]);

    return (
      <group ref={ref} name="PERSISTENT_SUPPLIED_CAP" dispose={null}>
        <primitive object={clonedScene} />

        {/* Subtle Dynamic Ambient Halo when traveling through sections */}
        {isFloating && opacity > 0.1 && (
          <pointLight
            color="#647FA8"
            intensity={0.35 * glowIntensity * opacity}
            distance={1.6}
            position={[0, 0.1, 0]}
          />
        )}
      </group>
    );
  }
);

SuppliedCap.displayName = 'SuppliedCap';

// Preload assets for instant presentation without pop-in
useGLTF.preload('/models/supplied_cap.glb');
