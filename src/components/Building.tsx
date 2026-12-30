import { useState } from 'react'
import { Html } from '@react-three/drei'
import type { ZoneName } from '../data/zones'

type BuildingProps = {
  position: [number, number, number]
  width: number
  height: number
  color: string
  label: ZoneName
}

export default function Building({ position, width, height, color, label }: BuildingProps) {
  const [hovered, setHovered] = useState(false)

  return (
    <group position={position}>
      <mesh
        position={[0, height / 2, 0]}
        castShadow
        receiveShadow
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        <boxGeometry args={[width, height, 2.2]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.2}
          metalness={0.18}
          transmission={0.12}
          transparent
          opacity={0.94}
        />
      </mesh>
      <mesh position={[0, height / 2, 1.115]}>
        <planeGeometry args={[width * 0.82, height * 0.76]} />
        <meshStandardMaterial
          color="#b6e6d8"
          emissive="#5bc7ae"
          emissiveIntensity={hovered ? 0.55 : 0.18}
        />
      </mesh>
      <mesh position={[0, height + 0.07, 0]}>
        <boxGeometry args={[width + 0.25, 0.12, 2.45]} />
        <meshStandardMaterial color="#d5c69b" metalness={0.45} roughness={0.35} />
      </mesh>
      <Html position={[0, height + 0.45, 0]} center distanceFactor={13} style={{ pointerEvents: 'none' }}>
        <div className="building-label">{label}</div>
      </Html>
    </group>
  )
}
