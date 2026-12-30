import { useState } from 'react'
import { Html } from '@react-three/drei'
import type { ThreeEvent } from '@react-three/fiber'
import type { ZoneName } from '../data/zones'

type BuildingProps = {
  position: [number, number, number]
  width: number
  height: number
  color: string
  label: ZoneName
  selected: boolean
  onSelect: (zone: ZoneName) => void
}

export default function Building({
  position,
  width,
  height,
  color,
  label,
  selected,
  onSelect,
}: BuildingProps) {
  const [hovered, setHovered] = useState(false)

  const handleSelect = (event: ThreeEvent<MouseEvent>) => {
    event.stopPropagation()
    onSelect(label)
  }

  const handlePointerOver = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    setHovered(true)
    document.body.style.cursor = 'pointer'
  }

  const handlePointerOut = () => {
    setHovered(false)
    document.body.style.cursor = 'auto'
  }

  return (
    <group
      position={position}
      onClick={handleSelect}
      onPointerOver={handlePointerOver}
      onPointerOut={handlePointerOut}
    >
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow>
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
          color={selected ? '#d8fff0' : '#b6e6d8'}
          emissive={selected ? '#8af5d1' : '#5bc7ae'}
          emissiveIntensity={selected ? 0.95 : hovered ? 0.55 : 0.18}
        />
      </mesh>
      <mesh position={[0, height + 0.07, 0]}>
        <boxGeometry args={[width + 0.25, 0.12, 2.45]} />
        <meshStandardMaterial
          color={selected ? '#fff0bd' : '#d5c69b'}
          emissive={selected ? '#d7a94f' : '#000000'}
          emissiveIntensity={selected ? 0.35 : 0}
          metalness={0.45}
          roughness={0.35}
        />
      </mesh>
      <Html position={[0, height + 0.45, 0]} center distanceFactor={13} style={{ pointerEvents: 'none' }}>
        <div className="building-label">{label}</div>
      </Html>
    </group>
  )
}
