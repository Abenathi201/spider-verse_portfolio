import React from 'react';
import { motion } from 'framer-motion';

// Creates fractured screen tear/rip effects with CLASHING colors (Spider-Verse style)
export default function ScreenTear({ trigger }) {
  if (!trigger) return null;

  // CLASHING color palette for painful, disorienting effect
  const clashingColors = [
    '#FF0000', // Bright red
    '#00FF00', // Bright green (clashes with red)
    '#FFFF00', // Bright yellow
    '#0000FF', // Bright blue
    '#FF00FF', // Magenta/Pink
    '#00FFFF', // Cyan (clashes with red)
  ];

  const tearCount = 12;

  const tears = Array.from({ length: tearCount }, (_, i) => ({
    id: i,
    y: (i / tearCount) * 100 + Math.random() * 5,
    height: Math.random() * 5 + 3,
    offset: (Math.random() - 0.5) * 60,
    color: clashingColors[Math.floor(Math.random() * clashingColors.length)],
    secondaryColor: clashingColors[Math.floor(Math.random() * clashingColors.length)],
    direction: Math.random() > 0.5 ? 1 : -1,
    delay: i * 0.02
  }));

  return (
    <div className="fixed inset-0 pointer-events-none z-50 overflow-hidden">
      {/* Fractured horizontal tears */}
      {tears.map((tear) => (
        <motion.div
          key={tear.id}
          className="absolute left-0 right-0"
          style={{
            top: `${tear.y}%`,
            height: `${tear.height}px`,
            mixBlendMode: 'screen'
          }}
          initial={{ x: 0, opacity: 0 }}
          animate={{
            x: [
              0,
              tear.offset * tear.direction * 0.6,
              tear.offset * tear.direction * 1.2,
              tear.offset * -tear.direction * 0.4,
              0
            ],
            opacity: [0, 0.9, 0.8, 0.6, 0],
            scaleX: [1, 1.02, 0.98, 1.01, 1],
            backgroundColor: [tear.color, tear.secondaryColor, tear.color]
          }}
          transition={{
            duration: 0.7,
            delay: tear.delay,
            times: [0, 0.25, 0.5, 0.75, 1],
            ease: [0.25, 0.1, 0.25, 1]
          }}
        />
      ))}

      {/* Jagged digital artifacts */}
      {Array.from({ length: 20 }).map((_, i) => (
        <motion.div
          key={`artifact-${i}`}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 25 + 12}px`,
            height: `${Math.random() * 25 + 12}px`,
            clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)', // Diamond shape
            backgroundColor: clashingColors[Math.floor(Math.random() * clashingColors.length)],
            mixBlendMode: 'screen'
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{
            opacity: [0, 0.8, 0.6, 0],
            scale: [0, 1.3, 1, 0],
            rotate: [0, Math.random() * 360],
            backgroundColor: clashingColors
          }}
          transition={{
            duration: 0.6,
            delay: Math.random() * 0.2,
            ease: [0.25, 0.1, 0.25, 1]
          }}
        />
      ))}

      {/* Clashing scan line distortions */}
      <motion.div
        className="absolute left-0 right-0 h-2"
        style={{
          background: 'linear-gradient(90deg, #FF0000, #00FF00, #0000FF)',
          boxShadow: '0 0 10px rgba(255,0,0,0.6), 0 0 10px rgba(0,255,0,0.6)'
        }}
        initial={{ top: '-10px' }}
        animate={{
          top: '110%',
        }}
        transition={{
          duration: 0.6,
          ease: 'linear',
          repeat: 1
        }}
      />

      {/* RGB separation for disorientation */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{
          opacity: [0, 0.25, 0.15, 0],
        }}
        transition={{
          duration: 0.7,
          ease: [0.25, 0.1, 0.25, 1]
        }}
        style={{
          background: `
            radial-gradient(circle at 30% 50%, rgba(255,0,0,0.3), transparent 40%),
            radial-gradient(circle at 70% 50%, rgba(0,255,0,0.3), transparent 40%),
            radial-gradient(circle at 50% 30%, rgba(0,0,255,0.3), transparent 40%)
          `,
          mixBlendMode: 'screen'
        }}
      />

      {/* Fractured pixel blocks */}
      {Array.from({ length: 15 }).map((_, i) => (
        <motion.div
          key={`block-${i}`}
          className="absolute"
          style={{
            left: `${(i * 7) % 100}%`,
            top: `${Math.random() * 100}%`,
            width: `${Math.random() * 40 + 20}px`,
            height: `${Math.random() * 6 + 3}px`,
            backgroundColor: clashingColors[i % clashingColors.length],
            mixBlendMode: 'screen'
          }}
          initial={{ opacity: 0, x: 0 }}
          animate={{
            opacity: [0, 0.7, 0.5, 0],
            x: [(Math.random() - 0.5) * 100, 0],
          }}
          transition={{
            duration: 0.5,
            delay: i * 0.03,
            ease: [0.25, 0.1, 0.25, 1]
          }}
        />
      ))}

      {/* Painful color flash overlay */}
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{
          opacity: [0, 0.2, 0, 0.3, 0, 0.15, 0],
          backgroundColor: clashingColors
        }}
        transition={{
          duration: 0.7,
          times: [0, 0.15, 0.3, 0.5, 0.7, 0.85, 1],
          ease: 'linear'
        }}
      />
    </div>
  );
}
