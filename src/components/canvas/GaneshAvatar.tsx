import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { useGLTF } from '@react-three/drei';

interface GaneshAvatarProps {
  useGlb?: boolean;
  mouse: { x: number; y: number };
  onHeadTransform?: (position: THREE.Vector3, rotation: THREE.Euler) => void;
}

export function GaneshAvatar({ useGlb = false, mouse, onHeadTransform }: GaneshAvatarProps) {
  const avatarGroupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftEyeRef = useRef<THREE.Group>(null);
  const rightEyeRef = useRef<THREE.Group>(null);
  const leftEyelidRef = useRef<THREE.Mesh>(null);
  const rightEyelidRef = useRef<THREE.Mesh>(null);
  const chestRef = useRef<THREE.Group>(null);

  // Blinking state
  const blinkState = useRef({
    nextBlinkTime: 2.0,
    isBlinking: false,
    blinkDuration: 0.16,
    blinkStartTime: 0,
  });

  // Attempt GLB load
  let glbScene: THREE.Group | null = null;
  try {
    const gltf = useGLTF('/models/ganesh_avatar.glb');
    glbScene = gltf.scene;
  } catch {
    glbScene = null;
  }

  // Realistic Materials calibrated to reference image
  const mats = useMemo(() => {
    return {
      skin: new THREE.MeshStandardMaterial({
        color: 0x8e4f37, // Warm medium brown skin tone
        roughness: 0.44,
        metalness: 0.04,
      }),
      skinLight: new THREE.MeshStandardMaterial({
        color: 0xa8644c, // Subtle highlight areas
        roughness: 0.48,
        metalness: 0.04,
      }),
      hoodie: new THREE.MeshStandardMaterial({
        color: 0x0a0c14, // Deep dark navy black fabric
        roughness: 0.88,
        metalness: 0.02,
      }),
      hoodieSeam: new THREE.MeshStandardMaterial({
        color: 0x141b2c,
        roughness: 0.78,
        metalness: 0.06,
      }),
      whiteEmblem: new THREE.MeshStandardMaterial({
        color: 0xf4f6fb, // Crisp white emblem
        roughness: 0.22,
        metalness: 0.3,
      }),
      hair: new THREE.MeshStandardMaterial({
        color: 0x0a090c, // Short clean black hair
        roughness: 0.82,
        metalness: 0.08,
      }),
      sclera: new THREE.MeshStandardMaterial({
        color: 0xf8f8fc,
        roughness: 0.1,
        metalness: 0.0,
      }),
      iris: new THREE.MeshStandardMaterial({
        color: 0x3d1a08, // Rich almond brown iris
        roughness: 0.08,
        metalness: 0.05,
      }),
      pupil: new THREE.MeshBasicMaterial({
        color: 0x050405,
      }),
      metalAglet: new THREE.MeshStandardMaterial({
        color: 0xa8b0bd, // Brushed silver aglets
        roughness: 0.25,
        metalness: 0.88,
      }),
    };
  }, []);

  useFrame((state, delta) => {
    const time = state.clock.getElapsedTime();

    // 1. Natural Idle Breathing (Chest expansion & subtle torso oscillation)
    if (chestRef.current) {
      const breath = Math.sin(time * 1.6) * 0.012;
      chestRef.current.position.y = breath * 0.5;
      chestRef.current.scale.set(1 + breath * 0.8, 1 + breath * 1.2, 1 + breath * 0.8);
    }

    // 2. Realistic Head Tracking (Intuitive gaze direction matching cursor)
    if (headRef.current) {
      // Clamped limits: yaw +/- 0.38 rad (~22 deg), pitch +/- 0.22 rad (~13 deg)
      // Moving mouse right (mouse.x > 0) turns head right (positive yaw)
      const targetYaw = THREE.MathUtils.clamp(mouse.x * 0.38, -0.42, 0.42);
      // Moving mouse up (mouse.y > 0) tilts head up (negative pitch in Three.js)
      const targetPitch = THREE.MathUtils.clamp(-mouse.y * 0.22, -0.25, 0.25);
      const targetRoll = mouse.x * 0.05;

      headRef.current.rotation.y = THREE.MathUtils.damp(headRef.current.rotation.y, targetYaw, 5.0, delta);
      headRef.current.rotation.x = THREE.MathUtils.damp(headRef.current.rotation.x, targetPitch, 5.0, delta);
      headRef.current.rotation.z = THREE.MathUtils.damp(headRef.current.rotation.z, targetRoll, 5.0, delta);

      // Report head world transform for cap docking calculations
      if (onHeadTransform) {
        const headWorldPos = new THREE.Vector3();
        headRef.current.getWorldPosition(headWorldPos);
        onHeadTransform(headWorldPos, headRef.current.rotation);
      }
    }

    // 3. Smooth Gaze / Eye Tracking (Intuitive pupil follow)
    const eyeYaw = THREE.MathUtils.clamp(mouse.x * 0.28, -0.35, 0.35);
    const eyePitch = THREE.MathUtils.clamp(-mouse.y * 0.20, -0.25, 0.25);

    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.rotation.y = THREE.MathUtils.damp(leftEyeRef.current.rotation.y, eyeYaw, 8.0, delta);
      leftEyeRef.current.rotation.x = THREE.MathUtils.damp(leftEyeRef.current.rotation.x, eyePitch, 8.0, delta);

      rightEyeRef.current.rotation.y = THREE.MathUtils.damp(rightEyeRef.current.rotation.y, eyeYaw, 8.0, delta);
      rightEyeRef.current.rotation.x = THREE.MathUtils.damp(rightEyeRef.current.rotation.x, eyePitch, 8.0, delta);
    }

    // 4. Natural Blinking Animation
    const bState = blinkState.current;
    if (!bState.isBlinking && time >= bState.nextBlinkTime) {
      bState.isBlinking = true;
      bState.blinkStartTime = time;
      // Next blink in 2.5 - 5.5 seconds
      bState.nextBlinkTime = time + 2.5 + Math.random() * 3.0;
    }

    if (bState.isBlinking) {
      const elapsed = time - bState.blinkStartTime;
      const progress = elapsed / bState.blinkDuration;

      if (progress >= 1.0) {
        bState.isBlinking = false;
        if (leftEyelidRef.current && rightEyelidRef.current) {
          leftEyelidRef.current.scale.y = 0.001;
          rightEyelidRef.current.scale.y = 0.001;
        }
      } else {
        // Bell-curve eyelid blink
        const blinkAmount = Math.sin(progress * Math.PI);
        const lidScale = THREE.MathUtils.lerp(0.001, 1.1, blinkAmount);
        if (leftEyelidRef.current && rightEyelidRef.current) {
          leftEyelidRef.current.scale.y = lidScale;
          rightEyelidRef.current.scale.y = lidScale;
        }
      }
    }
  });

  return (
    <group ref={avatarGroupRef} position={[0, -0.9, 0]} name="GANESH_AVATAR_CONTAINER">
      {useGlb && glbScene ? (
        <primitive object={glbScene.clone()} />
      ) : (
        <group name="PROCEDURAL_AVATAR">
          {/* ============================================================== */}
          {/* CHEST & HOODIE TORSO                                           */}
          {/* ============================================================== */}
          <group ref={chestRef} name="TORSO_BUST">
            {/* Main Upper Torso */}
            <mesh material={mats.hoodie} position={[0, 0.0, 0]} scale={[1.22, 1.15, 0.75]}>
              <sphereGeometry args={[0.72, 36, 26]} />
            </mesh>

            {/* Front Chest Pad Layer */}
            <mesh material={mats.hoodie} position={[0, 0.12, 0.22]} scale={[1.15, 0.85, 0.55]}>
              <sphereGeometry args={[0.55, 28, 20]} />
            </mesh>

            {/* Left & Right Shoulders with Athletic Silhouette */}
            {[-1, 1].map((side) => (
              <group key={`shoulder-${side}`} position={[side * 0.92, 0.26, -0.04]}>
                <mesh material={mats.hoodie} scale={[0.92, 1.05, 0.88]}>
                  <sphereGeometry args={[0.38, 24, 18]} />
                </mesh>
                {/* Arm / Sleeve */}
                <mesh material={mats.hoodie} position={[side * 0.14, -0.52, 0]} rotation={[0, 0, side * 0.18]}>
                  <cylinderGeometry args={[0.26, 0.21, 0.95, 24]} />
                </mesh>
                {/* White Angular Sleeve Piping Detail (Matches reference image!) */}
                <mesh material={mats.whiteEmblem} position={[side * 0.26, -0.4, 0.08]} rotation={[0, 0, side * 0.2]}>
                  <cylinderGeometry args={[0.016, 0.016, 0.82, 16]} />
                </mesh>
              </group>
            ))}

            {/* Deep Rear Hood Volume resting on shoulders */}
            <mesh material={mats.hoodie} position={[0, 0.62, -0.16]} scale={[1.05, 0.68, 0.92]}>
              <sphereGeometry args={[0.54, 30, 22]} />
            </mesh>

            {/* Hood Collar Seam Piping around neck */}
            <mesh material={mats.hoodieSeam} position={[0, 0.72, 0.06]} rotation={[0.3, 0, 0]}>
              <torusGeometry args={[0.34, 0.038, 16, 32]} />
            </mesh>

            {/* Neck (Skin) */}
            <mesh material={mats.skin} position={[0, 0.75, -0.01]}>
              <cylinderGeometry args={[0.19, 0.23, 0.44, 28]} />
            </mesh>

            {/* Hoodie Drawstrings with Brushed Metal Aglets */}
            {[-0.14, 0.14].map((xPos, idx) => (
              <group key={`drawstring-${idx}`} position={[xPos, 0.44, 0.34]}>
                {/* Silver Metal Eyelet Ring */}
                <mesh material={mats.metalAglet} position={[0, 0.24, 0]} rotation={[Math.PI / 2, 0, 0]}>
                  <torusGeometry args={[0.024, 0.007, 8, 20]} />
                </mesh>
                {/* String cord */}
                <mesh material={mats.hoodieSeam} position={[0, 0, 0]} rotation={[0, 0, idx === 0 ? 0.05 : -0.05]}>
                  <cylinderGeometry args={[0.011, 0.011, 0.44, 12]} />
                </mesh>
                {/* Cylindrical Metallic Aglet Tip */}
                <mesh material={mats.metalAglet} position={[idx === 0 ? 0.012 : -0.012, -0.25, 0.01]}>
                  <cylinderGeometry args={[0.018, 0.018, 0.095, 16]} />
                </mesh>
              </group>
            ))}

            {/* White Stylized ROG Eye Chest Emblem (Viewer's right / Avatar's left chest) */}
            <group name="Chest_ROG_Logo" position={[0.36, 0.4, 0.36]} rotation={[-0.08, -0.28, -0.12]}>
              {/* Wing Swoop */}
              <mesh material={mats.whiteEmblem} position={[-0.02, 0.02, 0]} rotation={[0, 0, -0.3]} scale={[1.6, 0.38, 0.2]}>
                <sphereGeometry args={[0.08, 18, 12]} />
              </mesh>
              {/* Eye Core */}
              <mesh material={mats.whiteEmblem} position={[0.065, -0.02, 0.01]} scale={[1.0, 0.5, 0.2]}>
                <sphereGeometry args={[0.038, 14, 10]} />
              </mesh>
            </group>
          </group>

          {/* ============================================================== */}
          {/* HEAD & FACIAL RIG (Rotates smoothly towards mouse)             */}
          {/* ============================================================== */}
          <group ref={headRef} position={[0, 1.05, 0]} name="HEAD_RIG">
            {/* Cranium / Head Base */}
            <mesh material={mats.skin} position={[0, 0.02, 0]} scale={[0.88, 1.06, 0.96]}>
              <sphereGeometry args={[0.36, 40, 32]} />
            </mesh>

            {/* Jaw & Chin Structure */}
            <mesh material={mats.skin} position={[0, -0.16, 0.12]} scale={[0.84, 0.74, 0.76]}>
              <sphereGeometry args={[0.24, 26, 20]} />
            </mesh>

            {/* Cheeks */}
            {[-1, 1].map((s) => (
              <mesh key={`cheek-${s}`} material={mats.skin} position={[s * 0.18, -0.06, 0.22]} scale={[0.7, 0.7, 0.6]}>
                <sphereGeometry args={[0.15, 18, 14]} />
              </mesh>
            ))}

            {/* Ears */}
            {[-1, 1].map((s) => (
              <group key={`ear-${s}`} position={[s * 0.34, 0.02, -0.02]} rotation={[0, s * 0.18, 0]}>
                <mesh material={mats.skin} scale={[0.42, 1.1, 0.8]}>
                  <sphereGeometry args={[0.1, 20, 16]} />
                </mesh>
                <mesh material={mats.skinLight} position={[s * 0.03, -0.01, 0.02]} scale={[0.3, 0.75, 0.55]}>
                  <sphereGeometry args={[0.06, 16, 12]} />
                </mesh>
              </group>
            ))}

            {/* Nose Bridge & Tip */}
            <mesh material={mats.skinLight} position={[0, 0.03, 0.34]} rotation={[-0.15, 0, 0]}>
              <cylinderGeometry args={[0.034, 0.046, 0.17, 18]} />
            </mesh>
            <mesh material={mats.skin} position={[0, -0.06, 0.37]} scale={[0.92, 0.78, 0.86]}>
              <sphereGeometry args={[0.052, 20, 16]} />
            </mesh>

            {/* Neutral Lips */}
            <mesh material={mats.skinLight} position={[0, -0.17, 0.32]} scale={[1.15, 0.4, 0.42]}>
              <sphereGeometry args={[0.078, 22, 14]} />
            </mesh>

            {/* Subtle Mustache Shadow */}
            <mesh material={mats.hair} position={[0, -0.125, 0.35]} scale={[0.9, 0.25, 0.2]}>
              <sphereGeometry args={[0.06, 16, 10]} />
            </mesh>

            {/* ------------------------------------------------------------ */}
            {/* EYES & BROWS                                                 */}
            {/* ------------------------------------------------------------ */}
            {[-1, 1].map((side) => {
              const eyeX = side * 0.125;
              const isLeft = side < 0;

              return (
                <group key={`eye-container-${side}`} position={[eyeX, 0.06, 0.28]}>
                  {/* Sclera Eyeball */}
                  <mesh material={mats.sclera} scale={[0.88, 0.68, 0.76]}>
                    <sphereGeometry args={[0.055, 24, 18]} />
                  </mesh>

                  {/* Pupil/Iris Track Group */}
                  <group ref={isLeft ? leftEyeRef : rightEyeRef} position={[0, 0, 0.028]}>
                    {/* Deep Brown Almond Iris */}
                    <mesh material={mats.iris} scale={[1.0, 1.0, 0.32]}>
                      <sphereGeometry args={[0.027, 20, 16]} />
                    </mesh>
                    {/* Dark Pupil */}
                    <mesh material={mats.pupil} position={[0, 0, 0.012]} scale={[1.0, 1.0, 0.2]}>
                      <sphereGeometry args={[0.013, 14, 12]} />
                    </mesh>
                    {/* Cornea Specular Catchlight */}
                    <mesh material={mats.sclera} position={[0.007, 0.008, 0.016]} scale={[0.3, 0.3, 0.2]}>
                      <sphereGeometry args={[0.01, 10, 8]} />
                    </mesh>
                  </group>

                  {/* Procedural Blinking Eyelid */}
                  <mesh
                    ref={isLeft ? leftEyelidRef : rightEyelidRef}
                    material={mats.skin}
                    position={[0, 0.015, 0.032]}
                    scale={[1.05, 0.001, 0.7]}
                  >
                    <sphereGeometry args={[0.056, 20, 14]} />
                  </mesh>

                  {/* Dark Defined Eyebrow */}
                  <mesh
                    material={mats.hair}
                    position={[0, 0.085, 0.03]}
                    rotation={[0.1, side * 0.24, side * -0.14]}
                  >
                    <cylinderGeometry args={[0.017, 0.012, 0.15, 14]} />
                  </mesh>
                </group>
              );
            })}

            {/* ------------------------------------------------------------ */}
            {/* SHORT BLACK FADE HAIRSTYLE                                    */}
            {/* Beautifully revealed when the ROG cap lifts off!             */}
            {/* ------------------------------------------------------------ */}
            {/* Hair base dome */}
            <mesh material={mats.hair} position={[0, 0.1, -0.02]} scale={[0.91, 1.05, 0.98]}>
              <sphereGeometry args={[0.365, 36, 26]} />
            </mesh>

            {/* Clean fade side tapers */}
            {[-1, 1].map((s) => (
              <mesh key={`hair-fade-${s}`} material={mats.hair} position={[s * 0.26, 0.09, -0.04]} scale={[0.62, 1.12, 0.92]}>
                <sphereGeometry args={[0.21, 20, 16]} />
              </mesh>
            ))}

            {/* Front Hairline Fringe Tufts */}
            {[-3, -2, -1, 0, 1, 2, 3].map((idx) => (
              <mesh
                key={`fringe-${idx}`}
                material={mats.hair}
                position={[idx * 0.062, 0.24, 0.29]}
                scale={[1.15, 0.65, 0.65]}
              >
                <sphereGeometry args={[0.04, 14, 10]} />
              </mesh>
            ))}

            {/* Cap Dock Anchor Joint (For docking alignment) */}
            <group name="CAP_HEAD_DOCK_ANCHOR" position={[0, 0.35, 0.02]} />
          </group>
        </group>
      )}
    </group>
  );
}

useGLTF.preload('/models/ganesh_avatar.glb');
