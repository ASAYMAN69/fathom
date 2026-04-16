import { Canvas } from '@react-three/fiber'
import { useEffect, useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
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
  const [lineIndex, setLineIndex] = useState(-1)
  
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
} else if (e.key === 'b' || e.key === 'ArrowLeft') {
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
  

  
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      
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
      

      
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4 pointer-events-auto">
        <button onClick={() => navigate('/scale')} className="px-4 py-2 border border-[var(--color-border)] text-[var(--color-text-muted)] t-label hover:border-[var(--color-glow-primary)]">← B Back</button>
        <button onClick={() => navigate('/')} className="px-4 py-2 border border-[var(--color-glow-primary)] text-[var(--color-glow-primary)] t-label hover:bg-[var(--color-glow-dim)]">R Restart</button>
      </div>
      
      <div className="absolute bottom-6 left-6 pointer-events-auto">
        <details className="text-[var(--color-text-muted)]">
          <summary className="t-label text-[10px] cursor-pointer hover:text-[var(--color-glow-primary)] transition-colors">Sources</summary>
          <p className="t-body text-[8px] mt-1 text-[var(--color-text-muted)]">TeleGeography Submarine Cable Map · ICPC · "Tubes" by Andrew Blum, 2012</p>
        </details>
      </div>
    </div>
  )
}