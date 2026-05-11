import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const HackerLoader = ({ onComplete }) => {
  const [lines, setLines] = useState([]);
  const [progress, setProgress] = useState(0);

  const messages = [
    "> INITIALIZING SYSTEM_RECOVERY...",
    "> ACCESSING MEMORY_BANKS...",
    "> DECRYPTING JOURNEY_LOGS...",
    "> BYPASSING JEE_GATEWAY...",
    "> SYNCING ML_NEURAL_NET...",
    "> ESTABLISHING CINEMATIC_VIEW...",
    "> ACCESS GRANTED."
  ];

  useEffect(() => {
    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < messages.length) {
        setLines((prev) => [...prev, messages[currentLine]]);
        currentLine++;
        setProgress((currentLine / messages.length) * 100);
      } else {
        clearInterval(interval);
        setTimeout(onComplete, 1000);
      }
    }, 400);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#000',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        fontFamily: "'Courier New', Courier, monospace",
        color: '#00ff41',
        padding: '2rem'
      }}
    >
      <div style={{ width: '100%', maxWidth: '600px' }}>
        {lines.map((line, i) => (
          <motion.p 
            key={i}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ marginBottom: '0.5rem', fontSize: '1.2rem' }}
          >
            {line}
          </motion.p>
        ))}
        <div style={{ 
          width: '100%', 
          height: '4px', 
          background: '#003311', 
          marginTop: '2rem',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <motion.div 
            style={{ 
              width: `${progress}%`, 
              height: '100%', 
              background: '#00ff41',
              boxShadow: '0 0 10px #00ff41'
            }} 
          />
        </div>
      </div>
      
      {/* Background Matrix Rain Simulation (CSS only) */}
      <div className="matrix-bg"></div>
    </motion.div>
  );
};

export default HackerLoader;
