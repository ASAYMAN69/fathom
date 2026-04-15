import { useRef, useEffect } from 'react'
import { useStore } from '../store/useStore'

interface DepthTextPanelProps {
  depth: number
  maxDepth: number
  label: string
  text: string
  stat?: string
}

export default function DepthTextPanel({ depth, maxDepth, label, text, stat }: DepthTextPanelProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { depth: currentDepth } = useStore()
  const percentage = (depth / maxDepth) * 100
  
  useEffect(() => {
    const diff = Math.abs(currentDepth - depth)
    if (diff < 200) {
      ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }, [currentDepth, depth])
  
  return (
    <div 
      ref={ref}
      className="absolute left-0 right-0 flex flex-col items-center justify-center px-8 pointer-events-none"
      style={{ top: `${percentage}%`, height: `${100 / maxDepth * 100}%` }}
    >
      <div className="max-w-lg text-center">
        <p className="t-label mb-4 text-[var(--color-text-data)]">{label}</p>
        <p className="t-body mb-4">{text}</p>
        {stat && (
          <p className="t-headline text-[var(--color-glow-primary)]">{stat}</p>
        )}
      </div>
    </div>
  )
}