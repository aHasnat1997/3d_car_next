"use client";

export default function TestCube() {
  return (
    <mesh>
      <boxGeometry />
      <meshStandardMaterial
        color="#e74c3c" // Primary color
        roughness={0.4} // Less rough = more shine
        metalness={0.7} // More metallic = more reflections
        emissive="#000000" // No self-illumination
        envMapIntensity={1} // Environment reflection strength
      />
    </mesh>
  );
}
