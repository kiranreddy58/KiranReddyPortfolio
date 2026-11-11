export function FloorGrid() {

  return (
    <group position={[0, -2.1, 0]}>
      {/* Subtle Circular Studio Pedestal */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[5, 64]} />
        <meshStandardMaterial
          color="#06080d"
          roughness={0.82}
          metalness={0.2}
          transparent
          opacity={0.7}
        />
      </mesh>

      {/* Cyber/Luxury subtle grid ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[2.2, 2.22, 64]} />
        <meshBasicMaterial color="#647FA8" transparent opacity={0.15} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[3.8, 3.82, 64]} />
        <meshBasicMaterial color="#647FA8" transparent opacity={0.08} />
      </mesh>
    </group>
  );
}
