import { create } from 'zustand'

export type Chapter = '00' | '01' | '02' | '03' | '04' | '05' | '06'

interface AppState {
  currentChapter: Chapter
  chapterName: string
  scrollDepth: number
  depth: number
  isAudioEnabled: boolean
  isMenuOpen: boolean
  selectedCable: string | null
  
  setCurrentChapter: (chapter: Chapter, name: string) => void
  setScrollDepth: (depth: number) => void
  setDepth: (depth: number) => void
  toggleAudio: () => void
  toggleMenu: () => void
  setSelectedCable: (cable: string | null) => void
}

export const useStore = create<AppState>((set) => ({
  currentChapter: '00',
  chapterName: 'LANDING',
  scrollDepth: 0,
  depth: 0,
  isAudioEnabled: false,
  isMenuOpen: false,
  selectedCable: null,
  
  setCurrentChapter: (chapter, name) => set({ currentChapter: chapter, chapterName: name }),
  setScrollDepth: (depth) => set({ scrollDepth: depth }),
  setDepth: (depth) => set({ depth }),
  toggleAudio: () => set((state) => ({ isAudioEnabled: !state.isAudioEnabled })),
  toggleMenu: () => set((state) => ({ isMenuOpen: !state.isMenuOpen })),
  setSelectedCable: (cable) => set({ selectedCable: cable }),
}))

export const CHAPTERS: Record<string, { path: string; name: string }> = {
  '00': { path: '/', name: 'LANDING' },
  '01': { path: '/descent', name: 'THE DESCENT' },
  '02': { path: '/cables', name: 'INFRASTRUCTURE' },
  '03': { path: '/cables', name: 'THE BUILDERS' },
  '04': { path: '/drama', name: 'THREATS' },
  '05': { path: '/scale', name: 'SCALE' },
  '06': { path: '/signal', name: 'THE SIGNAL' },
}