import { useState, useRef, useCallback } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { friendshipData } from '../data/story';
import { ArrowLeft, Heart, X } from 'lucide-react';

const GlassMomentCard = ({ moment, index }) => {
  const cardRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const [showFull, setShowFull] = useState(false);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });

  const handleMouseMove = useCallback((e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y });
  }, []);

  return (
    <>
      <motion.div
        ref={cardRef}
        className="friendship-card"
        initial={{ opacity: 0, y: 100, scale: 0.9 }}
        animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
        transition={{ duration: 0.7, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        whileHover={{ y: -12, scale: 1.02 }}
        onClick={() => setShowFull(true)}
      >
        <div
          className="friendship-glow"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(500px circle at ${glowPos.x}% ${glowPos.y}%, rgba(236,72,153,0.25), transparent 40%)`
          }}
        />

        <div className="friendship-image">
          <motion.img
            src={moment.image}
            alt={moment.title}
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.5 }}
          />
          <div className="friendship-image-overlay" />
          <motion.div
            className="friendship-badge"
            initial={{ x: -60, opacity: 0 }}
            animate={isInView ? { x: 0, opacity: 1 } : {}}
            transition={{ delay: index * 0.12 + 0.4 }}
          >
            {moment.tag}
          </motion.div>
        </div>

        <div className="friendship-content">
          <motion.h3
            className="friendship-title"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: index * 0.12 + 0.3 }}
          >
            {moment.title}
          </motion.h3>
          <motion.p
            className="friendship-quote"
            initial={{ opacity: 0 }}
            animate={isInView ? { opacity: 1 } : {}}
            transition={{ delay: index * 0.12 + 0.5 }}
          >
            "{moment.quote}"
          </motion.p>
        </div>
      </motion.div>

      {/* Full-screen image modal */}
      <AnimatePresence>
        {showFull && (
          <motion.div
            className="glass-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowFull(false)}
          >
            <motion.div
              className="glass-modal-card"
              initial={{ scale: 0.7, y: 80 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.7, y: 80 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              onClick={e => e.stopPropagation()}
            >
              <img src={moment.image} alt={moment.title} />
              <button className="glass-close-btn" onClick={() => setShowFull(false)}>
                <X size={28} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

const FriendshipJourney = ({ onBack }) => {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true });

  return (
    <div className="friendship-page">
      {/* Back Button */}
      <motion.button
        className="back-to-hero-btn"
        onClick={onBack}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.05 }}
      >
        <ArrowLeft size={20} /> <span>HERO</span>
      </motion.button>

      {/* Hero Header */}
      <section className="friendship-hero" ref={headerRef}>
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
          className="friendship-hero-inner"
        >
          <div className="friendship-hero-tag">
            <Heart size={16} /> THE UNWRITTEN CHAPTER
          </div>
          <h1 className="friendship-hero-title">
            FROM LONER <br/> TO LEGEND
          </h1>
          <p className="friendship-hero-sub">
            Some journeys are not about code or careers. <br/>
            They are about the people who made the chaos worth it.
          </p>
        </motion.div>
      </section>

      {/* Opening Quote */}
      <motion.div
        className="friendship-opening-quote"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.5 }}
      >
        <blockquote>
          "I walked into college knowing no one. <br/>
          I walked out knowing the people I'd remember forever."
        </blockquote>
      </motion.div>

      {/* Moments Grid */}
      <section className="friendship-moments" style={{ padding: '0 2rem' }}>
        <div className="friendship-grid">
          {friendshipData.map((moment, i) => (
            <GlassMomentCard key={moment.id} moment={moment} index={i} />
          ))}
        </div>
      </section>

      {/* Closing */}
      <motion.section
        className="friendship-closing"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        <p className="closing-quote">
          "Strangers become friends. <br/>
          Friends become family. <br/>
          And family — that's forever."
        </p>
        <div className="closing-divider" />
        <p className="closing-tag">// END_OF_FRIENDSHIP_LOG</p>
      </motion.section>
    </div>
  );
};

export default FriendshipJourney;
