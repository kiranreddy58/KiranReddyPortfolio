import { useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { VSplatAvatar } from './VSplatAvatar';
import { SuppliedCap } from './SuppliedCap';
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

  // Live avatar head world transform for cap docking calculations
  const headTransformRef = useRef({
    pos: new THREE.Vector3(0, 0.68, 0.05),
    rot: new THREE.Euler(0, 0, 0),
  });

  const [capOpacity, setCapOpacity] = useState(1);

  const handleHeadTransform = (pos: THREE.Vector3, rot: THREE.Euler) => {
    headTransformRef.current.pos.copy(pos);
    headTransformRef.current.rot.copy(rot);
  };

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();
    const p = THREE.MathUtils.clamp(scrollProgress, 0, 1);

    // -------------------------------------------------------------
    // 1. Avatar Framing & Responsive Layout Across Sections
    // -------------------------------------------------------------
    if (avatarGroupRef.current) {
      let avatarTargetX = 0;
      let avatarTargetZ = 0;
      let avatarTargetScale = 1.0;

      if (p < 0.16) {
        // Home: Center-right presentation leaving clean typography space on left
        avatarTargetX = 0.45;
        avatarTargetZ = 0.0;
        avatarTargetScale = 1.0;
      } else if (p < 0.40) {
        // About: Shifts left to balance education/journey columns
        avatarTargetX = -0.60;
        avatarTargetZ = -0.15;
        avatarTargetScale = 0.95;
      } else if (p < 0.65) {
        // Skills: Shifts right to showcase skill domain cards
        avatarTargetX = 0.65;
        avatarTargetZ = -0.10;
        avatarTargetScale = 0.95;
      } else if (p < 0.85) {
        // Projects: Shifts left for horizontal scrolling cards
        avatarTargetX = -0.55;
        avatarTargetZ = -0.20;
        avatarTargetScale = 0.95;
      } else {
        // Connect: Recenter with subtle heroic presence
        avatarTargetX = 0.0;
        avatarTargetZ = 0.10;
        avatarTargetScale = 1.0;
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
    // 2. Interactive Cap Animation (Requirement 5 Storytelling)
    // -------------------------------------------------------------
    if (capRef.current) {
      const headPos = headTransformRef.current.pos;
      const headRot = headTransformRef.current.rot;

      let targetPosX = headPos.x;
      let targetPosY = headPos.y + 0.02;
      let targetPosZ = headPos.z;

      let targetRotX = headRot.x - 0.05; // slight natural forward tilt on visor
      let targetRotY = headRot.y;
      let targetRotZ = headRot.z;

      let targetScale = 1.0;
      let currentOpacity = 1.0;

      if (p < 0.16) {
        // STAGE 1 (Home Section):
        // Cap is docked naturally on the avatar's head, following head movements
        targetPosX = headPos.x;
        targetPosY = headPos.y + 0.02;
        targetPosZ = headPos.z;
        targetRotX = headRot.x - 0.05;
        targetRotY = headRot.y;
        targetRotZ = headRot.z;
        targetScale = 1.0;
        currentOpacity = 1.0;
      } else if (p < 0.85) {
        // STAGE 2 (While Scrolling: About, Skills, Projects):
        // Detaches smoothly from avatar, emerges from behind, and floats through background
        const detachBlend = THREE.MathUtils.clamp((p - 0.16) / 0.10, 0, 1);

        let flightX = 1.25;
        let flightY = 0.25;
        let flightZ = 0.65;
        let flightRotX = 0.25 + Math.sin(time * 0.8) * 0.15;
        let flightRotY = time * 0.45 + p * 3.5;
        let flightRotZ = -0.15 + Math.cos(time * 0.7) * 0.1;

        if (p < 0.40) {
          // About Section: floats to the right background
          flightX = 1.20;
          flightY = 0.20 + Math.sin(time * 1.2) * 0.08;
          flightZ = 0.60;
        } else if (p < 0.65) {
          // Skills Section: floats to left background
          const t = (p - 0.40) / 0.25;
          flightX = THREE.MathUtils.lerp(1.20, -1.15, t);
          flightY = THREE.MathUtils.lerp(0.20, 0.35, t) + Math.sin(time * 1.2) * 0.08;
          flightZ = THREE.MathUtils.lerp(0.60, 0.70, t);
        } else {
          // Projects Section: floats to upper-right background
          const t = (p - 0.65) / 0.20;
          flightX = THREE.MathUtils.lerp(-1.15, 1.05, t);
          flightY = THREE.MathUtils.lerp(0.35, -0.10, t) + Math.sin(time * 1.2) * 0.08;
          flightZ = THREE.MathUtils.lerp(0.70, 0.80, t);
        }

        // Smooth transition from head dock to flight
        targetPosX = THREE.MathUtils.lerp(headPos.x, flightX, detachBlend);
        targetPosY = THREE.MathUtils.lerp(headPos.y + 0.02, flightY, detachBlend);
        targetPosZ = THREE.MathUtils.lerp(headPos.z, flightZ, detachBlend);

        targetRotX = THREE.MathUtils.lerp(headRot.x - 0.05, flightRotX, detachBlend);
        targetRotY = THREE.MathUtils.lerp(headRot.y, flightRotY, detachBlend);
        targetRotZ = THREE.MathUtils.lerp(headRot.z, flightRotZ, detachBlend);

        targetScale = 1.0;
        currentOpacity = 1.0;
      } else {
        // STAGE 3 (Final Contact Section):
        // Cap moves toward camera, gradually becomes larger, fills the screen, then disappears smoothly
        const contactT = THREE.MathUtils.clamp((p - 0.85) / 0.15, 0, 1);

        // Center smoothly and fly into camera
        targetPosX = THREE.MathUtils.lerp(1.05, 0.0, contactT);
        targetPosY = THREE.MathUtils.lerp(-0.10, 0.12, contactT);
        // Camera is at Z = 3.8, cap flies from Z = 0.80 up to Z = 3.35!
        targetPosZ = THREE.MathUtils.lerp(0.80, 3.35, contactT);

        // Dramatic expansion: 1.0 -> 4.2
        targetScale = THREE.MathUtils.lerp(1.0, 4.2, contactT);

        // 3D rotation facing viewer as it approaches
        targetRotX = THREE.MathUtils.lerp(0.25, -0.12, contactT);
        targetRotY = THREE.MathUtils.lerp(time * 0.45, 0.25, contactT);
        targetRotZ = THREE.MathUtils.lerp(-0.15, 0.0, contactT);

        // Fade out smoothly as it covers screen (transition)
        if (contactT > 0.75) {
          currentOpacity = THREE.MathUtils.clamp((1.0 - contactT) / 0.25, 0, 1);
        } else {
          currentOpacity = 1.0;
        }
      }

      // Smooth damping interpolation
      const dampSpeed = p < 0.16 ? 12.0 : 4.5;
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

      if (Math.abs(capOpacity - currentOpacity) > 0.05) {
        setCapOpacity(currentOpacity);
      }
    }

    // -------------------------------------------------------------
    // 3. Intuitive Camera Parallax Response (Restrained & Elegant)
    // -------------------------------------------------------------
    const targetCamX = mouse.x * 0.24;
    const targetCamY = 0.2 + mouse.y * 0.15;
    state.camera.position.x = THREE.MathUtils.damp(state.camera.position.x, targetCamX, 3.5, delta);
    state.camera.position.y = THREE.MathUtils.damp(state.camera.position.y, targetCamY, 3.5, delta);
    state.camera.lookAt(0, 0.1, 0);
  });

  return (
    <>
      <LightingRig intensityMultiplier={1.0} />
      <DustParticles count={75} />
      <FloorGrid />

      {/* Main Upper-Body 3D Avatar Container */}
      <group ref={avatarGroupRef} name="AVATAR_ROOT_STAGE">
        <VSplatAvatar mouse={mouse} onHeadTransform={handleHeadTransform} />
      </group>

      {/* Storytelling Interactive Cap Asset */}
      <SuppliedCap ref={capRef} isFloating={scrollProgress > 0.16} opacity={capOpacity} />
    </>
  );
}
