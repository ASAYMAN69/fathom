import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import GlobeCanvas from '../canvas/GlobeCanvas'
import { useStore } from '../store/useStore'

export default function ScalePage() {
  const navigate = useNavigate()
  const { setDepth, setCurrentChapter } = useStore()
  const [traffic, setTraffic] = useState(4.2)
  
  useEffect(() => {
    setCurrentChapter('05', 'SCALE')
    setDepth(0)
  }, [setCurrentChapter, setDepth])
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTraffic(prev => prev + Math.random() * 0.5)
    }, 100)
    return () => clearInterval(interval)
  }, [])
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'n' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        navigate('/signal')
      } else if (e.key === 'b') {
        e.preventDefault()
        navigate('/drama')
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [navigate])
  
  return (
    <div className="min-h-screen bg-[var(--color-abyss)]">
      <div className="h-screen relative">
        <Canvas>
          <GlobeCanvas />
        </Canvas>
        
        <div className="absolute top-32 left-8">
          <h1 className="t-display">SCALE</h1>
          <p className="t-label mt-2">Let the numbers sink in.</p>
        </div>
        
        <div className="absolute bottom-32 right-8 text-right">
          <p className="t-data text-[var(--color-glow-primary)] text-6xl">95%</p>
          <p className="t-label">of all international internet traffic</p>
        </div>
      </div>
      
      <section className="h-screen flex flex-col justify-center px-8 border-t border-[var(--color-border)]">
        <h2 className="t-label mb-4">// LENGTH COMPARISON</h2>
        <div className="mt-8">
          <div className="flex items-center gap-4">
            <span className="t-label w-32">1km</span>
            <div className="flex-1 h-px bg-[var(--color-border)]" style={{ width: '1%' }} />
          </div>
          <div className="flex items-center gap-4 mt-2">
            <span className="t-label w-32">40,000km</span>
            <div className="flex-1 h-px bg-[var(--color-border)]" style={{ width: '3%' }} />
          </div>
          <div className="flex items-center gap-4 mt-4">
            <span className="t-label w-32 text-[var(--color-glow-primary)]">1,300,000km</span>
            <div className="flex-1 h-px bg-[var(--color-glow-primary)]" />
          </div>
        </div>
        <p className="t-body mt-8">If laid end-to-end, submarine cables would wrap around Earth 32 times.</p>
      </section>
      
      <section className="h-screen flex flex-col justify-center px-8 border-t border-[var(--color-border)]">
        <h2 className="t-label mb-8">// TRAFFIC ON THIS ROUTE</h2>
        <p className="t-data text-6xl text-[var(--color-glow-primary)]">{traffic.toFixed(2)} Tbps</p>
        <p className="t-label mt-4">PACKETS PER SECOND: {Math.floor(7600000000).toLocaleString()}</p>
      </section>
      
      <section className="h-screen flex flex-col justify-center px-8 border-t border-[var(--color-border)]">
        <h2 className="t-label mb-8">// COST OF A CABLE</h2>
        <div className="font-data text-sm space-y-2">
          <p><span className="text-[var(--color-text-muted)]">Survey & Planning</span> ................. $8,000,000</p>
          <p><span className="text-[var(--color-text-muted)]">Manufacturing (per km)</span> ............. $30,000</p>
          <p><span className="text-[var(--color-text-muted)]">2,000 km cable</span> ................. $60,000,000</p>
          <p><span className="text-[var(--color-text-muted)]">Cable Ship (per day)</span> .............. $500,000</p>
          <p><span className="text-[var(--color-text-muted)]">30-day deployment</span> ............. $15,000,000</p>
          <p><span className="text-[var(--color-text-muted)]">Landing stations (x2)</span> ........... $5,000,000</p>
          <p className="mt-4 pt-4 border-t border-[var(--color-border)] text-[var(--color-glow-primary)]">TOTAL (minimum) ........... ~$100,000,000</p>
        </div>
        <p className="t-body mt-8">Private cables now being built by Google, Meta, and Microsoft.</p>
      </section>
      
      <div className="fixed bottom-8 left-0 right-0 flex justify-center gap-4">
        <button onClick={() => navigate('/drama')} className="px-4 py-2 border border-[var(--color-border)] text-[var(--color-text-muted)] t-label hover:border-[var(--color-glow-primary)]">← B</button>
        <button onClick={() => navigate('/signal')} className="px-4 py-2 border border-[var(--color-glow-primary)] text-[var(--color-glow-primary)] t-label hover:bg-[var(--color-glow-dim)]">NEXT → N</button>
      </div>
    </div>
  )
}