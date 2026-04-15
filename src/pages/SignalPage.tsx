import { Canvas } from '@react-three/fiber'
import { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import FloorCanvas from '../canvas/FloorCanvas'
import { useStore } from '../store/useStore'

const textLines = [
  "These cables don't care about borders.",
  "They predate social media.",
  "They survived the dot-com crash.",
  "They carried the first photos of your children to people who love them across oceans.",
  "They are older than the smartphone.",
  "Quieter than any satellite.",
  "More important than almost anything above the waterline.",
  "And tomorrow morning, when you open your phone and the world is there — it came from down here.",
]

function WordReveal({ text, show }: { text: string; show: boolean }) {
  const words = useMemo(() => text.split(' '), [text])
  
  return (
    <span className="inline-block mr-2">
      {words.map((word, i) => (
        <motion.span
          key={i}
          initial={{ opacity: 0, y: 10 }}
          animate={show ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
          transition={{ duration: 0.3, delay: i * 0.1 }}
          className="inline-block mr-1"
        >
          {word}
        </motion.span>
      ))}
    </span>
  )
}

export default function SignalPage() {
  const navigate = useNavigate()
  const { setDepth, setCurrentChapter } = useStore()
  const [showPulse, setShowPulse] = useState(false)
  const [lineIndex, setLineIndex] = useState(-1)
  const [showFlash, setShowFlash] = useState(false)
  
  useEffect(() => {
    setCurrentChapter('06', 'THE SIGNAL')
    setDepth(3800)
  }, [setCurrentChapter, setDepth])
  
  useEffect(() => {
    if (lineIndex < textLines.length - 1) {
      const timer = setTimeout(() => setLineIndex(prev => prev + 1), 4000)
      return () => clearTimeout(timer)
    }
  }, [lineIndex])
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'r') {
        e.preventDefault()
        navigate('/')
        window.location.reload()
      } else if (e.key === 'b') {
        e.preventDefault()
        navigate('/scale')
      } else if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault()
        setLineIndex(prev => Math.min(textLines.length - 1, prev + 1))
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault()
        setLineIndex(prev => Math.max(-1, prev - 1))
      }
    }
    
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [navigate])
  
  const handleSendPulse = () => {
    setShowPulse(true)
    setShowFlash(true)
    setTimeout(() => {
      setShowFlash(false)
    }, 500)
    setTimeout(() => {
      navigate('/')
      window.location.reload()
    }, 2500)
  }
  
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      <AnimatePresence>
        {showFlash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white z-50 pointer-events-none"
          />
        )}
      </AnimatePresence>
      
      {showPulse && (
        <motion.div
          className="absolute inset-0 bg-[var(--color-glow-primary)] z-40 pointer-events-none"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.3, 0] }}
          transition={{ duration: 2, repeat: 1 }}
        />
      )}
      
      <div className="h-screen absolute inset-0">
        <Canvas>
          <FloorCanvas />
        </Canvas>
      </div>
      
      <div className="absolute inset-0 flex flex-col items-center justify-center px-8 pointer-events-none">
        {textLines.slice(0, lineIndex + 1).map((line, i) => (
          <p
            key={i}
            className={`text-center my-3 transition-all duration-700 ${
              i === lineIndex ? 'opacity-100 scale-100' : 'opacity-30 scale-95'
            } ${i === textLines.length - 1 ? 't-display text-3xl md:text-5xl italic text-[var(--color-text-primary)]' : 't-body text-lg md:text-xl'}`}
          >
            <WordReveal text={line} show={i <= lineIndex} />
          </p>
        ))}
      </div>
      
      <motion.div 
        className="absolute bottom-32 left-1/2 -translate-x-1/2"
        animate={showPulse ? { scale: [1, 1.2, 1] } : {}}
        transition={{ repeat: Infinity, duration: 1 }}
      >
        <button
          onClick={handleSendPulse}
          className={`pointer-events-auto px-8 py-4 border-2 border-[var(--color-glow-primary)] text-[var(--color-glow-primary)] t-label hover:bg-[var(--color-glow-dim)] transition-all ${showPulse ? 'opacity-50 cursor-not-allowed' : 'hover:shadow-[0_0_30px_var(--color-glow-primary)]'}`}
        >
          {showPulse ? 'TRANSMITTING...' : 'SEND YOUR LIGHT'}
        </button>
      </motion.div>
      
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4 pointer-events-auto">
        <button onClick={() => navigate('/scale')} className="px-4 py-2 border border-[var(--color-border)] text-[var(--color-text-muted)] t-label hover:border-[var(--color-glow-primary)]">← B Back</button>
        <button onClick={() => navigate('/')} className="px-4 py-2 border border-[var(--color-glow-primary)] text-[var(--color-glow-primary)] t-label hover:bg-[var(--color-glow-dim)]">R Restart</button>
      </div>
      
      <section className="absolute bottom-48 left-0 right-0 bg-[var(--color-abyss)] p-6 pointer-events-auto">
        <h3 className="t-label mb-2">SOURCES</h3>
        <p className="t-body text-xs text-[var(--color-text-muted)]">TeleGeography Submarine Cable Map · ICPC · "Tubes" by Andrew Blum, 2012</p>
      </section>
    </div>
  )
}