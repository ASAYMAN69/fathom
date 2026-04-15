import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import GlobeCanvas from '../canvas/GlobeCanvas'
import CableShipCanvas from '../canvas/CableShipCanvas'
import EditorialCards from '../components/EditorialCards'
import { useStore } from '../store/useStore'

const CABLES = [
  { id: 'marea', name: 'MAREA', year: 2017, owners: 'Microsoft + Facebook', length: 8700, capacity: 160 },
  { id: 'seamewe3', name: 'SEA-ME-WE 3', year: 1999, owners: 'Various', length: 39000, capacity: 40 },
  { id: 'jupiter', name: 'JUPITER', year: 2020, owners: 'Various', length: 14000, capacity: 60 },
]

export default function CablesPage() {
  const navigate = useNavigate()
  const { selectedCable, setSelectedCable, setDepth, setCurrentChapter } = useStore()
  const [search, setSearch] = useState('')
  const [showShip, setShowShip] = useState(false)
  
  useEffect(() => {
    setCurrentChapter('02', 'INFRASTRUCTURE')
    setDepth(0)
  }, [setCurrentChapter, setDepth])
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'n') {
        e.preventDefault()
        navigate('/drama')
      } else if (e.key === 'b') {
        e.preventDefault()
        navigate('/descent')
      } else if (e.key === 's') {
        e.preventDefault()
        setShowShip(prev => !prev)
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
        e.preventDefault()
        const idx = CABLES.findIndex(c => c.id === selectedCable)
        if (e.key === 'ArrowRight') {
          setSelectedCable(CABLES[(idx + 1) % CABLES.length]?.id || null)
        } else {
          setSelectedCable(CABLES[(idx - 1 + CABLES.length) % CABLES.length]?.id || null)
        }
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [navigate, selectedCable, setSelectedCable])
  
  const filteredCables = CABLES.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  )
  
  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex flex-1">
        <div className="flex-1 h-screen relative">
          {showShip ? (
            <Canvas>
              <CableShipCanvas />
            </Canvas>
          ) : (
            <Canvas>
              <GlobeCanvas />
            </Canvas>
          )}
          
          <div className="absolute bottom-12 left-8">
            <h2 className="t-display">{showShip ? 'THE BUILDERS' : 'INFRASTRUCTURE'}</h2>
            <p className="t-label mt-2">
              {showShip ? 'The people who build the network' : 'The Hidden Network'}
            </p>
          </div>
          
          <button 
            onClick={() => setShowShip(!showShip)}
            className="absolute top-24 right-8 px-4 py-2 border border-[var(--color-border)] text-[var(--color-text-muted)] t-label hover:border-[var(--color-glow-primary)]"
          >
            {showShip ? '← GLOBE' : 'SHIP →'}
          </button>
        </div>
        
        <div className="w-96 h-screen overflow-y-auto bg-[var(--color-deep)] border-l border-[var(--color-border)] p-6">
          <div className="mb-8">
            <p className="t-label mb-2">// 530 active cables</p>
            <p className="t-label">// 1,300,000 km total length</p>
          </div>
          
          <input
            type="text"
            placeholder="Search cables..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[var(--color-midnight)] border border-[var(--color-border)] rounded px-4 py-2 t-body text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none focus:border-[var(--color-glow-primary)]"
          />
          
          <div className="mt-6 space-y-4">
            {filteredCables.map((cable) => (
              <div
                key={cable.id}
                onClick={() => setSelectedCable(cable.id)}
                className={`p-4 border cursor-pointer transition-colors card-glow ${
                  selectedCable === cable.id
                    ? 'border-[var(--color-glow-primary)] bg-[var(--color-glow-dim)]'
                    : 'border-[var(--color-border)] hover:border-[var(--color-border-hover)]'
                }`}
              >
                <div className="flex justify-between items-start">
                  <h3 className="t-headline text-lg">{cable.name}</h3>
                  <span className="t-data text-xs">({cable.year})</span>
                </div>
                <p className="t-body text-sm mt-1">{cable.owners}</p>
                <p className="t-label mt-2">{cable.length.toLocaleString()} km · {cable.capacity} Tbps</p>
              </div>
            ))}
          </div>
          
          <div className="mt-8 pt-8 border-t border-[var(--color-border)]">
            <p className="t-label mb-2">Controls</p>
            <p className="t-label text-[var(--color-text-muted)]">← → Navigate cables</p>
            <p className="t-label text-[var(--color-text-muted)]">S Toggle ship view</p>
            <p className="t-label text-[var(--color-text-muted)]">N Next chapter</p>
            <p className="t-label text-[var(--color-text-muted)]">B Back</p>
          </div>
        </div>
      </div>
      
      {showShip && (
        <div className="h-[50vh] bg-[var(--color-abyss)] border-t border-[var(--color-border)] p-8">
          <h3 className="t-label mb-6">// THE BUILDERS</h3>
          <EditorialCards />
          
          <div className="mt-8 grid grid-cols-3 gap-4">
            <div className="p-4 border border-[var(--color-border)]">
              <p className="t-label">SPEED</p>
              <p className="t-headline text-[var(--color-glow-primary)]">6-8 knots</p>
              <p className="t-label mt-1">while laying</p>
            </div>
            <div className="p-4 border border-[var(--color-border)]">
              <p className="t-label">DEPTH</p>
              <p className="t-headline text-[var(--color-glow-primary)]">8,000m</p>
              <p className="t-label mt-1">maximum working</p>
            </div>
            <div className="p-4 border border-[var(--color-border)]">
              <p className="t-label">CABLE CAPACITY</p>
              <p className="t-headline text-[var(--color-glow-primary)]">7,000km</p>
              <p className="t-label mt-1">per voyage</p>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}