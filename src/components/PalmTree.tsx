type PalmTreeProps = {
  position: [number, number, number]
  scale?: number
}

export default function PalmTree({ position, scale = 1 }: PalmTreeProps) {
  const leaves = Array.from({ length: 7 }, (_, index) => ({
    rotation: [0.35, (index / 7) * Math.PI * 2, -0.25] as [number, number, number],
    color: index % 2 ? '#277b58' : '#3b9b68',
  }))

  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 1.15, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.2, 2.3, 8]} />
        <meshStandardMaterial color="#79583d" roughness={0.92} />
      </mesh>
      <group position={[0, 2.25, 0]}>
        {leaves.map((leaf, index) => (
          <group key={index} rotation={leaf.rotation}>
            <mesh position={[0, 0.48, 0]} rotation={[0, 0, -0.42]} castShadow>
              <coneGeometry args={[0.18, 1.35, 5]} />
              <meshStandardMaterial color={leaf.color} roughness={0.8} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}
