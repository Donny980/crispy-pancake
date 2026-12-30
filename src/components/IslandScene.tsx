import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Sparkles } from '@react-three/drei'
import Building from './Building'
import CameraRig from './CameraRig'
import PalmTree from './PalmTree'
import { zones, type ZoneName } from '../data/zones'

type IslandSceneProps = {
  selectedZone: ZoneName | null
  onSelect: (zone: ZoneName) => void
}

type PalmPlacement = {
  position: [number, number, number]
  scale: number
}

const palms: PalmPlacement[] = [
  { position: [-8, 0, -5], scale: 1.1 },
  { position: [-7, 0, 4], scale: 0.85 },
  { position: [7, 0, 4], scale: 1 },
  { position: [8, 0, -5], scale: 1.15 },
  { position: [-2, 0, 7], scale: 0.72 },
  { position: [3, 0, 7], scale: 0.8 },
  { position: [-9, 0, 0], scale: 0.75 },
  { position: [9, 0, 0], scale: 0.85 },
]

const defaultFocus = {
  position: [13, 10, 15] as [number, number, number],
  target: [0, 1.2, 0] as [number, number, number],
}

export default function IslandScene({ selectedZone, onSelect }: IslandSceneProps) {
  const selected = zones.find((zone) => zone.name === selectedZone)
  const focus = selected?.camera ?? defaultFocus

  return (
    <Canvas shadows camera={{ position: defaultFocus.position, fov: 42 }} dpr={[1, 1.5]}>
      <color attach="background" args={['#9bd6cc']} />
      <fog attach="fog" args={['#9bd6cc', 18, 42]} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[-8, 12, 7]} intensity={2.1} castShadow shadow-mapSize={[1536, 1536]} />
      <Environment preset="sunset" />
      <Sparkles count={55} scale={[24, 8, 24]} size={2} speed={0.18} color="#fff0bd" />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.18, 0]} receiveShadow>
        <circleGeometry args={[14, 96]} />
        <meshStandardMaterial color="#e8d5a5" roughness={0.95} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.32, 0]}>
        <circleGeometry args={[42, 96]} />
        <meshPhysicalMaterial color="#2e9f9b" roughness={0.24} metalness={0.12} />
      </mesh>
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <cylinderGeometry args={[8.2, 9.5, 0.35, 64]} />
        <meshStandardMaterial color="#5eaa75" roughness={1} />
      </mesh>

      {zones.map((zone) => (
        <Building
          key={zone.id}
          position={zone.position}
          width={zone.building.width}
          height={zone.building.height}
          color={zone.building.color}
          label={zone.name}
          selected={selectedZone === zone.name}
          onSelect={onSelect}
        />
      ))}

      <mesh position={[0, 0.35, 2.9]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.45, 1.72, 64]} />
        <meshStandardMaterial color="#e6c77e" emissive="#b88a36" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, 0.08, 2.9]}>
        <cylinderGeometry args={[1.42, 1.42, 0.16, 64]} />
        <meshStandardMaterial color="#d9e9dc" roughness={0.35} />
      </mesh>

      {palms.map((palm, index) => (
        <PalmTree key={index} position={palm.position} scale={palm.scale} />
      ))}

      {zones.map((zone) => (
        <mesh
          key={zone.id}
          position={[zone.position[0], zone.building.height + 0.25, zone.position[2]]}
          onClick={(event) => {
            event.stopPropagation()
            onSelect(zone.name)
          }}
          onPointerOver={(event) => {
            event.stopPropagation()
            document.body.style.cursor = 'pointer'
          }}
          onPointerOut={() => {
            document.body.style.cursor = 'auto'
          }}
        >
          <sphereGeometry args={[0.24, 20, 20]} />
          <meshStandardMaterial color="#f6d58a" emissive="#f6b84c" emissiveIntensity={1.1} />
        </mesh>
      ))}

      <Float speed={1.2} floatIntensity={0.2}>
        <mesh position={[0, 5.9, -1.5]}>
          <torusGeometry args={[1.0, 0.025, 8, 64]} />
          <meshStandardMaterial color="#fff1c9" emissive="#fff1c9" emissiveIntensity={1.4} />
        </mesh>
      </Float>
      <ContactShadows position={[0, 0.02, 0]} opacity={0.3} scale={25} blur={2.5} far={8} />
      <CameraRig focus={focus} />
    </Canvas>
  )
}
