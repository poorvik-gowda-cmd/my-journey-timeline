import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';

const SplashScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + 2;
      });
    }, 30);
    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -100 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="splash-screen"
    >
      <motion.h1 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="splash-title"
      >
        MY <br/> JOURNEY
      </motion.h1>
      
      <div className="splash-loading-bar">
        <motion.div 
          className="splash-progress"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.5 }}
        style={{ marginTop: '2rem', fontWeight: 900, letterSpacing: '4px' }}
      >
        INITIALIZING MISSION_DATA... {progress}%
      </motion.p>
    </motion.div>
  );
};

export default SplashScreen;
