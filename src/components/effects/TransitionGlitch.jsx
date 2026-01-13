import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Intense transition glitch effect for section changes
export default function TransitionGlitch({ trigger = false, duration = 0.8 }) {
  const [isActive, setIsActive] = useState(false);

  // Spider-Verse clashing colors
  const clashingColors = [
    '#FF0000', // Red
    '#00FF00', // Green
    '#FFFF00', // Yellow
    '#0000FF', // Blue
    '#FF00FF', // Magenta
    '#00FFFF', // Cyan
    '#FF1493', // Pink
    '#FF6B00', // Orange
  ];

  useEffect(() => {
    if (trigger) {
      setIsActive(true);
      setTimeout(() => setIsActive(false), duration * 1000);
    }
  }, [trigger, duration]);

  if (!isActive) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-[100]">
      <AnimatePresence>
        {/* Fractured screen effect - horizontal bands */}
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={`band-${i}`}
            className="absolute left-0 right-0"
            style={{
              top: `${(i / 20) * 100}%`,
              height: `${100 / 20}%`,
              backgroundColor: clashingColors[i % clashingColors.length],
              mixBlendMode: 'screen'
            }}
            initial={{ x: i % 2 === 0 ? '-100%' : '100%', opacity: 0 }}
            animate={{
              x: [
                i % 2 === 0 ? '-100%' : '100%',
                i % 2 === 0 ? '20%' : '-20%',
                i % 2 === 0 ? '100%' : '-100%'
              ],
              opacity: [0, 0.8, 0.6, 0]
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: duration * 0.8,
              delay: i * 0.01,
              ease: [0.87, 0, 0.13, 1],
              times: [0, 0.4, 0.7, 1]
            }}
          />
        ))}

        {/* Jagged triangle explosion from center */}
        {Array.from({ length: 40 }).map((_, i) => {
          const angle = (i / 40) * 360;
          const distance = 200 + Math.random() * 400;
          const size = 40 + Math.random() * 80;

          return (
            <motion.div
              key={`triangle-${i}`}
              className="absolute"
              style={{
                left: '50%',
                top: '50%',
                width: size,
                height: size,
                clipPath: 'polygon(50% 0%, 100% 100%, 0% 100%)',
                backgroundColor: clashingColors[Math.floor(Math.random() * clashingColors.length)],
                mixBlendMode: 'screen',
                filter: 'contrast(180%) brightness(140%) saturate(250%)'
              }}
              initial={{
                x: 0,
                y: 0,
                opacity: 0,
                scale: 0,
                rotate: Math.random() * 360
              }}
              animate={{
                x: Math.cos(angle * Math.PI / 180) * distance,
                y: Math.sin(angle * Math.PI / 180) * distance,
                opacity: [0, 0.9, 0.7, 0],
                scale: [0, 1.2, 0.8, 0],
                rotate: [
                  Math.random() * 360,
                  Math.random() * 360 + 180,
                  Math.random() * 360 + 360
                ]
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: duration,
                delay: i * 0.008,
                ease: [0.87, 0, 0.13, 1]
              }}
            />
          );
        })}

        {/* Full screen color flashes */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.6, 0, 0.5, 0, 0.4, 0],
            backgroundColor: clashingColors
          }}
          transition={{
            duration: duration,
            times: [0, 0.1, 0.2, 0.4, 0.6, 0.8, 1],
            ease: 'linear'
          }}
        />

        {/* Chromatic aberration pulse */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.5, 0.3, 0],
          }}
          transition={{
            duration: duration,
            ease: [0.25, 0.1, 0.25, 1]
          }}
          style={{
            background: `
              radial-gradient(circle at 50% 50%, rgba(255,0,0,0.4), transparent 40%),
              radial-gradient(circle at 48% 50%, rgba(0,255,0,0.4), transparent 40%),
              radial-gradient(circle at 52% 50%, rgba(0,0,255,0.4), transparent 40%)
            `,
            mixBlendMode: 'screen'
          }}
        />

        {/* Scan lines racing across */}
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={`scan-${i}`}
            className="absolute left-0 right-0"
            style={{
              height: '4px',
              background: `linear-gradient(90deg, ${clashingColors[i * 2]}, ${clashingColors[i * 2 + 1]})`,
              boxShadow: `0 0 20px ${clashingColors[i * 2]}`,
              mixBlendMode: 'screen'
            }}
            initial={{ top: '-10px' }}
            animate={{
              top: '110%',
            }}
            transition={{
              duration: duration * 0.6,
              delay: i * 0.15,
              ease: 'linear'
            }}
          />
        ))}

        {/* Pixel blocks */}
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={`pixel-${i}`}
            className="absolute"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              width: `${20 + Math.random() * 40}px`,
              height: `${10 + Math.random() * 20}px`,
              backgroundColor: clashingColors[i % clashingColors.length],
              mixBlendMode: 'screen'
            }}
            initial={{ opacity: 0, scale: 0 }}
            animate={{
              opacity: [0, 0.8, 0],
              scale: [0, 1.2, 0],
              rotate: [0, Math.random() * 180]
            }}
            transition={{
              duration: duration * 0.7,
              delay: Math.random() * duration * 0.3,
              ease: [0.25, 0.1, 0.25, 1]
            }}
          />
        ))}

        {/* Digital noise overlay */}
        <motion.div
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{
            opacity: [0, 0.3, 0.2, 0.4, 0],
          }}
          transition={{
            duration: duration,
            ease: 'linear'
          }}
          style={{
            backgroundImage: `
              repeating-linear-gradient(
                0deg,
                transparent,
                transparent 2px,
                rgba(255, 255, 255, 0.03) 2px,
                rgba(255, 255, 255, 0.03) 4px
              )
            `,
            backgroundSize: '100% 4px',
            animation: 'noise 0.1s steps(8) infinite'
          }}
        />
      </AnimatePresence>
    </div>
  );
}
