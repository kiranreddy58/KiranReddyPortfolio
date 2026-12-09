import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface CapShatterPiecesProps {
  shatterProgress: number; // 0 (intact) to 1 (completely exploded & vanished)
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
}

interface ShardData {
  initialPos: THREE.Vector3;
  velocity: THREE.Vector3;
  rotAxis: THREE.Vector3;
  rotSpeed: number;
  scale: number;
  geometryType: number; // 0: triangle, 1: tetra, 2: chip
}

export function CapShatterPieces({
  shatterProgress,
  position,
  rotation,
  scale = 1.0,
}: CapShatterPiecesProps) {
  const groupRef = useRef<THREE.Group>(null);
  const meshGroupRef = useRef<THREE.Group>(null);
  const sparkPointsRef = useRef<THREE.Points>(null);

  const shardCount = 88;
  const shards: ShardData[] = useMemo(() => {
    const list: ShardData[] = [];
    for (let i = 0; i < shardCount; i++) {
      const u = Math.random();
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.2) * Math.PI * 0.7;

      const radiusX = 0.16 * Math.cbrt(u);
      const radiusY = 0.12 * Math.cbrt(u);
      const radiusZ = 0.20 * Math.cbrt(u);

      const x = radiusX * Math.cos(theta) * Math.cos(phi);
      const y = radiusY * Math.sin(phi) + 0.04;
      const z = radiusZ * Math.sin(theta) * Math.cos(phi) - 0.02;

      const dir = new THREE.Vector3(x, y, z).normalize();
      dir.x += (Math.random() - 0.5) * 0.7;
      dir.y += Math.random() * 0.6 + 0.2;
      dir.z += (Math.random() - 0.3) * 0.8;
      dir.normalize();

      const speed = 1.4 + Math.random() * 3.2;
      const velocity = dir.multiplyScalar(speed);

      const rotAxis = new THREE.Vector3(
        Math.random() - 0.5,
        Math.random() - 0.5,
        Math.random() - 0.5
      ).normalize();

      list.push({
        initialPos: new THREE.Vector3(x, y, z),
        velocity,
        rotAxis,
        rotSpeed: 3.5 + Math.random() * 7.0,
        scale: 0.045 + Math.random() * 0.085,
        geometryType: i % 3,
      });
    }
    return list;
  }, []);

  const geometries = useMemo(() => {
    const triGeom = new THREE.BufferGeometry();
    const triVerts = new Float32Array([
      -0.5, -0.3, 0,
       0.5, -0.3, 0,
       0.0,  0.6, 0.08,
    ]);
    triGeom.setAttribute('position', new THREE.BufferAttribute(triVerts, 3));
    triGeom.computeVertexNormals();

    const tetraGeom = new THREE.TetrahedronGeometry(0.5);

    const chipGeom = new THREE.BufferGeometry();
    const chipVerts = new Float32Array([
      -0.4, -0.2, 0,
       0.4, -0.2, 0,
       0.3,  0.3, 0.04,
      -0.4, -0.2, 0,
       0.3,  0.3, 0.04,
      -0.3,  0.3, 0.04,
    ]);
    chipGeom.setAttribute('position', new THREE.BufferAttribute(chipVerts, 3));
    chipGeom.computeVertexNormals();

    return [triGeom, tetraGeom, chipGeom];
  }, []);

  // Premium obsidian slate material for shards
  const shardMaterial = useMemo(() => {
    return new THREE.MeshStandardMaterial({
      color: new THREE.Color('#0f172a'),
      roughness: 0.35,
      metalness: 0.5,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 1.0,
    });
  }, []);

  // Sparkling Ember Particle Cloud
  const sparkData = useMemo(() => {
    const count = 95;
    const positions = new Float32Array(count * 3);
    const velocities: THREE.Vector3[] = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 0.3;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.2;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.3;

      const v = new THREE.Vector3(
        (Math.random() - 0.5) * 2.8,
        Math.random() * 2.4 + 0.6,
        (Math.random() - 0.5) * 2.8
      );
      velocities.push(v);
    }
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    const mat = new THREE.PointsMaterial({
      color: new THREE.Color('#0284c7'),
      size: 0.05,
      transparent: true,
      opacity: 1.0,
      depthWrite: false,
    });

    return { geom, mat, velocities, count };
  }, []);

  useFrame(() => {
    if (!meshGroupRef.current) return;

    const p = THREE.MathUtils.clamp(shatterProgress, 0, 1);
    const isVisible = p > 0.001 && p < 1.0;
    meshGroupRef.current.visible = isVisible;

    if (!isVisible) return;

    const alpha = Math.max(0, 1.0 - Math.pow(p, 1.1));
    shardMaterial.opacity = alpha;
    shardMaterial.needsUpdate = true;

    sparkData.mat.opacity = Math.max(0, (1.0 - p) * 1.5);
    sparkData.mat.needsUpdate = true;

    const children = meshGroupRef.current.children;
    for (let i = 0; i < shards.length; i++) {
      const shard = shards[i];
      const mesh = children[i] as THREE.Mesh;
      if (!mesh) continue;

      const currentPos = shard.initialPos
        .clone()
        .addScaledVector(shard.velocity, p * 2.8);

      mesh.position.copy(currentPos);

      mesh.rotation.x = shard.rotAxis.x * shard.rotSpeed * p * 7;
      mesh.rotation.y = shard.rotAxis.y * shard.rotSpeed * p * 7;
      mesh.rotation.z = shard.rotAxis.z * shard.rotSpeed * p * 7;

      const currentScale = shard.scale * Math.max(0.001, 1.0 - Math.pow(p, 1.3));
      mesh.scale.set(currentScale, currentScale, currentScale);
    }

    if (sparkPointsRef.current) {
      const posAttr = sparkData.geom.attributes.position as THREE.BufferAttribute;
      const arr = posAttr.array as Float32Array;
      for (let i = 0; i < sparkData.count; i++) {
        const vel = sparkData.velocities[i];
        arr[i * 3] = vel.x * p * 3.4;
        arr[i * 3 + 1] = vel.y * p * 3.4;
        arr[i * 3 + 2] = vel.z * p * 3.4;
      }
      posAttr.needsUpdate = true;
    }
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      scale={scale}
      visible={shatterProgress > 0.001 && shatterProgress < 1.0}
    >
      <group ref={meshGroupRef}>
        {shards.map((shard, idx) => (
          <mesh
            key={idx}
            geometry={geometries[shard.geometryType]}
            material={shardMaterial}
            castShadow
          />
        ))}
      </group>

      <points
        ref={sparkPointsRef}
        geometry={sparkData.geom}
        material={sparkData.mat}
      />
    </group>
  );
}
