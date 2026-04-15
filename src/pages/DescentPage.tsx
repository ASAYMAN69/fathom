import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import OceanCanvas from '../canvas/OceanCanvas'
import { useStore } from '../store/useStore'

const depthPanels = [
  { depth: 0, label: '// SUNLIGHT ZONE', text: 'You press send. In 0.3 seconds, your data will have crossed an ocean.' },
  { depth: 200, label: '// TWILIGHT ZONE · -200m', text: 'Light from the surface can no longer reach here. Pressure: 21 atmospheres.', stat: '21 ATM' },
  { depth: 1000, label: '// MIDNIGHT ZONE · -1000m', text: 'In this permanent darkness, sperm whales hunt giant squid. And underneath them, cables carry Netflix.' },
  { depth: 3000, label: '// ABYSSAL PLAIN · -3000m', text: 'The ocean floor. Temperature: 2°C. Here, a cable the width of a garden hose connects continents.', stat: '2°C / 300 bar' },
  { depth: 3800, label: '// CABLE FOUND', text: 'There it is.', stat: null },
]

export default function DescentPage() {
  const navigate = useNavigate()
  const { setDepth } = useStore()
  const [currentPanel, setCurrentPanel] = useState(0)
  
  useEffect(() => {
    setDepth(0)
  }, [setDepth])
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'j') {
        e.preventDefault()
        if (currentPanel < depthPanels.length - 1) {
          setCurrentPanel(prev => prev + 1)
          setDepth(depthPanels[currentPanel + 1]?.depth || 0)
        }
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault()
        const newPanel = Math.max(0, currentPanel - 1)
        setCurrentPanel(newPanel)
        setDepth(depthPanels[newPanel]?.depth || 0)
      } else if (e.key === 'Enter' || e.key === ' ' || e.key === 'n') {
        e.preventDefault()
        navigate('/cables')
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentPanel, navigate, setDepth])
  
  const panel = depthPanels[currentPanel]
  
  return (
    <div className="relative h-screen w-full overflow-hidden">
      <div className="absolute inset-0">
        <Canvas>
          <OceanCanvas />
        </Canvas>
      </div>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <div className="max-w-lg text-center px-8">
          <p className="t-label mb-4 text-[var(--color-text-data)]">{panel.label}</p>
          <p className="t-body mb-4 text-lg">{panel.text}</p>
          {panel.stat && (
            <p className="t-headline text-[var(--color-glow-primary)]">{panel.stat}</p>
          )}
        </div>
      </div>
      
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4 pointer-events-auto">
        <button 
          onClick={() => {
            const newPanel = Math.max(0, currentPanel - 1)
            setCurrentPanel(newPanel)
            setDepth(depthPanels[newPanel]?.depth || 0)
          }}
          className="px-4 py-2 border border-[var(--color-border)] text-[var(--color-text-muted)] t-label hover:border-[var(--color-glow-primary)] hover:text-[var(--color-glow-primary)]"
        >
          ↑ UP (K)
        </button>
        <button 
          onClick={() => {
            if (currentPanel < depthPanels.length - 1) {
              setCurrentPanel(prev => prev + 1)
              setDepth(depthPanels[currentPanel + 1]?.depth || 0)
            }
          }}
          className="px-4 py-2 border border-[var(--color-border)] text-[var(--color-text-muted)] t-label hover:border-[var(--color-glow-primary)] hover:text-[var(--color-glow-primary)]"
        >
          ↓ DOWN (J)
        </button>
        <button 
          onClick={() => navigate('/cables')}
          className="px-4 py-2 border border-[var(--color-glow-primary)] text-[var(--color-glow-primary)] t-label hover:bg-[var(--color-glow-dim)]"
        >
          NEXT → (N)
        </button>
      </div>
      
      <div className="absolute top-24 right-8 text-right">
        <p className="t-label">DEPTH</p>
        <p className="t-data text-[var(--color-glow-primary)] text-2xl">
          {panel.depth}m
        </p>
        <p className="t-label mt-2">
          Panel {currentPanel + 1} of {depthPanels.length}
        </p>
      </div>
      
      <div className="absolute left-8 top-1/2 -translate-y-1/2 pointer-events-none">
        <p className="t-label text-[var(--color-text-muted)]">
          ↓↓↓<br/>
          DESCEND
        </p>
      </div>
    </div>
  )
}