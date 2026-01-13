import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Actual glitching on hover - rapid flickering and jumps
export default function HoverGlitch({ children, className = "", intensity = "medium" }) {
  const [isHovered, setIsHovered] = useState(false);
  const [glitchSquares, setGlitchSquares] = useState([]);

  const clashingColors = ['#FF0000', '#00FF00', '#0000FF', '#FF00FF', '#FFFF00', '#00FFFF', '#FF1493', '#FF6B00'];

  const intensityConfig = {
    low: { count: 8, spread: 100 },
    medium: { count: 15, spread: 200 },
    high: { count: 25, spread: 300 }
  }[intensity];

  useEffect(() => {
    if (!isHovered) return;

    const glitchInterval = setInterval(() => {
      const burst = Array.from({ length: intensityConfig.count }).map(() => ({
        id: Math.random(),
        x: (Math.random() - 0.5) * intensityConfig.spread,
        y: (Math.random() - 0.5) * intensityConfig.spread,
        size: Math.random() * 50 + 20,
        color: clashingColors[Math.floor(Math.random() * clashingColors.length)],
        shape: ['square', 'diamond'][Math.floor(Math.random() * 2)]
      }));

      setGlitchSquares(burst);

      // Remove after rapid flicker
      setTimeout(() => {
        setGlitchSquares([]);
      }, Math.random() * 80 + 40);
    }, Math.random() * 150 + 80);

    return () => clearInterval(glitchInterval);
  }, [isHovered, intensityConfig.count, intensityConfig.spread]);

  return (
    <motion.div
      className={`relative ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setGlitchSquares([]);
      }}
    >
      {children}

      {/* Rapidly flickering glitch squares */}
      <AnimatePresence>
        {glitchSquares.map((glitch) => (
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
              opacity: [0, 0.9, 0, 0.7, 0],
              x: [0, glitch.x, glitch.x * 0.5, glitch.x],
              y: [0, glitch.y, glitch.y * 0.5, glitch.y],
              scale: [0, 1, 0.5, 1, 0],
              rotate: [0, Math.random() * 180 - 90],
              backgroundColor: clashingColors
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: 0.15,
              ease: "linear",
              times: [0, 0.25, 0.5, 0.75, 1]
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

      {/* Rapid RGB chromatic aberration glitch */}
      {isHovered && (
        <>
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              opacity: [0, 0.6, 0, 0.4, 0, 0.5, 0],
              x: [0, 10, -5, 8, -3, 6, 0],
              y: [0, -4, 3, -2, 4, -1, 0]
            }}
            transition={{
              duration: 0.2,
              repeat: Infinity,
              ease: "linear",
              times: [0, 0.14, 0.28, 0.42, 0.57, 0.85, 1]
            }}
            style={{
              color: '#FF0000',
              mixBlendMode: 'screen',
            }}
          >
            {children}
          </motion.div>
          <motion.div
            className="absolute inset-0 pointer-events-none"
            animate={{
              opacity: [0, 0.5, 0, 0.6, 0, 0.4, 0],
              x: [0, -10, 5, -8, 3, -6, 0],
              y: [0, 4, -3, 2, -4, 1, 0]
            }}
            transition={{
              duration: 0.2,
              repeat: Infinity,
              ease: "linear",
              times: [0, 0.14, 0.28, 0.42, 0.57, 0.85, 1]
            }}
            style={{
              color: '#00FFFF',
              mixBlendMode: 'screen',
            }}
          >
            {children}
          </motion.div>
        </>
      )}
    </motion.div>
  );
}
