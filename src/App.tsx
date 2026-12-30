import { useState } from 'react'
import IslandScene from './components/IslandScene'
import { zones, type ZoneName } from './data/zones'

export default function App() {
  const [selected, setSelected] = useState<ZoneName | null>(null)
  const [showGuide, setShowGuide] = useState(true)
  const selectedZone = zones.find((zone) => zone.name === selected)

  return (
    <main className="app-shell">
      <div className="scene-wrap">
        <IslandScene
          selectedZone={selected}
          onSelect={setSelected}
          onClearSelection={() => setSelected(null)}
        />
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

      <aside className="zone-panel" aria-label="Campus directory">
        <div className="panel-kicker">CAMPUS DIRECTORY</div>
        {zones.map((zone, index) => (
          <button
            className={selected === zone.name ? 'zone-row active' : 'zone-row'}
            key={zone.id}
            onClick={() => setSelected(zone.name)}
            aria-pressed={selected === zone.name}
          >
            <span className="zone-index">0{index + 1}</span>
            <span>{zone.name}</span>
            <span className="zone-arrow">↗</span>
          </button>
        ))}
        {selectedZone && (
          <div className="zone-detail">
            <div className="panel-kicker">SELECTED DESTINATION</div>
            <strong>{selectedZone.name}</strong>
            <p>{selectedZone.detail}</p>
            <div className="panel-kicker">PLANNED SPACES</div>
            <ul className="room-list">
              {selectedZone.rooms.map((room) => <li key={room.id}>{room.name}</li>)}
            </ul>
            <button className="clear-button" onClick={() => setSelected(null)}>Clear selection</button>
          </div>
        )}
      </aside>

      {showGuide && (
        <div className="guide-pill">
          <span>✦</span> DRAG TO ROTATE <i /> PINCH OR SCROLL TO ZOOM
          <button onClick={() => setShowGuide(false)} aria-label="Dismiss guide">×</button>
        </div>
      )}
      <footer className="bottom-bar">
        <span>DESIGNED FOR DISCOVERY</span>
        <span>01 / THE LIVING CAMPUS</span>
        <span>BUILT WITH THREE.JS</span>
      </footer>
    </main>
  )
}
