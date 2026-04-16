import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import GlobeCanvas from '../canvas/GlobeCanvas'
import CableShipCanvas from '../canvas/CableShipCanvas'
import CableCrossSectionCanvas from '../canvas/CableCrossSectionCanvas'
import EditorialCards from '../components/EditorialCards'
import { useStore } from '../store/useStore'
import { REAL_CABLES, CABLE_STATS, type SubmarineCable } from '../data/cables'

type ViewMode = 'globe' | 'ship' | 'crossSection'

export default function CablesPage() {
  const navigate = useNavigate()
  const { selectedCable, setSelectedCable, setDepth, setCurrentChapter } = useStore()
  const [search, setSearch] = useState('')
  const [viewMode, setViewMode] = useState<ViewMode>('globe')
  const [hoveredCable, setHoveredCable] = useState<SubmarineCable | null>(null)

  useEffect(() => {
    setCurrentChapter('02', 'INFRASTRUCTURE')
    setDepth(0)
  }, [setCurrentChapter, setDepth])

const viewModes: ViewMode[] = ['globe', 'ship', 'crossSection']

useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault()
      const currentIdx = viewModes.indexOf(viewMode)
      if (currentIdx < viewModes.length - 1) {
        setViewMode(viewModes[currentIdx + 1])
      } else {
        navigate('/drama')
      }
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault()
      const currentIdx = viewModes.indexOf(viewMode)
      if (currentIdx > 0) {
        setViewMode(viewModes[currentIdx - 1])
      } else {
        navigate('/descent')
      }
    } else if (e.key === '1') {
      e.preventDefault()
      setViewMode('globe')
    } else if (e.key === '2') {
      e.preventDefault()
      setViewMode('ship')
    } else if (e.key === '3') {
      e.preventDefault()
      setViewMode('crossSection')
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault()
      const idx = REAL_CABLES.findIndex(c => c.id === selectedCable)
      if (e.key === 'ArrowRight') {
        setSelectedCable(REAL_CABLES[(idx + 1) % REAL_CABLES.length]?.id || null)
      } else {
        setSelectedCable(REAL_CABLES[(idx - 1 + REAL_CABLES.length) % REAL_CABLES.length]?.id || null)
      }
    }
  }

  window.addEventListener('keydown', handleKeyDown)
  return () => window.removeEventListener('keydown', handleKeyDown)
}, [navigate, selectedCable, setSelectedCable, viewMode, setViewMode])

  const filteredCables = search 
    ? REAL_CABLES.filter(c => 
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.countries.some(c => c.toLowerCase().includes(search.toLowerCase()))
      )
    : REAL_CABLES
    
  const activeCable = hoveredCable || REAL_CABLES.find(c => c.id === selectedCable)
  
  const renderCanvas = () => {
    if (viewMode === 'ship') return <CableShipCanvas />
    if (viewMode === 'crossSection') return <CableCrossSectionCanvas />
    return <GlobeCanvas />
  }

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-abyss)]">
      <div className="flex flex-1">
        <div className="flex-1 h-[70vh] relative">
          <Canvas>
            {renderCanvas()}
          </Canvas>

           <div className="absolute bottom-4 left-4 flex gap-2">
            {[
              { key: '1', label: 'GLOBE', mode: 'globe' as ViewMode },
              { key: '2', label: 'SHIP', mode: 'ship' as ViewMode },
              { key: '3', label: 'CABLE', mode: 'crossSection' as ViewMode },
            ].map((btn) => (
              <button
                key={btn.key}
                onClick={() => setViewMode(btn.mode)}
                className={`px-3 py-1 border text-xs font-data transition-all ${
                  viewMode === btn.mode
                    ? 'border-[var(--color-glow-primary)] text-[var(--color-glow-primary)]'
                    : viewMode === 'crossSection' && btn.mode !== 'crossSection'
                    ? 'border-[var(--color-border)] text-[var(--color-text-muted)] opacity-10'
                    : 'border-[var(--color-border)] text-[var(--color-text-muted)]'
                }`}
              >
                [{btn.key}] {btn.label}
              </button>
            ))}
          </div>

<div className="absolute top-16 left-8">
  <h2 className="t-headline text-3xl">
    {viewMode === 'globe' && 'INFRASTRUCTURE'}
    {viewMode === 'ship' && 'THE BUILDERS'}
    {viewMode === 'crossSection' && 'CABLE ANATOMY'}
  </h2>
  <p className="t-label mt-2 text-xs text-[var(--color-text-muted)]">
    {viewMode === 'globe' && `${REAL_CABLES.length} active cables`}
    {viewMode === 'ship' && 'Cable-laying vessels at work'}
    {viewMode === 'crossSection' && 'Cross-section of a submarine fiber cable'}
  </p>
</div>

{viewMode === 'crossSection' && (
  <>
    {/* this whole section is the cable anatomy content */}
    <div className="absolute top-32 left-8 right-8 bottom-4 flex flex-col">
           <div className="flex-1 flex items-center justify-center">
        <div className="max-w-5xl w-full">
          
          <div className="grid grid-cols-2 gap-12">
            {/* showing the cable layers with pretty colors */}
            <div className="space-y-4">
              <h4 className="t-label text-[var(--color-glow-primary)] mb-6">LAYER STRUCTURE</h4>
              {[
                { name: 'Fiber Bundle', thickness: '15mm', color: '#00E8D5', desc: '8 optical fibers, 100Gbps each' },
                { name: 'Inner Jacket', thickness: '6mm', color: '#3a3a4a', desc: 'Petroleum jelly filling' },
                { name: 'Aluminum Water Barrier', thickness: '8mm', color: '#c0c0c0', desc: 'Double-layer corrugated' },
                { name: 'Copper Conductor', thickness: '12mm', color: '#b87333', desc: 'Electrical power (9kV DC)' },
                { name: 'Polycarbonate Layer', thickness: '18mm', color: '#4a4a5a', desc: 'Moisture barrier' },
                { name: 'Polyethylene Jacket', thickness: '25mm', color: '#2a2a2a', desc: 'Outer protective layer' }
              ].reverse().map((layer, index) => (
                <div key={index} className="flex items-center gap-4 py-2">
                  <div 
                    className="w-10 h-10 rounded-full border-2 flex items-center justify-center"
                    style={{ borderColor: layer.color }}
                  >
                    <div className="text-[8px] font-mono text-[var(--color-text-muted)]">{index + 1}</div>
                  </div>
                  <div className="flex-1">
                    <p className="t-data text-sm">{layer.name}</p>
                    <p className="t-label text-[10px] text-[var(--color-text-muted)]">{layer.thickness} - {layer.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            
            {/* random specs nobody asked for */}
            <div>
              <h4 className="t-label text-[var(--color-glow-primary)] mb-6">TECHNICAL SPECS</h4>
              <div className="space-y-4">
                <div className="bg-[var(--color-midnight)] p-4 rounded">
                  <p className="t-data text-sm">Total Diameter</p>
                  <p className="t-label text-[10px] text-[var(--color-text-muted)] mt-1">84mm (deep water) / 136mm (shallow)</p>
                </div>
                <div className="bg-[var(--color-midnight)] p-4 rounded">
                  <p className="t-data text-sm">Fiber Count</p>
                  <p className="t-label text-[10px] text-[var(--color-text-muted)] mt-1">8 fibers per bundle</p>
                </div>
                <div className="bg-[var(--color-midnight)] p-4 rounded">
                  <p className="t-data text-sm">Capacity</p>
                  <p className="t-label text-[10px] text-[var(--color-text-muted)] mt-1">Up to 800 Gbps per cable</p>
                </div>
                <div className="bg-[var(--color-midnight)] p-4 rounded">
                  <p className="t-data text-sm">Power Supply</p>
                  <p className="t-label text-[10px] text-[var(--color-text-muted)] mt-1">9kV DC via copper conductor</p>
                </div>
                <div className="bg-[var(--color-midnight)] p-4 rounded">
                  <p className="t-data text-sm">Lifespan</p>
                  <p className="t-label text-[10px] text-[var(--color-text-muted)] mt-1">25+ years</p>
                </div>
              </div>
            </div>
          </div>
          
          {/* this is the fancy text at the bottom */}
          <div className="mt-12 pt-8 border-t border-[var(--color-border)]">
            <p className="t-body text-center text-[var(--color-text-body)] leading-relaxed">
              Submarine cables are engineering marvels - a garden hose-sized bundle of glass fibers 
              protected by multiple layers of armor, capable of carrying 95% of international internet traffic.
            </p>
          </div>
        </div>
      </div>
    </div>
  </>
)}
        </div>

        <div className="w-[420px] h-[70vh] overflow-y-auto bg-[var(--color-deep)] border-l border-[var(--color-border)]">
          <div className="p-4 border-b border-[var(--color-border)]">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="bg-[var(--color-midnight)] p-3">
                <p className="t-label text-[10px]">ACTIVE CABLES</p>
                <p className="t-data text-lg text-[var(--color-glow-primary)]">{CABLE_STATS.totalCables}</p>
              </div>
              <div className="bg-[var(--color-midnight)] p-3">
                <p className="t-label text-[10px]">TOTAL LENGTH</p>
                <p className="t-data text-lg text-[var(--color-glow-primary)]">{(CABLE_STATS.totalLengthKm / 1000).toFixed(0)}K km</p>
              </div>
            </div>
          </div>

          <input
            type="text"
            placeholder="Search cables or countries..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[var(--color-midnight)] border-b border-[var(--color-border)] px-4 py-3 t-body text-sm text-[var(--color-text-primary)] placeholder-[var(--color-text-muted)] focus:outline-none"
          />

          <div className="divide-y divide-[var(--color-border)]">
            {filteredCables.map((cable) => (
              <div
                key={cable.id}
                onClick={() => setSelectedCable(cable.id)}
                onMouseEnter={() => setHoveredCable(cable)}
                onMouseLeave={() => setHoveredCable(null)}
                className={`p-3 cursor-pointer transition-all ${
                  selectedCable === cable.id
                    ? 'bg-[var(--color-glow-dim)] border-l-2 border-[var(--color-glow-primary)]'
                    : 'hover:bg-[var(--color-midnight)] border-l-2 border-transparent'
                }`}
              >
                <div className="flex justify-between items-start">
                  <h3 className="t-label text-[10px] tracking-wider">{cable.name}</h3>
                  <span className="t-data text-[10px]">{cable.year}</span>
                </div>
                <p className="t-label text-[10px] mt-1 opacity-60">{cable.owners.join(' · ')}</p>
                <div className="flex gap-4 mt-2">
                  <span className="t-data text-[10px] text-[var(--color-glow-primary)]">
                    {cable.lengthKm.toLocaleString()} km
                  </span>
                  <span className="t-data text-[10px] text-[var(--color-glow-primary)]">
                    {cable.capacityTbps} Tbps
                  </span>
                </div>
                {activeCable?.id === cable.id && (
                  <div className="mt-3 pt-3 border-t border-[var(--color-border)]">
                    <p className="t-body text-xs">{cable.description}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {cable.countries.map(c => (
                        <span key={c} className="px-2 py-0.5 bg-[var(--color-midnight)] text-[8px] t-label">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="p-3 border-t border-[var(--color-border)]">
            <p className="t-label text-[10px] text-[var(--color-text-muted)]">
              ↓ NEXT | ↑ BACK | 1/2/3 CHANGE VIEW
            </p>
          </div>
        </div>
      </div>

      {viewMode === 'ship' && (
        <div className="h-[40vh] bg-[var(--color-abyss)] border-t border-[var(--color-border)] p-6">
          <h3 className="t-label mb-4">// THE BUILDERS</h3>
          <EditorialCards />
        </div>
      )}
    </div>
  )
}