import { motion } from 'framer-motion';

const NeoCard = ({ children, color, className = "", animationType = "stable" }) => {
  const getAnimation = () => {
    switch (animationType) {
      case 'floating':
        return {
          y: [0, -15, 0],
          transition: { duration: 3, repeat: Infinity, ease: "easeInOut" }
        };
      case 'energetic':
        return {
          scale: [1, 1.05, 1],
          rotate: [0, 1, -1, 0],
          transition: { duration: 0.5, repeat: Infinity, repeatType: "mirror" }
        };
      case 'glitchy':
        return {
          x: [0, -2, 2, -2, 2, 0],
          transition: { duration: 0.2, repeat: Infinity }
        };
      case 'impactful':
        return {
          boxShadow: ["8px 8px 0px 0px #000", "12px 12px 0px 0px #000", "8px 8px 0px 0px #000"],
          transition: { duration: 1, repeat: Infinity }
        }
      default:
        return {};
    }
  };

  return (
    <motion.div
      className={`neo-card ${className}`}
      style={{ backgroundColor: color }}
      whileHover={{ 
        scale: 1.02, 
        rotate: -1,
        transition: { type: "spring", stiffness: 400, damping: 10 } 
      }}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      animate={getAnimation()}
    >
      {children}
    </motion.div>
  );
};

export default NeoCard;
