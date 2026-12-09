import { useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { VSplatAvatar } from './VSplatAvatar';
import { SuppliedCap } from './SuppliedCap';
import { CapShatterPieces } from './CapShatterPieces';
import { LightingRig } from './LightingRig';
import { DustParticles } from './DustParticles';
import { FloorGrid } from './FloorGrid';

interface AvatarSceneProps {
  scrollProgress: number; // 0 to 1
  mouse: { x: number; y: number };
}

export function AvatarScene({
  scrollProgress,
  mouse,
}: AvatarSceneProps) {
  const avatarGroupRef = useRef<THREE.Group>(null);
  const capRef = useRef<THREE.Group>(null);

  const headTransformRef = useRef({
    pos: new THREE.Vector3(0, 0.68, 0.05),
    rot: new THREE.Euler(0, 0, 0),
  });

  const [capOpacity, setCapOpacity] = useState(1);
  const [shatterProgress, setShatterProgress] = useState(0);
  const [shatterTransform, setShatterTransform] = useState<{
    position: [number, number, number];
    rotation: [number, number, number];
    scale: number;
  }>({
    position: [0, 0.10, 2.4],
    rotation: [-0.08, 0.12, 0],
    scale: 4.5,
  });

  const handleHeadTransform = (pos: THREE.Vector3, rot: THREE.Euler) => {
    headTransformRef.current.pos.copy(pos);
    headTransformRef.current.rot.copy(rot);
  };

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    const p = THREE.MathUtils.clamp(scrollProgress, 0, 1);

    // -------------------------------------------------------------
    // 1. Avatar Framing Across Sections
    // -------------------------------------------------------------
    if (avatarGroupRef.current) {
      let avatarTargetX = 0.45;
      let avatarTargetZ = -0.15;
      let avatarTargetScale = 0.95;

      if (p < 0.16) {
        avatarTargetX = 0.50;
        avatarTargetZ = -0.10;
        avatarTargetScale = 0.95;
      } else if (p < 0.40) {
        avatarTargetX = -0.70;
        avatarTargetZ = -0.20;
        avatarTargetScale = 0.90;
      } else if (p < 0.65) {
        avatarTargetX = 0.70;
        avatarTargetZ = -0.15;
        avatarTargetScale = 0.90;
      } else if (p < 0.84) {
        avatarTargetX = -0.60;
        avatarTargetZ = -0.25;
        avatarTargetScale = 0.90;
      } else {
        avatarTargetX = 0.0;
        avatarTargetZ = -0.45;
        avatarTargetScale = 0.80;
      }

      avatarGroupRef.current.position.x = THREE.MathUtils.damp(
        avatarGroupRef.current.position.x,
        avatarTargetX,
        4.0,
        delta
      );
      avatarGroupRef.current.position.z = THREE.MathUtils.damp(
        avatarGroupRef.current.position.z,
        avatarTargetZ,
        4.0,
        delta
      );
      avatarGroupRef.current.scale.x = THREE.MathUtils.damp(
        avatarGroupRef.current.scale.x,
        avatarTargetScale,
        3.0,
        delta
      );
      avatarGroupRef.current.scale.y = THREE.MathUtils.damp(
        avatarGroupRef.current.scale.y,
        avatarTargetScale,
        3.0,
        delta
      );
      avatarGroupRef.current.scale.z = THREE.MathUtils.damp(
        avatarGroupRef.current.scale.z,
        avatarTargetScale,
        3.0,
        delta
      );
    }

    // -------------------------------------------------------------
    // 2. Continuous Physical 3D Cap Movement from Home to Contact
    // -------------------------------------------------------------
    if (capRef.current) {
      let targetPosX = 0.80;
      let targetPosY = 0.15;
      let targetPosZ = 1.05;

      let targetRotX = 0.15 + Math.sin(time * 0.9) * 0.12;
      let targetRotY = time * 0.5;
      let targetRotZ = -0.1 + Math.cos(time * 0.8) * 0.08;

      let targetScale = 1.65;
      let currentOpacity = 1.0;
      let currentShatter = 0.0;

      if (p < 0.16) {
        // [HOME SECTION]: Cap floats prominently as an object right in the hero area
        targetPosX = 0.82 + Math.sin(time * 1.1) * 0.06;
        targetPosY = 0.12 + Math.cos(time * 1.3) * 0.08;
        targetPosZ = 1.05;
        targetRotX = 0.18 + Math.sin(time * 0.8) * 0.12;
        targetRotY = time * 0.55;
        targetRotZ = -0.12 + Math.cos(time * 0.9) * 0.08;
        targetScale = 1.65;
        currentOpacity = 1.0;
        currentShatter = 0.0;
      } else if (p < 0.85) {
        // [SCROLLING: TRAVELING LIKE A PHYSICAL 3D OBJECT ALL OVER WEBSITE]
        let flightX = 0;
        let flightY = 0;
        let flightZ = 0;
        let flightScale = 1.65;

        let flightRotX = 0.2 + Math.sin(time * 0.9) * 0.15;
        let flightRotY = time * 0.65 + p * 7.0;
        let flightRotZ = Math.cos(time * 0.8) * 0.2;

        if (p < 0.38) {
          // Home to About: Sweeps across to the left side
          const t = (p - 0.16) / (0.38 - 0.16);
          flightX = THREE.MathUtils.lerp(0.82, -1.35, t);
          flightY = THREE.MathUtils.lerp(0.12, 0.45, t) + Math.sin(time * 1.4) * 0.1;
          flightZ = THREE.MathUtils.lerp(1.05, 1.25, t);
          flightScale = THREE.MathUtils.lerp(1.65, 2.2, t);
          flightRotZ -= 0.35 * Math.sin(t * Math.PI); // banking roll
        } else if (p < 0.62) {
          // About to Skills: Dives down and glides over to right side
          const t = (p - 0.38) / (0.62 - 0.38);
          flightX = THREE.MathUtils.lerp(-1.35, 1.30, t);
          flightY = THREE.MathUtils.lerp(0.45, -0.20, t) + Math.sin(time * 1.2) * 0.1;
          flightZ = THREE.MathUtils.lerp(1.25, 0.85, t);
          flightScale = THREE.MathUtils.lerp(2.2, 1.5, t);
          flightRotZ += 0.4 * Math.sin(t * Math.PI);
        } else {
          // Skills to Projects: Loops toward center-left
          const t = (p - 0.62) / (0.85 - 0.62);
          flightX = THREE.MathUtils.lerp(1.30, -1.05, t);
          flightY = THREE.MathUtils.lerp(-0.20, 0.35, t) + Math.sin(time * 1.3) * 0.1;
          flightZ = THREE.MathUtils.lerp(0.85, 1.35, t);
          flightScale = THREE.MathUtils.lerp(1.5, 2.3, t);
        }

        // Mouse Parallax
        flightX += mouse.x * 0.22;
        flightY += mouse.y * 0.15;

        targetPosX = flightX;
        targetPosY = flightY;
        targetPosZ = flightZ;
        targetScale = flightScale;

        targetRotX = flightRotX;
        targetRotY = flightRotY;
        targetRotZ = flightRotZ;

        currentOpacity = 1.0;
        currentShatter = 0.0;
      } else if (p < 0.91) {
        // [CONTACT SECTION FINALE: ZOOM MASSIVE IN CENTER]
        const bigT = THREE.MathUtils.clamp((p - 0.85) / 0.06, 0, 1);
        const smoothBig = THREE.MathUtils.smoothstep(bigT, 0, 1);

        targetPosX = THREE.MathUtils.lerp(-1.05, 0.0, smoothBig);
        targetPosY = THREE.MathUtils.lerp(0.35, 0.10, smoothBig);
        targetPosZ = THREE.MathUtils.lerp(1.35, 2.40, smoothBig);

        // Huge Zoom Effect: 2.3 -> 4.5
        targetScale = THREE.MathUtils.lerp(2.3, 4.5, smoothBig);

        targetRotX = THREE.MathUtils.lerp(0.2, -0.08, smoothBig);
        targetRotY = THREE.MathUtils.lerp(time * 0.6, 0.12, smoothBig);
        targetRotZ = THREE.MathUtils.lerp(0.0, 0.0, smoothBig);

        currentOpacity = 1.0;
        currentShatter = 0.0;
      } else {
        // [END OF CONTACT SECTION: ZOOM SHATTER DISINTEGRATION INTO AIR]
        const shatterT = THREE.MathUtils.clamp((p - 0.91) / 0.09, 0, 1);

        targetPosX = 0.0;
        targetPosY = 0.10 + shatterT * 0.12;
        targetPosZ = 2.40 + shatterT * 0.25;
        targetScale = 4.5;

        targetRotX = -0.08;
        targetRotY = 0.12;
        targetRotZ = 0.0;

        currentOpacity = THREE.MathUtils.clamp(1.0 - shatterT * 4.0, 0, 1);
        currentShatter = shatterT;
      }

      // Smooth damping interpolation
      const dampSpeed = p < 0.16 ? 9.0 : 6.0;
      capRef.current.position.x = THREE.MathUtils.damp(capRef.current.position.x, targetPosX, dampSpeed, delta);
      capRef.current.position.y = THREE.MathUtils.damp(capRef.current.position.y, targetPosY, dampSpeed, delta);
      capRef.current.position.z = THREE.MathUtils.damp(capRef.current.position.z, targetPosZ, dampSpeed, delta);

      capRef.current.rotation.x = THREE.MathUtils.damp(capRef.current.rotation.x, targetRotX, dampSpeed, delta);
      capRef.current.rotation.y = THREE.MathUtils.damp(capRef.current.rotation.y, targetRotY, dampSpeed, delta);
      capRef.current.rotation.z = THREE.MathUtils.damp(capRef.current.rotation.z, targetRotZ, dampSpeed, delta);

      capRef.current.scale.set(targetScale, targetScale, targetScale);

      // Directly update mesh material opacity on cap ref
      capRef.current.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mesh = child as THREE.Mesh;
          if (mesh.material) {
            const mat = mesh.material as THREE.MeshStandardMaterial;
            mat.transparent = true;
            mat.opacity = currentOpacity;
            mat.depthWrite = currentOpacity > 0.4;
          }
        }
      });

      if (Math.abs(capOpacity - currentOpacity) > 0.03) {
        setCapOpacity(currentOpacity);
      }

      if (Math.abs(shatterProgress - currentShatter) > 0.01) {
        setShatterProgress(currentShatter);
        setShatterTransform({
          position: [capRef.current.position.x, capRef.current.position.y, capRef.current.position.z],
          rotation: [capRef.current.rotation.x, capRef.current.rotation.y, capRef.current.rotation.z],
          scale: targetScale,
        });
      }
    }

    // -------------------------------------------------------------
    // 3. Parallax Camera
    // -------------------------------------------------------------
    const targetCamX = mouse.x * 0.22;
    const targetCamY = 0.2 + mouse.y * 0.14;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetCamX, 3.5, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetCamY, 3.5, delta);
    state.camera.lookAt(0, 0.1, 0);
  });

  return (
    <>
      <LightingRig intensityMultiplier={1.05} />
      <DustParticles count={65} />
      <FloorGrid />

      {/* Main Avatar Character Container */}
      <group ref={avatarGroupRef} name="AVATAR_ROOT_STAGE">
        <VSplatAvatar mouse={mouse} onHeadTransform={handleHeadTransform} />
      </group>

      {/* 3D Storytelling Cap Object Moving from Home to Contact */}
      <SuppliedCap
        ref={capRef}
        isFloating={true}
        opacity={capOpacity}
      />

      {/* 3D Cap Zoom Shatter System at the end of Contact Section */}
      <CapShatterPieces
        shatterProgress={shatterProgress}
        position={shatterTransform.position}
        rotation={shatterTransform.rotation}
        scale={shatterTransform.scale}
      />
    </>
  );
}
