import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ScrollGlitch({ children, delay = 0 }) {
  const [isGlitching, setIsGlitching] = useState(false);
  const { scrollYProgress } = useScroll();
  
  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((latest) => {
      // Glitch when scrolling through this element
      if (latest > delay && latest < delay + 0.3) {
        if (Math.random() > 0.7) {
          setIsGlitching(true);
          setTimeout(() => setIsGlitching(false), 100);
        }
      }
    });
    
    return () => unsubscribe();
  }, [scrollYProgress, delay]);

  return (
    <motion.div
      animate={isGlitching ? {
        x: [0, -8, 6, -4, 8, 0],
        y: [0, 4, -6, 8, -4, 0],
        rotate: [0, -2, 1, -1, 2, 0],
        scaleX: [1, 1.02, 0.98, 1.01, 0.99, 1],
        filter: [
          'hue-rotate(0deg)',
          'hue-rotate(120deg)',
          'hue-rotate(240deg)',
          'hue-rotate(360deg)'
        ]
      } : {}}
      transition={{ duration: 0.15, ease: 'linear' }}
    >
      {children}
    </motion.div>
  );
}