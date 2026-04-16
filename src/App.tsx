import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion, type Variants } from 'framer-motion'
import { useEffect } from 'react'
import { useStore } from './store/useStore'
import LandingPage from './pages/LandingPage'
import DescentPage from './pages/DescentPage'
import CablesPage from './pages/CablesPage'
import DramaPage from './pages/DramaPage'
import ScalePage from './pages/ScalePage'
import SignalPage from './pages/SignalPage'
import ChapterNav from './components/ChapterNav'
import DepthGauge from './components/DepthGauge'
import CustomCursor from './components/CustomCursor'
import './index.css'

const pageVariants: Variants = {
  initial: { opacity: 0, y: 20 },
  enter: { 
    opacity: 1, 
    y: 0,
    transition: { duration: 0.4, ease: 'easeOut' }
  },
  exit: { 
    opacity: 0, 
    y: -20,
    transition: { duration: 0.3, ease: 'easeIn' }
  }
}

function AnimatedRoutes() {
  const location = useLocation()
  const setCurrentChapter = useStore((state) => state.setCurrentChapter)

  useEffect(() => {
    const path = location.pathname
    if (path === '/') setCurrentChapter('00', 'LANDING')
    else if (path === '/descent') setCurrentChapter('01', 'THE DESCENT')
    else if (path === '/cables') setCurrentChapter('02', 'INFRASTRUCTURE')
    else if (path === '/drama') setCurrentChapter('04', 'THREATS')
    else if (path === '/scale') setCurrentChapter('05', 'SCALE')
    else if (path === '/signal') setCurrentChapter('06', 'THE SIGNAL')
  }, [location.pathname, setCurrentChapter])
  
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={
          <motion.div initial="initial" animate="enter" exit="exit" variants={pageVariants}>
            <LandingPage />
          </motion.div>
        } />
        <Route path="/descent" element={
          <motion.div initial="initial" animate="enter" exit="exit" variants={pageVariants}>
            <DescentPage />
          </motion.div>
        } />
        <Route path="/cables" element={
          <motion.div initial="initial" animate="enter" exit="exit" variants={pageVariants}>
            <CablesPage />
          </motion.div>
        } />
        <Route path="/drama" element={
          <motion.div initial="initial" animate="enter" exit="exit" variants={pageVariants}>
            <DramaPage />
          </motion.div>
        } />
        <Route path="/scale" element={
          <motion.div initial="initial" animate="enter" exit="exit" variants={pageVariants}>
            <ScalePage />
          </motion.div>
        } />
        <Route path="/signal" element={
          <motion.div initial="initial" animate="enter" exit="exit" variants={pageVariants}>
            <SignalPage />
          </motion.div>
        } />
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <CustomCursor />
      <ChapterNav />
      <AnimatedRoutesWithDepth />
    </BrowserRouter>
  )
}

function AnimatedRoutesWithDepth() {
  const location = useLocation()
  const showDepthGauge = location.pathname === '/' || location.pathname === '/descent'

  return (
    <>
      {showDepthGauge && <DepthGauge />}
      <AnimatedRoutes />
    </>
  )
}