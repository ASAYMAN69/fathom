import { Canvas } from '@react-three/fiber'
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import GlobeCanvas from '../canvas/GlobeCanvas'
import { useStore } from '../store/useStore'
import { CABLE_STATS } from '../data/cables'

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
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        navigate('/signal')
      } else if (e.key === 'b' || e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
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
          <p className="t-data text-[var(--color-glow-primary)] text-7xl font-bold glow-text">95%</p>
          <p className="t-label text-lg">of all international internet traffic</p>
        </div>
      </div>
      
      <section className="h-screen flex flex-col justify-center px-8 border-t border-[var(--color-border)]">
        <h2 className="t-label mb-6 text-xl">// LENGTH COMPARISON</h2>
        <div className="mt-8 space-y-6">
          <div className="flex items-center gap-6">
            <span className="t-data text-3xl text-[var(--color-text-muted)] w-40">1km</span>
            <div className="flex-1 h-1 bg-[var(--color-border)]" style={{ width: '1%' }} />
          </div>
          <div className="flex items-center gap-6">
            <span className="t-data text-3xl text-[var(--color-text-muted)] w-40">40,000km</span>
            <div className="flex-1 h-2 bg-[var(--color-border)]" style={{ width: '3%' }} />
          </div>
          <div className="flex items-center gap-6">
            <span className="t-data text-4xl text-[var(--color-glow-primary)] font-bold w-40 glow-text">1,300,000km</span>
            <div className="flex-1 h-3 bg-[var(--color-glow-primary)] glow-primary" />
          </div>
        </div>
        <p className="t-body mt-12 text-lg">If laid end-to-end, submarine cables would wrap around Earth 32 times.</p>
      </section>
      
      <section className="h-screen flex flex-col justify-center px-8 border-t border-[var(--color-border)]">
        <h2 className="t-label mb-8 text-xl">// TRAFFIC ON THIS ROUTE</h2>
        <p className="t-data text-7xl text-[var(--color-glow-primary)] font-bold glow-text">{traffic.toFixed(2)} Tbps</p>
        <p className="t-label mt-6 text-lg">PACKETS PER SECOND: {Math.floor(7600000000).toLocaleString()}</p>
      </section>
      
<section className="h-screen flex flex-col justify-center px-8 border-t border-[var(--color-border)]">
  <h2 className="t-label mb-8 text-xl">// COST OF A CABLE</h2>
  <div className="space-y-4">
    <div className="flex justify-between items-center py-3 border-b border-[var(--color-border)]">
      <span className="t-label text-lg">Survey & Planning</span>
      <span className="t-data text-2xl text-[var(--color-glow-primary)]">$8M</span>
    </div>
    <div className="flex justify-between items-center py-3 border-b border-[var(--color-border)]">
      <span className="t-label text-lg">Manufacturing (per km)</span>
      <span className="t-data text-2xl text-[var(--color-glow-primary)]">$30K</span>
    </div>
    <div className="flex justify-between items-center py-3 border-b border-[var(--color-border)]">
      <span className="t-label text-lg">2,000 km cable</span>
      <span className="t-data text-2xl text-[var(--color-glow-primary)]">$60M</span>
    </div>
    <div className="flex justify-between items-center py-3 border-b border-[var(--color-border)]">
      <span className="t-label text-lg">Cable Ship (per day)</span>
      <span className="t-data text-2xl text-[var(--color-glow-primary)]">$500K</span>
    </div>
    <div className="flex justify-between items-center py-3 border-b border-[var(--color-border)]">
      <span className="t-label text-lg">30-day deployment</span>
      <span className="t-data text-2xl text-[var(--color-glow-primary)]">$15M</span>
    </div>
    <div className="flex justify-between items-center py-3 border-b border-[var(--color-border)]">
      <span className="t-label text-lg">Landing stations (x2)</span>
      <span className="t-data text-2xl text-[var(--color-glow-primary)]">$5M</span>
    </div>
    <div className="flex justify-between items-center py-4 border-t-2 border-[var(--color-glow-primary)] mt-4">
      <span className="t-label text-xl text-[var(--color-glow-primary)]">TOTAL (minimum)</span>
      <span className="t-data text-3xl font-bold text-[var(--color-glow-primary)] glow-text">~$100M</span>
    </div>
  </div>
  <p className="t-body mt-8 text-lg">Private cables now being built by Google, Meta, and Microsoft.</p>
</section>

<section className="h-screen flex flex-col justify-center px-8 border-t border-[var(--color-border)]">
  <h2 className="t-label mb-8 text-xl">// PHYSICAL SPECIFICATIONS</h2>
  <div className="grid grid-cols-2 gap-16">
    <div>
      <p className="t-data text-5xl text-[var(--color-glow-primary)] font-bold glow-text">{CABLE_STATS.cableDiameterDeepMm}mm</p>
      <p className="t-label mt-2 text-lg">deep ocean diameter</p>
      <p className="t-body text-lg mt-4 text-[var(--color-text-muted)]">Steel armoring added in shallow waters</p>
      <p className="t-data text-3xl mt-6 text-[var(--color-glow-primary)]">{CABLE_STATS.cableDiameterShallowMm}mm</p>
      <p className="t-label text-lg">near-shore diameter</p>
    </div>
    <div>
      <p className="t-data text-5xl text-[var(--color-glow-primary)] font-bold glow-text">{CABLE_STATS.fiberPairsPerCable}</p>
      <p className="t-label mt-2 text-lg">fiber pairs per cable</p>
      <p className="t-body text-lg mt-4 text-[var(--color-text-muted)]">Each pair can carry 100+ Gbps</p>
      <p className="t-data text-3xl mt-6 text-[var(--color-glow-primary)]">{CABLE_STATS.averageLifespanYears} years</p>
      <p className="t-label text-lg">average cable lifespan</p>
    </div>
  </div>
</section>

<section className="h-screen flex flex-col justify-center px-8 border-t border-[var(--color-border)]">
  <h2 className="t-label mb-8 text-xl">// DEPTH & RELIABILITY</h2>
  <div className="grid grid-cols-2 gap-16">
    <div>
      <p className="t-data text-6xl text-[var(--color-glow-primary)] font-bold glow-text">{CABLE_STATS.averageDepthM.toLocaleString()}m</p>
      <p className="t-label mt-2 text-lg">average depth</p>
      <p className="t-data text-4xl mt-6 text-[var(--color-glow-primary)]">{CABLE_STATS.maxDepthM.toLocaleString()}m</p>
      <p className="t-label text-lg">maximum depth recorded</p>
    </div>
    <div>
      <p className="t-data text-6xl text-[var(--color-threat)] font-bold glow-text">{CABLE_STATS.faultRatePerYear}</p>
      <p className="t-label mt-2 text-lg">faults per year</p>
      <p className="t-body text-lg mt-4 text-[var(--color-text-muted)]">Most caused by fishing nets & anchors</p>
      <p className="t-body text-lg mt-2 text-[var(--color-text-muted)]">Repairs take 12-48 hours each</p>
    </div>
  </div>
</section>
      
      <div className="fixed bottom-8 left-0 right-0 flex justify-center gap-4">
        <button onClick={() => navigate('/drama')} className="px-4 py-2 border border-[var(--color-border)] text-[var(--color-text-muted)] t-label hover:border-[var(--color-glow-primary)]">← B</button>
        <button onClick={() => navigate('/signal')} className="px-4 py-2 border border-[var(--color-glow-primary)] text-[var(--color-glow-primary)] t-label hover:bg-[var(--color-glow-dim)]">NEXT → N</button>
      </div>
    </div>
  )
}