import { useEffect, useRef, useState, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface VSplatAvatarProps {
  mouse: { x: number; y: number };
  onHeadTransform?: (pos: THREE.Vector3, rot: THREE.Euler) => void;
}

interface SplatData {
  numSplats: number;
  positions: Float32Array;
  colors: Float32Array;
  opacities: Float32Array;
}

export function VSplatAvatar({ mouse, onHeadTransform }: VSplatAvatarProps) {
  const groupRef = useRef<THREE.Group>(null);
  const headAnchorRef = useRef<THREE.Group>(null);
  const [splatData, setSplatData] = useState<SplatData | null>(null);

  // Load and decode Gaming_Streamer_full.vsplat (VIGGCHAR / 3DGS container)
  useEffect(() => {
    let cancelled = false;

    async function loadVSplat() {
      try {
        const res = await fetch('/avatar/Gaming_Streamer_full.vsplat');
        const buffer = await res.arrayBuffer();
        if (cancelled) return;

        const magic = new TextDecoder().decode(new Uint8Array(buffer, 0, 8));
        if (magic !== 'VIGGCHAR') {
          console.warn('[VSplat] Warning: Expected VIGGCHAR header, got:', magic);
        }

        const view = new DataView(buffer);
        const jsonLen = view.getUint32(16, true);
        const jsonStr = new TextDecoder().decode(new Uint8Array(buffer, 20, jsonLen));
        const meta = JSON.parse(jsonStr);

        const dataStart = 20 + jsonLen;
        const numSplats = meta.numSplats;

        const posMeta = meta.blocks.position;
        const colMeta = meta.blocks.color;
        const opMeta = meta.blocks.opacity;

        const u16Pos = new Uint16Array(buffer, dataStart + posMeta.offset, numSplats * 3);
        const u8Col = new Uint8Array(buffer, dataStart + colMeta.offset, numSplats * 3);
        const u8Op = new Uint8Array(buffer, dataStart + opMeta.offset, numSplats);

        const positions = new Float32Array(numSplats * 3);
        const colors = new Float32Array(numSplats * 3);
        const opacities = new Float32Array(numSplats);

        // Precise centering & framing:
        // Raw head is at X ~ 0.22, Y ~ 1.95, Z ~ 0.44
        // Translate center to (0, 0, 0) and place top of head at Y ~ 0.68
        const offsetX = -0.225;
        const offsetY = -1.45;
        const offsetZ = -0.44;
        const scale = 1.30;

        const opMin = opMeta?.min?.[0] ?? -9.21;
        const opMax = opMeta?.max?.[0] ?? 9.21;
        const opRange = opMax - opMin;

        for (let i = 0; i < numSplats; i++) {
          const rawX = u16Pos[i * 3 + 0];
          const rawY = u16Pos[i * 3 + 1];
          const rawZ = u16Pos[i * 3 + 2];

          const worldX = posMeta.min[0] + (rawX / 65535) * (posMeta.max[0] - posMeta.min[0]);
          const worldY = posMeta.min[1] + (rawY / 65535) * (posMeta.max[1] - posMeta.min[1]);
          const worldZ = posMeta.min[2] + (rawZ / 65535) * (posMeta.max[2] - posMeta.min[2]);

          positions[i * 3 + 0] = (worldX + offsetX) * scale;
          positions[i * 3 + 1] = (worldY + offsetY) * scale;
          positions[i * 3 + 2] = (worldZ + offsetZ) * scale;

          colors[i * 3 + 0] = u8Col[i * 3 + 0] / 255.0;
          colors[i * 3 + 1] = u8Col[i * 3 + 1] / 255.0;
          colors[i * 3 + 2] = u8Col[i * 3 + 2] / 255.0;

          // Compute mathematical 3DGS sigmoid opacity
          const rawOpVal = opMin + (u8Op[i] / 255.0) * opRange;
          const sigmoidOp = 1.0 / (1.0 + Math.exp(-rawOpVal));
          opacities[i] = Math.min(sigmoidOp * 1.35, 1.0);
        }

        if (!cancelled) {
          setSplatData({ numSplats, positions, colors, opacities });
        }
      } catch (err) {
        console.error('[VSplat] Error decoding Gaming_Streamer_full.vsplat:', err);
      }
    }

    loadVSplat();
    return () => {
      cancelled = true;
    };
  }, []);

  // Gaussian Splatting Custom Shader Material
  const shaderMaterial = useMemo(() => {
    return new THREE.ShaderMaterial({
      uniforms: {
        pointSize: { value: 6.2 },
      },
      vertexShader: `
        attribute vec3 color;
        attribute float opacity;
        varying vec3 vColor;
        varying float vOpacity;
        uniform float pointSize;

        void main() {
          vColor = color;
          vOpacity = opacity;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = pointSize * (360.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vOpacity;

        void main() {
          vec2 coord = gl_PointCoord - vec2(0.5);
          float r2 = dot(coord, coord);
          if (r2 > 0.25) discard;
          // Soft Gaussian radial falloff
          float alpha = exp(-r2 * 6.5) * vOpacity;
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });
  }, []);

  // Geometry from splat attributes
  const geometry = useMemo(() => {
    if (!splatData) return null;
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(splatData.positions, 3));
    geom.setAttribute('color', new THREE.BufferAttribute(splatData.colors, 3));
    geom.setAttribute('opacity', new THREE.BufferAttribute(splatData.opacities, 1));
    return geom;
  }, [splatData]);

  // Motion design: smooth mouse head/eye tracking & subtle idle breathing
  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Clamped natural rotation:
      // Moving mouse right (mouse.x > 0) turns head right
      // Moving mouse up (mouse.y > 0) tilts head up (negative pitch)
      const targetYaw = THREE.MathUtils.clamp(mouse.x * 0.35, -0.40, 0.40);
      const targetPitch = THREE.MathUtils.clamp(-mouse.y * 0.20, -0.22, 0.22);
      const targetRoll = mouse.x * 0.04;

      groupRef.current.rotation.y = THREE.MathUtils.damp(groupRef.current.rotation.y, targetYaw, 5.0, delta);
      groupRef.current.rotation.x = THREE.MathUtils.damp(groupRef.current.rotation.x, targetPitch, 5.0, delta);
      groupRef.current.rotation.z = THREE.MathUtils.damp(groupRef.current.rotation.z, targetRoll, 5.0, delta);

      // Subtle natural breathing rhythm
      const breath = Math.sin(time * 1.5) * 0.01;
      groupRef.current.position.y = breath * 0.5;

      // Report head world transform for docked cap alignment
      if (headAnchorRef.current && onHeadTransform) {
        const headWorldPos = new THREE.Vector3();
        headAnchorRef.current.getWorldPosition(headWorldPos);
        onHeadTransform(headWorldPos, groupRef.current.rotation);
      }
    }
  });

  return (
    <group ref={groupRef} name="VSPLAT_AVATAR_ROOT" position={[0, 0, 0]}>
      {geometry && (
        <points geometry={geometry} material={shaderMaterial} />
      )}

      {/* Head Mount Anchor (located at top of streamer's head for cap docking) */}
      <group ref={headAnchorRef} position={[0, 0.68, 0.05]} name="CAP_MOUNT_ANCHOR" />
    </group>
  );
}
