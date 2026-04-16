import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useStore } from '../store/useStore'

const threats = [
  { id: 0, title: 'THREATS', text: 'Cables fail more than people realize — and the reasons are fascinating.' },
  { id: 1, title: 'FISHING ANCHORS', text: 'Over 200 cable faults per year. 67% caused by human activity — mostly fishing nets and ship anchors.', stat: '200+ FAULTS / YEAR', hasAnimation: 'anchor' },
  { id: 2, title: 'SHARKS', text: 'In 1987, Google engineers confirmed that sharks had been biting their new Pacific cables. Cables near shark territory are now wrapped in Kevlar.', hasAnimation: 'shark' },
  { id: 3, title: 'ESPIONAGE', text: 'In 2013, documents leaked by Edward Snowden revealed that intelligence agencies had tapped into submarine cables.', note: 'CLASSIFIED · The cables carry everything. They know everything.', hasAnimation: 'terminal' },
  { id: 4, title: 'NATURAL DISASTERS', text: 'In 2006, a 7.1 earthquake near Taiwan severed nine submarine cables simultaneously.', stat: 'ESTIMATED DISRUPTION: 21 DAYS', hasAnimation: 'earthquake' },
]

function AnchorAnimation({ active }: { active: boolean }) {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <motion.svg
        viewBox="0 0 200 400"
        className="absolute left-1/2 top-0 -translate-x-1/2 w-32 h-64"
        initial={{ y: -100 }}
        animate={active ? { y: 200 } : {}}
        transition={{ duration: 3, repeat: Infinity, repeatDelay: 1 }}
      >
        <path
          d="M100 0 L100 80 M60 80 L140 80 M80 80 L80 140 Q80 160 100 160 Q120 160 120 140 L120 80"
          stroke="#FF4E1A"
          strokeWidth="4"
          fill="none"
          className="drop-shadow-[0_0_10px_#FF4E1A]"
        />
      </motion.svg>
      
      {active && (
        <motion.div
          className="absolute bottom-32 left-1/2 -translate-x-1/2 w-64 h-1 bg-[var(--color-threat)]"
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: [0, 1, 0], scaleX: [0, 1.5, 0] }}
          transition={{ duration: 0.5, delay: 2.8 }}
        />
      )}
    </div>
  )
}

function SharkAnimation({ active }: { active: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <motion.svg
        viewBox="0 0 200 100"
        className="absolute w-48"
        initial={{ x: -200, y: '50%' }}
        animate={active ? { x: ['-200px', '100%', '50%', '100%', '-200px'] } : {}}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      >
        <path
          d="M180 50 Q150 30 100 50 Q50 70 20 50 Q10 45 0 50 Q10 55 20 50 Q50 70 100 50 Q150 30 180 50 Z
             M10 40 L-10 30 L-10 70 L10 60 M30 45 L10 35"
          fill="#1a3a4a"
          stroke="#00E8D5"
          strokeWidth="1"
        />
        <circle cx="15" cy="45" r="2" fill="#FF4E1A" />
      </motion.svg>
      
      <motion.svg
        viewBox="0 0 100 50"
        className="absolute bottom-32 right-32 w-24 opacity-50"
        animate={{ x: [0, 20, 0], y: [0, -10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <path
          d="M0 25 Q25 0 50 25 Q75 50 100 25"
          stroke="#00E8D5"
          strokeWidth="2"
          fill="none"
          opacity="0.5"
        />
        <line x1="10" y1="20" x2="40" y2="30" stroke="#00E8D5" strokeWidth="1" />
        <line x1="20" y1="15" x2="50" y2="35" stroke="#00E8D5" strokeWidth="1" />
        <line x1="30" y1="20" x2="60" y2="30" stroke="#00E8D5" strokeWidth="1" />
      </motion.svg>
    </div>
  )
}

function TerminalAnimation({ active }: { active: boolean }) {
  return (
    <div className="absolute inset-0 pointer-events-none flex items-start justify-end p-8">
      <div className={`font-data text-xs p-4 bg-black border border-[var(--color-threat)] max-w-sm ${active ? '' : 'opacity-30'}`}>
        <div className="flex gap-2 mb-4">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        {active ? (
          <TerminalText text="NSA_MUSCULAR_ACCESS_DETECTED..._harvesting_tier_1_traffic..._93TB_collected" />
        ) : (
          <p className="text-[var(--color-text-muted)]">_</p>
        )}
      </div>
    </div>
  )
}

function TerminalText({ text }: { text: string }) {
  const [displayed, setDisplayed] = useState('')
  
  useEffect(() => {
    let i = 0
    const interval = setInterval(() => {
      setDisplayed(text.slice(0, i + 1))
      i++
      if (i >= text.length) clearInterval(interval)
    }, 50)
    return () => clearInterval(interval)
  }, [text])
  
  return (
    <p className="text-[var(--color-threat)]">
      {displayed}
      <span className="animate-pulse">_</span>
    </p>
  )
}

export default function DramaPage() {
  const navigate = useNavigate()
  const { setDepth, setCurrentChapter } = useStore()
  const [currentThreat, setCurrentThreat] = useState(0)
  
  useEffect(() => {
    setCurrentChapter('04', 'THREATS')
    setDepth(0)
  }, [setCurrentChapter, setDepth])
  
useEffect(() => {
  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' || e.key === 'j') {
      e.preventDefault()
      if (currentThreat < threats.length - 1) {
        setCurrentThreat(prev => Math.min(threats.length - 1, prev + 1))
      } else {
        navigate('/scale')
      }
    } else if (e.key === 'ArrowUp' || e.key === 'k') {
      e.preventDefault()
      if (currentThreat > 0) {
        setCurrentThreat(prev => Math.max(0, prev - 1))
      } else {
        navigate('/cables')
      }
    } else if (e.key === 'ArrowRight' || e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      navigate('/scale')
    } else if (e.key === 'b' || e.key === 'ArrowLeft') {
      e.preventDefault()
      navigate('/cables')
    }
  }

  window.addEventListener('keydown', handleKeyDown)
  return () => window.removeEventListener('keydown', handleKeyDown)
}, [navigate, currentThreat])
  
  const threat = threats[currentThreat]
  const showAnimation = currentThreat > 0 && currentThreat < 5
  
  return (
    <div className="min-h-screen bg-[#0F0805] relative">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentThreat}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.3 }}
          className="h-screen flex flex-col items-center justify-center px-8"
        >
          <h1 className="t-display text-[var(--color-threat)]">{threat.title}</h1>
          <p className="t-body mt-4 max-w-2xl text-center">{threat.text}</p>
          {threat.stat && (
            <p className="t-data mt-4 text-[var(--color-threat)]">{threat.stat}</p>
          )}
          {threat.note && (
            <p className="t-label mt-8 text-[var(--color-threat)]">{threat.note}</p>
          )}
        </motion.div>
      </AnimatePresence>
      
      {showAnimation && currentThreat === 1 && <AnchorAnimation active={true} />}
      {showAnimation && currentThreat === 2 && <SharkAnimation active={true} />}
      {showAnimation && currentThreat === 3 && <TerminalAnimation active={true} />}
      
      <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4">
        <button
          onClick={() => setCurrentThreat(prev => Math.max(0, prev - 1))}
          className="px-4 py-2 border border-[var(--color-threat-dim)] text-[var(--color-text-muted)] t-label hover:border-[var(--color-threat)] hover:text-[var(--color-threat)]"
        >
          ↑ K
        </button>
        <button
          onClick={() => setCurrentThreat(prev => Math.min(threats.length - 1, prev + 1))}
          className="px-4 py-2 border border-[var(--color-threat-dim)] text-[var(--color-text-muted)] t-label hover:border-[var(--color-threat)] hover:text-[var(--color-threat)]"
        >
          ↓ J
        </button>
        <button
          onClick={() => navigate('/scale')}
          className="px-4 py-2 border border-[var(--color-threat)] text-[var(--color-threat)] t-label hover:bg-[var(--color-threat-dim)]"
        >
          NEXT → N
        </button>
      </div>
      
      <div className="absolute top-24 right-8">
        <p className="t-label text-[var(--color-text-muted)]">{currentThreat + 1} / {threats.length}</p>
        <p className="t-label">↑↓ Navigate</p>
      </div>
    </div>
  )
}