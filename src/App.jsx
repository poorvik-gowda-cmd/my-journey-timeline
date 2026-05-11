import { useState, useRef } from 'react'
import Hero from './components/Hero'
import Timeline from './components/Timeline'
import { ProjectsSection, CertificatesSection } from './components/ExtraSections'
import CustomCursor from './components/CustomCursor'
import BackgroundSlideshow from './components/BackgroundSlideshow'
import HackerLoader from './components/HackerLoader'
import SplashScreen from './components/SplashScreen'
import { motion, AnimatePresence } from 'framer-motion'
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
      storyRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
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
          <Timeline />
          
          <main style={{ background: 'transparent' }}>
            <ProjectsSection />
            <CertificatesSection />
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
