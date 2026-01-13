import React, { useEffect, useState, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';

// Rapid glitching on scroll - instant jumps and flickers
export default function ScrollGlitchTrigger({ children, threshold = 0.5 }) {
  const [glitchActive, setGlitchActive] = useState(false);
  const [glitchBurst, setGlitchBurst] = useState([]);
  const elementRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: elementRef,
    offset: ["start end", "end start"]
  });

  const clashingColors = ['#FF0000', '#00FF00', '#0000FF', '#FF00FF', '#FFFF00', '#00FFFF', '#FF1493', '#FF6B00'];

  useEffect(() => {
    const unsubscribe = scrollYProgress.onChange((latest) => {
      if (latest > threshold && !glitchActive) {
        setGlitchActive(true);

        // Generate rapid glitch bursts
        const burstCount = 4;
        for (let b = 0; b < burstCount; b++) {
          setTimeout(() => {
            const burst = Array.from({ length: 20 }).map(() => ({
              id: Math.random(),
              x: (Math.random() - 0.5) * 500,
              y: (Math.random() - 0.5) * 500,
              size: Math.random() * 60 + 20,
              color: clashingColors[Math.floor(Math.random() * clashingColors.length)],
              shape: ['square', 'diamond'][Math.floor(Math.random() * 2)]
            }));
            setGlitchBurst(burst);

            setTimeout(() => setGlitchBurst([]), Math.random() * 100 + 50);
          }, b * 120);
        }

        setTimeout(() => setGlitchActive(false), 600);
      }
    });

    return () => unsubscribe();
  }, [scrollYProgress, threshold, glitchActive]);

  const x = useTransform(scrollYProgress, [0, 0.5, 1], [0, -5, 0]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.5, 1, 0.5]);

  return (
    <motion.div
      ref={elementRef}
      style={{ x, opacity }}
      className="relative"
    >
      {children}

      {/* Rapid flickering glitch on scroll */}
      <AnimatePresence>
        {glitchBurst.map((glitch) => (
          <motion.div
            key={glitch.id}
            className="absolute pointer-events-none"
            initial={{
              opacity: 0,
              x: 0,
              y: 0,
              scale: 0
            }}
            animate={{
              opacity: [0, 1, 0, 0.8, 0],
              x: [0, glitch.x * 0.3, glitch.x * 0.7, glitch.x],
              y: [0, glitch.y * 0.3, glitch.y * 0.7, glitch.y],
              scale: [0, 1.2, 0.6, 1, 0],
              rotate: [0, Math.random() * 360],
              backgroundColor: clashingColors
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.15,
              ease: "linear",
              times: [0, 0.2, 0.5, 0.8, 1]
            }}
            style={{
              width: glitch.size,
              height: glitch.size,
              backgroundColor: glitch.color,
              mixBlendMode: 'screen',
              left: '50%',
              top: '50%',
              clipPath: glitch.shape === 'diamond'
                ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
                : 'none'
            }}
          />
        ))}
      </AnimatePresence>

      {/* Rapid color flash on trigger */}
      {glitchActive && (
        <AnimatePresence>
          {Array.from({ length: 4 }).map((_, i) => (
            <motion.div
              key={`flash-${i}`}
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{
                opacity: [0, 0.5, 0, 0.4, 0, 0.3, 0],
                backgroundColor: clashingColors
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: 0.15,
                delay: i * 0.12,
                ease: "linear",
                times: [0, 0.15, 0.3, 0.45, 0.6, 0.85, 1]
              }}
              style={{
                backgroundColor: clashingColors[i * 2 % clashingColors.length],
                mixBlendMode: 'screen',
                filter: 'blur(3px)'
              }}
            />
          ))}
        </AnimatePresence>
      )}
    </motion.div>
  );
}
