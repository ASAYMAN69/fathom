import { motion } from 'framer-motion'
import { useStore } from '../store/useStore'

export default function DepthGauge() {
  const { depth, currentChapter } = useStore()
  
  const displayDepth = Math.max(0, Math.round(depth))
  const maxDepth = 4000
  const percentage = (displayDepth / maxDepth) * 100
  
  const depthLabels = [
    { depth: 0, label: 'SURFACE' },
    { depth: 200, label: '200m' },
    { depth: 1000, label: '1000m' },
    { depth: 3000, label: '3000m' },
    { depth: 4000, label: 'ABYSS' },
  ]
  
  const isThreat = currentChapter === '04'
  
  const formattedDepth = displayDepth > 0 
    ? `${'─'.repeat(5)} ${displayDepth}m`
    : 'SURFACE'
  
  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-40 flex flex-col items-center gap-4">
      <div className="relative w-px h-[60vh] bg-[var(--color-border)]">
        {depthLabels.map((item) => (
          <div
            key={item.label}
            className="absolute left-2 transform -translate-x-1/2 text-[10px] tracking-widest text-[var(--color-text-muted)] font-data whitespace-nowrap"
            style={{ top: `${(item.depth / maxDepth) * 100}%` }}
          >
            {item.label}
          </div>
        ))}
        
        <motion.div 
          className={`absolute left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full ${
            isThreat
              ? 'bg-[var(--color-threat)] shadow-[0_0_10px_var(--color-threat)]' 
              : 'bg-[var(--color-glow-primary)] shadow-[0_0_10px_var(--color-glow-primary)]'
          }`}
          style={{ top: `${percentage}%` }}
          animate={{ top: `${percentage}%` }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        />
      </div>
      
      <div className={`text-xs font-data tracking-wider ${
        isThreat ? 'text-[var(--color-threat)]' : 'text-[var(--color-glow-primary)]'
      }`}>
        {formattedDepth}
      </div>
    </div>
  )
}