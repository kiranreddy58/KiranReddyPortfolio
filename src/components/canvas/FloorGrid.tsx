export function FloorGrid() {
  return (
    <group position={[0, -2.1, 0]}>
      {/* Subtle Platinum Studio Pedestal for White Theme */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <circleGeometry args={[5.2, 64]} />
        <meshStandardMaterial
          color="#f8fafc"
          roughness={0.9}
          metalness={0.05}
          transparent
          opacity={0.8}
        />
      </mesh>

      {/* Elegant Architectural Rings */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[2.2, 2.22, 64]} />
        <meshBasicMaterial color="#94a3b8" transparent opacity={0.2} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, 0]}>
        <ringGeometry args={[3.8, 3.82, 64]} />
        <meshBasicMaterial color="#94a3b8" transparent opacity={0.12} />
      </mesh>
    </group>
  );
}
