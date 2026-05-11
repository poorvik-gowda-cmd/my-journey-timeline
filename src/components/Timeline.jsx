import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { story } from '../data/story';

const GhostHeading = ({ text, className, style }) => {
  const [displayText, setDisplayText] = useState("");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.5 });

  useEffect(() => {
    if (!isInView) {
      setDisplayText("");
      return;
    }

    let timeout;
    if (displayText.length < text.length) {
      timeout = setTimeout(() => {
        setDisplayText(text.slice(0, displayText.length + 1));
      }, 30); // Faster typing for long headings
    }

    return () => clearTimeout(timeout);
  }, [displayText, isInView, text]);

  return (
    <h2 ref={ref} className={className} style={{ ...style, display: 'inline-block' }}>
      {displayText}
      <span className="cursor-blink"></span>
    </h2>
  );
};

const PhaseSection = ({ phase }) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.95, 1]);

  return (
    <motion.section 
      ref={ref}
      style={{ opacity, scale }}
      className="narrative-section"
      id={`phase-${phase.id}`}
    >
      <div className="glass-neo-container">
        <div className="phase-marker">
          <span className="marker-line" style={{ background: 'white' }}></span>
          <span className="marker-text" style={{ color: 'var(--accent2)', fontWeight: 900 }}>PHASE 0{phase.id}</span>
        </div>
        
        <GhostHeading text={phase.title} className="phase-title" />
        
        <div className="phase-content">
          {phase.content.split('\n\n').map((paragraph, i) => (
            <p key={i} className="phase-paragraph">{paragraph}</p>
          ))}
        </div>
      </div>
    </motion.section>
  );
};

const Timeline = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const rayY = useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "100%"]), {
    stiffness: 100,
    damping: 30
  });

  return (
    <div ref={containerRef} className="narrative-container" style={{ position: 'relative' }}>
      {/* Lighting Ray Traversal */}
      <div className="lighting-ray-track">
        <motion.div 
          className="lighting-ray-glow"
          style={{ top: rayY }}
        />
      </div>

      {/* Opening Narrative */}
      <PhaseSection 
        phase={{
          id: 0,
          title: story.opening.title,
          content: story.opening.content
        }}
      />

      {/* Phases */}
      {story.phases.map((phase) => (
        <PhaseSection key={phase.id} phase={phase} />
      ))}

      {/* Closing */}
      <div className="narrative-footer-section">
        <div className="glass-neo-container" style={{ textAlign: 'center', margin: '10vh auto' }}>
          <h2 className="closing-line" style={{ fontSize: '3rem', fontWeight: 900, color: 'var(--accent2)' }}>
            “Clarity does not appear before action. It appears through action.”
          </h2>
          <p style={{ marginTop: '2rem', fontWeight: 900, opacity: 0.5 }}>[ SYSTEM_SYNTHESIS_COMPLETE ]</p>
        </div>
      </div>
    </div>
  );
};

export default Timeline;
