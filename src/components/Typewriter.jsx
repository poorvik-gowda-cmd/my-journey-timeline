import { useState, useEffect } from 'react';

const Typewriter = ({ text, delay = 100, infinite = true }) => {
  const [currentText, setCurrentText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timeout;

    if (!isDeleting && currentIndex < text.length) {
      timeout = setTimeout(() => {
        setCurrentText((prevText) => prevText + text[currentIndex]);
        setCurrentIndex((prevIndex) => prevIndex + 1);
      }, delay);
    } else if (isDeleting && currentIndex > 0) {
      timeout = setTimeout(() => {
        setCurrentText((prevText) => prevText.slice(0, -1));
        setCurrentIndex((prevIndex) => prevIndex - 1);
      }, delay / 2);
    } else if (infinite) {
      timeout = setTimeout(() => {
        setIsDeleting(!isDeleting);
      }, 1000);
    }

    return () => clearTimeout(timeout);
  }, [currentIndex, isDeleting, text, delay, infinite]);

  return (
    <span>
      {currentText}
      <span className="typewriter-cursor" />
    </span>
  );
};

export default Typewriter;
