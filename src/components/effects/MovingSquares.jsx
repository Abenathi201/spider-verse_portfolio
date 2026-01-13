import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Actual glitching background - flickering, jumping, chaotic
export default function MovingSquares({ scrollY = 0 }) {
  const [glitchSquares, setGlitchSquares] = useState([]);

  const clashingColors = [
    '#FF0000', '#00FF00', '#FFFF00', '#0000FF',
    '#FF00FF', '#00FFFF', '#FF1493', '#FF6B00'
  ];

  // Rapid glitch spawning
  useEffect(() => {
    const spawnGlitch = () => {
      const glitchBurst = Array.from({ length: Math.floor(Math.random() * 8) + 5 }).map(() => ({
        id: Math.random(),
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: Math.random() * 60 + 20,
        color: clashingColors[Math.floor(Math.random() * clashingColors.length)],
        duration: Math.random() * 150 + 50,
        shape: ['square', 'diamond'][Math.floor(Math.random() * 2)]
      }));

      setGlitchSquares(prev => [...prev, ...glitchBurst]);

      // Remove after flicker
      setTimeout(() => {
        setGlitchSquares(prev =>
          prev.filter(g => !glitchBurst.find(b => b.id === g.id))
        );
      }, Math.random() * 200 + 100);
    };

    const interval = setInterval(spawnGlitch, Math.random() * 800 + 400);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Rapidly flickering glitch squares */}
      <AnimatePresence>
        {glitchSquares.map((glitch) => (
          <motion.div
            key={glitch.id}
            className="absolute"
            initial={{
              left: `${glitch.x}%`,
              top: `${glitch.y}%`,
              opacity: 0
            }}
            animate={{
              opacity: [0, 0.8, 0, 0.6, 0, 0.9, 0],
              x: [0, Math.random() * 20 - 10, Math.random() * -20 + 10, 0],
              y: [0, Math.random() * 20 - 10, Math.random() * -20 + 10, 0],
              rotate: [0, Math.random() * 90 - 45, Math.random() * -90 + 45],
              backgroundColor: [
                glitch.color,
                clashingColors[Math.floor(Math.random() * clashingColors.length)],
                glitch.color
              ]
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: glitch.duration / 1000,
              ease: "linear",
              times: [0, 0.15, 0.3, 0.45, 0.6, 0.85, 1]
            }}
            style={{
              width: glitch.size,
              height: glitch.size,
              backgroundColor: glitch.color,
              mixBlendMode: 'screen',
              clipPath: glitch.shape === 'diamond'
                ? 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)'
                : 'none'
            }}
          />
        ))}
      </AnimatePresence>

      {/* Subtle ambient glitch particles (less intrusive) */}
      {Array.from({ length: 8 }).map((_, i) => {
        const baseX = (i * 25) % 100;
        const baseY = ((i * 35) % 100);

        return (
          <motion.div
            key={`ambient-${i}`}
            className="absolute"
            animate={{
              opacity: [0, 0.03, 0, 0.05, 0, 0.02, 0],
              x: [0, 20, -15, 30, -20, 10, 0],
              y: [0, -15, 25, -10, 20, -5, 0],
              backgroundColor: clashingColors,
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "linear",
              times: [0, 0.15, 0.3, 0.45, 0.6, 0.85, 1],
              delay: i * 0.3
            }}
            style={{
              width: 40 + i * 10,
              height: 40 + i * 10,
              backgroundColor: clashingColors[i % clashingColors.length],
              left: `${baseX}%`,
              top: `${baseY}%`,
              mixBlendMode: 'screen',
              filter: 'blur(2px)'
            }}
          />
        );
      })}
    </div>
  );
}
