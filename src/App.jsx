import { useState, useRef } from 'react'
import Hero from './components/Hero'
import Timeline from './components/Timeline'
import { ProjectsSection, CertificatesSection } from './components/ExtraSections'
import BeyondTheScreen from './components/BeyondTheScreen'
import CustomCursor from './components/CustomCursor'
import BackgroundSlideshow from './components/BackgroundSlideshow'
import HackerLoader from './components/HackerLoader'
import SplashScreen from './components/SplashScreen'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { story } from './data/story'

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [showLoader, setShowLoader] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const storyRef = useRef(null);

  const startStory = () => {
    setShowLoader(true);
  };

  const handleLoaderComplete = () => {
    setShowLoader(false);
    setHasStarted(true);
    setTimeout(() => {
      if (window.location.hash === '#beyond') {
        document.getElementById('beyond')?.scrollIntoView({ behavior: 'smooth' });
      } else {
        storyRef.current?.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
  };

  const goBackToHero = () => {
    window.scrollTo({ top: 0, behavior: 'instant' });
    setHasStarted(false);
  };

  return (
    <div className="app">
      <CustomCursor />
      <BackgroundSlideshow />
      
      <AnimatePresence>
        {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      <AnimatePresence>
        {showLoader && <HackerLoader onComplete={handleLoaderComplete} />}
      </AnimatePresence>

      {/* THE INITIAL PAGE - NEO-BRUTALIST LANDING */}
      {!hasStarted && !showSplash && <Hero onStart={startStory} />}

      {/* THE STORY FLOW */}
      {hasStarted && (
        <div ref={storyRef} className="story-mode">
          {/* Floating Back Button */}
          <motion.button
            className="back-to-hero-btn"
            onClick={goBackToHero}
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            whileHover={{ scale: 1.05 }}
          >
            <ArrowLeft size={20} /> <span>HERO</span>
          </motion.button>
          <Timeline />
          
          <main style={{ background: 'transparent' }}>
            <ProjectsSection />
            <CertificatesSection />
            <BeyondTheScreen />
          </main>
          
          <footer className="neo-footer">
            <h2 className="neo-footer-title">MISSION COMPLETE</h2>
            <p className="neo-footer-tagline">“CLARITY THROUGH ACTION”</p>
            <div className="neo-footer-links">
              <span>© 2024 POORVIK_A</span>
              <span>EST. 2005</span>
            </div>
          </footer>
        </div>
      )}
    </div>
  )
}

export default App
