import { useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, Float, Html, OrbitControls, Sparkles } from '@react-three/drei'

type ZoneName = 'Innovation Lab' | 'Command Center' | 'Ocean Lounge'
type PalmPlacement = { position: [number, number, number]; scale: number }

const zones: { name: ZoneName; detail: string; position: [number, number, number] }[] = [
  { name: 'Innovation Lab', detail: 'A future home for experiments, prototypes, and new ideas.', position: [-4.2, 1.2, -1.2] },
  { name: 'Command Center', detail: 'The operational heart of the headquarters.', position: [0, 2.2, -1.4] },
  { name: 'Ocean Lounge', detail: 'A quiet place to think, recharge, and connect.', position: [4.1, 1.15, -1.1] },
]

const palms: PalmPlacement[] = [
  { position: [-8, 0, -5], scale: 1.1 }, { position: [-7, 0, 4], scale: 0.85 },
  { position: [7, 0, 4], scale: 1 }, { position: [8, 0, -5], scale: 1.15 },
  { position: [-2, 0, 7], scale: 0.72 }, { position: [3, 0, 7], scale: 0.8 },
  { position: [-9, 0, 0], scale: 0.75 }, { position: [9, 0, 0], scale: 0.85 },
]

function PalmTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const leaves = Array.from({ length: 7 }, (_, index) => {
    const angle = (index / 7) * Math.PI * 2
    return { rotation: [0.35, angle, -0.25] as [number, number, number] }
  })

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
              <meshStandardMaterial color={index % 2 ? '#277b58' : '#3b9b68'} roughness={0.8} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  )
}

function Building({ position, width, height, color, label }: {
  position: [number, number, number]; width: number; height: number; color: string; label: ZoneName
}) {
  const [hovered, setHovered] = useState(false)
  return (
    <group position={position}>
      <mesh position={[0, height / 2, 0]} castShadow receiveShadow
        onPointerOver={() => setHovered(true)} onPointerOut={() => setHovered(false)}>
        <boxGeometry args={[width, height, 2.2]} />
        <meshPhysicalMaterial color={color} roughness={0.2} metalness={0.18} transmission={0.12} transparent opacity={0.94} />
      </mesh>
      <mesh position={[0, height / 2, 1.115]}>
        <planeGeometry args={[width * 0.82, height * 0.76]} />
        <meshStandardMaterial color="#b6e6d8" emissive="#5bc7ae" emissiveIntensity={hovered ? 0.55 : 0.18} />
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

function IslandScene({ onSelect }: { onSelect: (zone: ZoneName) => void }) {
  return (
    <>
      <color attach="background" args={['#9bd6cc']} />
      <fog attach="fog" args={['#9bd6cc', 18, 42]} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[-8, 12, 7]} intensity={2.1} castShadow shadow-mapSize={[2048, 2048]} />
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

      <Building position={[-4.2, 0.05, -1.2]} width={3.1} height={2.4} color="#b8d8cc" label="Innovation Lab" />
      <Building position={[0, 0.05, -1.4]} width={4.1} height={4.1} color="#d8e6d8" label="Command Center" />
      <Building position={[4.1, 0.05, -1.1]} width={3.0} height={2.3} color="#b7d5ca" label="Ocean Lounge" />

      <mesh position={[0, 0.35, 2.9]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.45, 1.72, 64]} />
        <meshStandardMaterial color="#e6c77e" emissive="#b88a36" emissiveIntensity={0.25} />
      </mesh>
      <mesh position={[0, 0.08, 2.9]}>
        <cylinderGeometry args={[1.42, 1.42, 0.16, 64]} />
        <meshStandardMaterial color="#d9e9dc" roughness={0.35} />
      </mesh>

      {palms.map((palm, index) => <PalmTree key={index} position={palm.position} scale={palm.scale} />)}

      {zones.map((zone) => (
        <mesh key={zone.name} position={zone.position} onClick={() => onSelect(zone.name)}>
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
      <OrbitControls makeDefault minDistance={9} maxDistance={27} maxPolarAngle={Math.PI / 2.05} target={[0, 1.2, 0]} enableDamping dampingFactor={0.06} />
    </>
  )
}

export default function App() {
  const [selected, setSelected] = useState<ZoneName | null>(null)
  const [showGuide, setShowGuide] = useState(true)
  const detail = zones.find((zone) => zone.name === selected)?.detail

  return (
    <main className="app-shell">
      <div className="scene-wrap">
        <Canvas shadows camera={{ position: [13, 10, 15], fov: 42 }} dpr={[1, 1.7]}>
          <IslandScene onSelect={setSelected} />
        </Canvas>
      </div>

      <header className="topbar">
        <a className="brand" href="#" aria-label="Tropical AI Headquarters home">
          <span className="brand-mark">T</span>
          <span><strong>TROPICAL</strong><small>AI HEADQUARTERS</small></span>
        </a>
        <div className="top-status"><span className="status-dot" /> WORLD ONLINE</div>
      </header>

      <section className="hero-copy">
        <p className="eyebrow">YOUR IDEAS HAVE A HOME</p>
        <h1>A new world<br /><em>is taking shape.</em></h1>
        <p className="hero-description">An open campus for imagination, invention, and intelligent collaboration.</p>
        <button className="explore-button" onClick={() => setShowGuide((value) => !value)}>
          {showGuide ? 'EXPLORE THE CAMPUS' : 'SHOW EXPLORATION GUIDE'} <span>↗</span>
        </button>
      </section>

      <aside className="zone-panel">
        <div className="panel-kicker">CAMPUS DIRECTORY</div>
        {zones.map((zone, index) => (
          <button className={selected === zone.name ? 'zone-row active' : 'zone-row'} key={zone.name} onClick={() => setSelected(zone.name)}>
            <span className="zone-index">0{index + 1}</span><span>{zone.name}</span><span className="zone-arrow">↗</span>
          </button>
        ))}
        {selected && (
          <div className="zone-detail">
            <div className="panel-kicker">SELECTED DESTINATION</div>
            <strong>{selected}</strong>
            <p>{detail}</p>
            <button className="clear-button" onClick={() => setSelected(null)}>Clear selection</button>
          </div>
        )}
      </aside>

      {showGuide && (
        <div className="guide-pill"><span>✦</span> DRAG TO ROTATE <i /> PINCH OR SCROLL TO ZOOM <button onClick={() => setShowGuide(false)} aria-label="Dismiss guide">×</button></div>
      )}
      <footer className="bottom-bar"><span>DESIGNED FOR DISCOVERY</span><span>01 / THE LIVING CAMPUS</span><span>BUILT WITH THREE.JS</span></footer>
    </main>
  )
}