import { motion } from 'framer-motion';
import { story } from '../data/story';
import { User, Code, Mail, ChevronRight, Users } from 'lucide-react';

const Hero = ({ onStart }) => {
  return (
    <section className="neo-hero-section">
      <motion.div 
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="neo-hero-container"
      >
        {/* Profile Card Sidebar */}
        <div className="neo-profile-sidebar">
          <div className="profile-img-container">
            <img src="/images/poorvik_profile.png" alt="Poorvik A" />
          </div>
          <div className="profile-details">
            <div className="neo-mission-tag" style={{ background: 'var(--accent1)' }}>ID_VERIFIED</div>
            <h3>{story.bio.name}</h3>
            <p className="hero-sub-title">{story.bio.title}</p>
            <div className="profile-stats">
              <div className="stat"><span>BATTLES</span> 12+</div>
              <div className="stat"><span>LVL</span> JUNIOR_ML</div>
              <div className="stat"><span>XP</span> 2024_ACTIVE</div>
            </div>
          </div>
        </div>

        {/* Main Hero Content */}
        <div className="neo-hero-main">
          <div className="neo-mission-tag">MISSION_LOG // BUILD_YOUR_JOURNEY</div>
          
          {/* THE MISSING INTRO PART */}
          <div className="neo-intro-box">
             <span className="intro-badge">INTEL_BRIEF</span>
             <p>{story.intro}</p>
          </div>

          <h1 className="neo-hero-title">
            BUILD <br/> YOUR <br/> JOURNEY
          </h1>
          
          <div className="neo-hero-actions">
            <button className="neo-start-btn" onClick={onStart}>
              INITIALIZE STORY_MODE <ChevronRight size={32} />
            </button>
            <button className="neo-offscreen-btn" onClick={() => { window.location.hash = 'beyond'; onStart(); }}>
              VIEW_OFFSCREEN_LOG <Users size={24} />
            </button>
            <div className="neo-hero-socials">
              <a href={story.bio.socials.linkedin} target="_blank" className="neo-icon-box" title="LinkedIn"><User size={28} /></a>
              <a href={story.bio.socials.github} target="_blank" className="neo-icon-box" title="GitHub"><Code size={28} /></a>
              <a href={`mailto:${story.bio.socials.email}`} className="neo-icon-box" title="Email"><Mail size={28} /></a>
            </div>
          </div>

          <div className="neo-hero-footer">
            <p>JEE ASPIRANT ➔ ML EXPLORER. <br/> THE CHRONICLES OF CURIOSITY AND PERSISTENCE.</p>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
