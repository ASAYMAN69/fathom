import { motion } from 'framer-motion'
import { useState } from 'react'

const builders = [
  {
    id: 1,
    title: 'THE SURVEY',
    text: 'Before a single kilometer of cable is laid, survey ships spend 12-18 months mapping the ocean floor route — avoiding volcanoes, earthquake fault lines, fishing zones, and military zones.',
    stat: '12-18 MONTHS',
  },
  {
    id: 2,
    title: 'THE SPLICE',
    text: 'When cables must be joined, a highly specialized technician called a splicer performs the work. A single optical splice must have a loss of less than 0.1 decibels.',
    stat: '< 0.1 dB',
  },
  {
    id: 3,
    title: 'THE BURIAL',
    text: 'In shallow water near shores (less than 1000m depth), cables are buried 1-3 meters into the seabed using a remotely operated vehicle called a cable plow. In deeper water, they simply rest on the floor.',
    stat: '1-3m DEEP',
  },
]

export default function EditorialCards() {
  const [activeIndex, setActiveIndex] = useState(0)
  
  return (
    <div className="w-full overflow-hidden">
      <div className="flex gap-6 overflow-x-auto pb-4 px-4 snap-x">
        {builders.map((card, index) => (
          <motion.div
            key={card.id}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.2 }}
            className={`flex-shrink-0 w-80 p-6 bg-[var(--color-midnight)] border card-glow snap-center cursor-pointer transition-all ${
              activeIndex === index 
                ? 'border-[var(--color-glow-primary)]' 
                : 'border-[var(--color-border)] hover:border-[var(--color-border-hover)]'
            }`}
            onClick={() => setActiveIndex(index)}
          >
            <div className="flex justify-between items-start mb-4">
              <span className="t-label text-[var(--color-glow-primary)]">{card.title}</span>
              <span className="t-data text-xs opacity-50">0{index + 1}</span>
            </div>
            
            <p className="t-body text-sm mb-6">{card.text}</p>
            
            <div className="pt-4 border-t border-[var(--color-border)]">
              <span className="t-headline text-lg text-[var(--color-glow-primary)]">
                {card.stat}
              </span>
            </div>
            
            <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-[var(--color-glow-primary)] animate-pulse" />
          </motion.div>
        ))}
      </div>
      
      <div className="flex justify-center gap-2 mt-4">
        {builders.map((_, index) => (
          <button
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`w-2 h-2 rounded-full transition-all ${
              activeIndex === index 
                ? 'bg-[var(--color-glow-primary)] w-8' 
                : 'bg-[var(--color-glow-dim)]'
            }`}
          />
        ))}
      </div>
    </div>
  )
}