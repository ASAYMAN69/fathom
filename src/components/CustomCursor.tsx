import { useEffect, useState } from 'react'
import { useStore } from '../store/useStore'

export default function CustomCursor() {
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const { currentChapter } = useStore()
  
  const isThreat = currentChapter === '04'
  
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY })
      if (!isVisible) setIsVisible(true)
    }
    
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      const isInteractive = target.tagName === 'A' || 
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.classList.contains('cursor-pointer')
      
      setIsHovering(!!isInteractive)
    }
    
    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mouseover', handleMouseOver)
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mouseover', handleMouseOver)
    }
  }, [isVisible])
  
  if (!isVisible) return null
  
  return (
    <>
      <div 
        className="fixed pointer-events-none z-[9999] mix-blend-difference"
        style={{
          left: position.x,
          top: position.y,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div 
          className={`transition-all duration-200 ${
            isHovering ? 'w-10 h-10' : 'w-5 h-5'
          } rounded-full border-2 ${
            isThreat 
              ? 'border-[var(--color-threat)]' 
              : 'border-[var(--color-glow-primary)]'
          }`}
        />
      </div>
      
      <div 
        className="fixed pointer-events-none z-[9998]"
        style={{
          left: position.x,
          top: position.y,
          transform: 'translate(-50%, -50%)'
        }}
      >
        <div 
          className={`w-1 h-1 rounded-full ${
            isThreat 
              ? 'bg-[var(--color-threat)]' 
              : 'bg-[var(--color-glow-primary)]'
          }`}
        />
      </div>
    </>
  )
}