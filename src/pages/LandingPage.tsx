import { Canvas } from '@react-three/fiber'
import { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import HeroCanvas from '../canvas/HeroCanvas'
import { useStore } from '../store/useStore'

export default function LandingPage() {
  const navigate = useNavigate()
  const { setDepth } = useStore()
  
  useEffect(() => {
    setDepth(0)
  }, [setDepth])
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown' || e.key === 'n') {
        e.preventDefault()
        navigate('/descent')
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [navigate])
  
  return (
    <div className="h-screen w-full relative overflow-hidden">
      <Canvas className="absolute inset-0">
        <HeroCanvas />
      </Canvas>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
        <h1 className="t-display text-center animate-fade-in">
          FATHOM
        </h1>
        
        <p className="t-label mt-8 animate-fade-in" style={{ animationDelay: '1s' }}>
          The Secret Network Beneath the Sea
        </p>
      </div>
      
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 pointer-events-auto">
        <button
          onClick={() => navigate('/descent')}
          className="px-8 py-3 border border-[var(--color-glow-primary)] text-[var(--color-glow-primary)] t-label hover:bg-[var(--color-glow-dim)] transition-colors"
        >
          BEGIN DESCENT
        </button>
        
        <div className="flex gap-4 t-label text-[var(--color-text-muted)]">
          <span>Click or</span>
          <span className="text-[var(--color-glow-primary)]">[ENTER]</span>
          <span>to begin</span>
        </div>
      </div>
    </div>
  )
}