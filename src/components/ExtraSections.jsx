import { useState, useRef, useCallback } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { projectsData, certificatesData } from '../data/story';
import { ExternalLink, Code, X, Award, Eye, ArrowUpRight } from 'lucide-react';

/* ── Glassmorphism Project Card with Mouse-Tracking Glow ── */
const GlassProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });

  const handleMouseMove = useCallback((e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y });
  }, []);

  return (
    <motion.div
      ref={cardRef}
      className="glass-project-card"
      initial={{ opacity: 0, y: 120, rotateX: 15 }}
      animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -12, scale: 1.02 }}
    >
      {/* Mouse-tracking radial glow */}
      <div
        className="card-glow-effect"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(600px circle at ${glowPos.x}% ${glowPos.y}%, rgba(16,185,129,0.25), transparent 40%)`
        }}
      />

      {/* Border glow overlay */}
      <div
        className="card-border-glow"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${glowPos.x}% ${glowPos.y}%, rgba(255,223,0,0.6), transparent 40%)`
        }}
      />

      {/* Image */}
      <div className="glass-card-image">
        <motion.img
          src={project.image}
          alt={project.title}
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.6 }}
        />
        <div className="image-gradient" />
        <motion.div
          className="image-badge"
          initial={{ x: -100 }}
          animate={isInView ? { x: 0 } : {}}
          transition={{ delay: index * 0.15 + 0.5 }}
        >
          MISSION_0{project.id}
        </motion.div>
      </div>

      {/* Content */}
      <div className="glass-card-content">
        <motion.h3
          className="glass-card-title"
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: index * 0.15 + 0.3 }}
        >
          {project.title}
        </motion.h3>

        <motion.p
          className="glass-card-desc"
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: index * 0.15 + 0.45 }}
        >
          {project.description}
        </motion.p>

        <motion.div
          className="glass-card-actions"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: index * 0.15 + 0.6 }}
        >
          <a href={project.github} target="_blank" className="glass-action-btn source">
            <Code size={18} />
            <span>SOURCE_CODE</span>
            <ArrowUpRight size={14} />
          </a>
          {project.link && (
            <a href={project.link} target="_blank" className="glass-action-btn live">
              <ExternalLink size={18} />
              <span>LIVE_SYSTEM</span>
              <ArrowUpRight size={14} />
            </a>
          )}
        </motion.div>
      </div>
    </motion.div>
  );
};

export const ProjectsSection = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section className="section-container" id="projects" ref={sectionRef} style={{ marginTop: '10rem', padding: '0 2rem', perspective: '1200px' }}>
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <div className="section-tag">// DEPLOYED_SYSTEMS</div>
        <h2 className="section-title">SELECTED MISSIONS</h2>
        <div className="section-line" />
      </motion.div>

      <div className="glass-projects-grid">
        {projectsData.map((project, i) => (
          <GlassProjectCard key={project.id} project={project} index={i} />
        ))}
      </div>
    </section>
  );
};

/* ── Glassmorphism Certificate Card with Mouse-Tracking Glow ── */
const GlassCertCard = ({ cert, index, onClick }) => {
  const cardRef = useRef(null);
  const [glowPos, setGlowPos] = useState({ x: 50, y: 50 });
  const [isHovered, setIsHovered] = useState(false);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });

  const handleMouseMove = useCallback((e) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setGlowPos({ x, y });
  }, []);

  return (
    <motion.div
      ref={cardRef}
      className="glass-cert-card"
      initial={{ opacity: 0, y: 100, scale: 0.9 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -14, scale: 1.03 }}
      onClick={() => onClick(cert.image)}
    >
      {/* Mouse-tracking radial glow */}
      <div
        className="cert-glow-effect"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(500px circle at ${glowPos.x}% ${glowPos.y}%, rgba(255,223,0,0.2), transparent 40%)`
        }}
      />

      {/* ID Badge */}
      <motion.div
        className="cert-glass-badge"
        initial={{ x: -60, opacity: 0 }}
        animate={isInView ? { x: 0, opacity: 1 } : {}}
        transition={{ delay: index * 0.1 + 0.3 }}
      >
        ID_00{cert.id}
      </motion.div>

      {/* Image */}
      <div className="cert-glass-image">
        <motion.img
          src={cert.image}
          alt={cert.title}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.5 }}
        />
        <div className="cert-image-gradient" />
        <motion.div
          className="cert-view-icon"
          initial={{ opacity: 0, scale: 0 }}
          animate={isHovered ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
          transition={{ duration: 0.3 }}
        >
          <Eye size={36} />
          <span>VIEW</span>
        </motion.div>
      </div>

      {/* Info */}
      <div className="cert-glass-info">
        <Award size={22} color="var(--accent2)" />
        <motion.h4
          className="cert-glass-name"
          initial={{ opacity: 0, y: 10 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: index * 0.1 + 0.4 }}
        >
          {cert.title}
        </motion.h4>
      </div>
    </motion.div>
  );
};

export const CertificatesSection = () => {
  const [selectedImage, setSelectedImage] = useState(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section className="section-container" id="certificates" ref={sectionRef} style={{ marginTop: '10rem', padding: '0 2rem', paddingBottom: '10rem', perspective: '1200px' }}>
      <motion.div
        className="section-header"
        initial={{ opacity: 0, y: 60 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8 }}
      >
        <div className="section-tag">// ENCRYPTED_CREDENTIALS</div>
        <h2 className="section-title">THE ARCHIVE</h2>
        <div className="section-line" />
      </motion.div>
      
      <div className="glass-certs-grid">
        {certificatesData.map((cert, i) => (
          <GlassCertCard key={cert.id} cert={cert} index={i} onClick={setSelectedImage} />
        ))}
      </div>

      <AnimatePresence>
        {selectedImage && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="glass-modal-overlay"
            onClick={() => setSelectedImage(null)}
          >
            <motion.div 
              initial={{ scale: 0.7, y: 80, rotateX: 10 }}
              animate={{ scale: 1, y: 0, rotateX: 0 }}
              exit={{ scale: 0.7, y: 80 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="glass-modal-card"
              onClick={e => e.stopPropagation()}
            >
              <img src={selectedImage} alt="Certificate Full" />
              <button className="glass-close-btn" onClick={() => setSelectedImage(null)}>
                <X size={28} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
