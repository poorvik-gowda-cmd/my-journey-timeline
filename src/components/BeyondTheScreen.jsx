import { motion } from 'framer-motion';
import { beyondTheScreenData } from '../data/story';
import { Camera, Heart, Users, Coffee } from 'lucide-react';

const MemoryCard = ({ item, index }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="memory-card-container"
    >
      <div className="glass-neo-container memory-glass-card">
        <div className="memory-card-header">
          <span className="memory-badge">{item.category}</span>
          <h3 className="memory-title">{item.title}</h3>
        </div>

        <div className={`memory-image-grid ${item.images.length > 1 ? 'multi-image' : 'single-image'}`}>
          {item.images.map((img, i) => (
            <div key={i} className="memory-image-wrapper">
              <img src={img} alt={`${item.title} ${i + 1}`} loading="lazy" />
              <div className="memory-image-overlay" />
            </div>
          ))}
        </div>

        <div className="memory-content">
          <blockquote className="memory-quote">"{item.quote}"</blockquote>
        </div>
      </div>
    </motion.div>
  );
};

const BeyondTheScreen = () => {
  return (
    <section className="beyond-section" id="beyond">
      <div className="beyond-intro-header">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="beyond-intro-content"
        >
          <div className="neo-mission-tag" style={{ background: 'var(--accent3)', color: 'black' }}>MISSION_OFFSCREEN // NOSTALGIA_CORE</div>
          <h2 className="beyond-main-title">BEYOND <br/> THE SCREEN</h2>
          <p className="beyond-intro-text">
            Not every important chapter of my journey happened in front of a screen. <br/>
            Some happened during late-night walks, random conversations, birthday surprises, hostel chaos, and the people who made college feel like home.
          </p>
          <div className="beyond-subtitle">
            <Heart size={20} className="heart-icon" />
            <span>Because growth is not built only through code, but also through memories.</span>
          </div>
        </motion.div>
      </div>

      <div className="memory-timeline-flow">
        {beyondTheScreenData.map((item, index) => (
          <MemoryCard key={item.id} item={item} index={index} />
        ))}
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="beyond-final-reflection"
      >
        <div className="glass-neo-container final-reflection-card">
          <div className="reflection-icon-group">
            <Users size={32} />
            <Coffee size={32} />
            <Camera size={32} />
          </div>
          <p className="final-quote">
            “In between projects, deadlines, failures, and ambitions… <br/>
            college quietly gave me friendships, memories, and moments <br/>
            that shaped who I am becoming.”
          </p>
          <div className="reflection-footer">
            <span>[ SYSTEM_LOG: HUMAN_CONNECTION_VERIFIED ]</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default BeyondTheScreen;
