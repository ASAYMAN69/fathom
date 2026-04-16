import { Link } from 'react-router-dom'
import { useStore } from '../store/useStore'
import { motion } from 'framer-motion'

const chapterOrder = ['00', '01', '02', '04', '05', '06']

export default function ChapterNav() {
  const { currentChapter, chapterName } = useStore()
  
  const chapterIndex = chapterOrder.indexOf(currentChapter)
  // Calculate progress as percentage of total chapters
  const progress = chapterIndex >= 0 ? (chapterIndex + 1) / chapterOrder.length : 0
  
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between pointer-events-none bg-gradient-to-b from-[var(--color-abyss)] to-transparent">
      <Link to="/" className="pointer-events-auto">
        <h1 className="t-label text-[var(--color-text-primary)]" style={{ fontSize: '14px', letterSpacing: '0.4em' }}>
          FATHOM
        </h1>
      </Link>
      
      <div className="flex items-center gap-4 pointer-events-auto">
        <span className="t-label">
          // {chapterNumToString(currentChapter)} · {chapterName.replace('_', ' ')}
        </span>
        
        <div className="w-20 h-px bg-[var(--color-border)] overflow-hidden">
          <motion.div 
            className="h-full bg-[var(--color-glow-primary)]"
            initial={{ width: 0 }}
            animate={{ width: `${progress * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>
    </nav>
  )
}

function chapterNumToString(num: string): string {
  const chapterMap: Record<string, string> = {
    '00': '00',
    '01': '01',
    '02': '02',
    '04': '03',
    '05': '05',
    '06': '06',
  }
  return chapterMap[num] || num
}