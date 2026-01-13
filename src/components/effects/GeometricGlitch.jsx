import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Creates puzzle-like, jagged triangular glitch shards with CLASHING colors (Spider-Verse style)
export default function GeometricGlitch({
  trigger = false,
  intensity = 'medium',
  position = 'center'
}) {
  const [shards, setShards] = useState([]);
  const [isActive, setIsActive] = useState(false);

  // CLASHING color palette - creates painful, disorienting effect
  const clashingColors = [
    '#FF0000', // Bright red
    '#00FF00', // Bright green (clashes with red)
    '#FFFF00', // Bright yellow
    '#0000FF', // Bright blue
    '#FF00FF', // Magenta/Pink
    '#00FFFF', // Cyan (clashes with red)
    '#FF1493', // Deep pink
    '#FF6B00', // Orange
  ];

  const intensityConfig = {
    low: { count: 30, size: 90, duration: 1.0 },
    medium: { count: 50, size: 120, duration: 1.3 },
    high: { count: 80, size: 160, duration: 1.6 }
  }[intensity];

  useEffect(() => {
    if (trigger) {
      setIsActive(true);

      // Generate jagged, puzzle-like triangular shards
      const newShards = Array.from({ length: intensityConfig.count }, (_, i) => {
        const angle = (i / intensityConfig.count) * 360 + Math.random() * 40;
        const distance = 120 + Math.random() * 280;

        // Various jagged triangular shapes
        const triangleVariations = [
          `50,5 95,85 5,85`, // Sharp triangle
          `50,10 90,90 10,75`, // Asymmetric triangle
          `30,10 90,50 15,90`, // Skewed triangle
          `50,15 85,80 15,80`, // Wide base triangle
          `60,10 95,90 25,70`, // Irregular triangle
        ];

        return {
          id: i,
          x: Math.cos(angle * Math.PI / 180) * distance,
          y: Math.sin(angle * Math.PI / 180) * distance,
          rotation: Math.random() * 360,
          scale: 0.5 + Math.random() * 0.9,
          color: clashingColors[Math.floor(Math.random() * clashingColors.length)],
          secondaryColor: clashingColors[Math.floor(Math.random() * clashingColors.length)],
          points: triangleVariations[Math.floor(Math.random() * triangleVariations.length)],
          size: Math.random() * intensityConfig.size + 40,
          velocity: Math.random() * 120 + 100,
          spinSpeed: 200 + Math.random() * 220,
          delay: i * 0.012
        };
      });

      setShards(newShards);

      setTimeout(() => {
        setIsActive(false);
        setTimeout(() => setShards([]), 350);
      }, intensityConfig.duration * 1000);
    }
  }, [trigger]);

  const positionStyles = {
    center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
    'top-left': 'top-0 left-0',
    'top-right': 'top-0 right-0',
    'bottom-left': 'bottom-0 left-0',
    'bottom-right': 'bottom-0 right-0'
  };

  if (!isActive) return null;

  return (
    <div
      className={`fixed ${positionStyles[position]} pointer-events-none z-50`}
      style={{ mixBlendMode: 'screen' }}
    >
      <AnimatePresence>
        {shards.map((shard) => (
          <motion.div
            key={shard.id}
            initial={{
              x: 0,
              y: 0,
              scale: 0,
              opacity: 0,
              rotate: 0
            }}
            animate={{
              x: [0, shard.x * 0.25, shard.x * 0.65, shard.x * 0.92, shard.x],
              y: [0, shard.y * 0.18, shard.y * 0.55, shard.y * 0.88, shard.y],
              scale: [0, shard.scale * 1.4, shard.scale, shard.scale * 0.95, 0],
              opacity: [0, 1, 0.9, 0.7, 0],
              rotate: [0, shard.spinSpeed * 0.35, shard.spinSpeed * 0.75, shard.spinSpeed, shard.spinSpeed * 1.15],
            }}
            exit={{ opacity: 0, scale: 0 }}
            transition={{
              duration: intensityConfig.duration,
              delay: shard.delay,
              ease: [0.25, 0.1, 0.25, 1],
              times: [0, 0.2, 0.5, 0.8, 1]
            }}
            className="absolute"
            style={{
              width: shard.size,
              height: shard.size,
            }}
          >
            {/* Jagged triangular shard with flashing colors */}
            <svg
              width="100%"
              height="100%"
              viewBox="0 0 100 100"
              style={{
                filter: 'drop-shadow(0 0 10px currentColor) drop-shadow(0 0 20px currentColor) contrast(180%) brightness(140%) saturate(200%)'
              }}
            >
              {/* Main triangle */}
              <motion.polygon
                points={shard.points}
                fill={shard.color}
                animate={{
                  fill: [shard.color, shard.secondaryColor, shard.color],
                  opacity: [0.9, 0.7, 1, 0.8, 0.9]
                }}
                transition={{
                  duration: 0.2,
                  repeat: Infinity,
                  repeatType: 'reverse',
                  ease: 'linear'
                }}
              />
              {/* Contrasting stroke for clash effect */}
              <motion.polygon
                points={shard.points}
                fill="none"
                stroke={shard.secondaryColor}
                strokeWidth="3"
                animate={{
                  stroke: [shard.secondaryColor, shard.color, shard.secondaryColor],
                  strokeWidth: [3, 5, 2, 4, 3],
                  opacity: [1, 0.7, 1]
                }}
                transition={{
                  duration: 0.15,
                  repeat: Infinity,
                  ease: 'linear'
                }}
              />
              {/* Additional inner triangle for fracture effect */}
              <motion.polygon
                points={`${50 + Math.random() * 10},${20 + Math.random() * 10} ${70 + Math.random() * 10},${70 + Math.random() * 10} ${30 + Math.random() * 10},${70 + Math.random() * 10}`}
                fill={shard.secondaryColor}
                opacity="0.6"
                animate={{
                  opacity: [0.6, 0.3, 0.7, 0.4, 0.6],
                }}
                transition={{
                  duration: 0.18,
                  repeat: Infinity,
                  ease: 'linear'
                }}
              />
            </svg>
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Painful, disorienting flash with clashing colors - MORE INTENSE */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: [0, 0.6, 0, 0.7, 0, 0.5, 0, 0.4, 0],
          scale: [1, 1.2, 1, 1.25, 1, 1.15, 1, 1.1, 1],
          backgroundColor: clashingColors
        }}
        transition={{
          duration: intensityConfig.duration,
          times: [0, 0.1, 0.2, 0.35, 0.5, 0.65, 0.8, 0.9, 1],
          ease: 'linear'
        }}
        className="absolute inset-0 w-screen h-screen"
        style={{
          transform: 'translate(-50%, -50%)',
          mixBlendMode: 'screen',
          filter: 'contrast(180%) brightness(140%) saturate(250%)'
        }}
      />

      {/* RGB color separation for added disorientation */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{
          opacity: [0, 0.3, 0, 0.4, 0, 0.25, 0],
        }}
        transition={{
          duration: intensityConfig.duration * 0.9,
          ease: 'linear'
        }}
        className="absolute inset-0 w-screen h-screen"
        style={{
          transform: 'translate(-50%, -50%)',
          background: 'radial-gradient(circle, rgba(255,0,0,0.2) 0%, rgba(0,255,0,0.2) 30%, rgba(0,0,255,0.2) 60%, transparent 80%)',
          mixBlendMode: 'overlay'
        }}
      />

      {/* Disorienting screen distortion */}
      <motion.div
        className="fixed inset-0 w-screen h-screen pointer-events-none"
        animate={{
          x: [0, -4, 3, -3, 2, 0],
          y: [0, 3, -4, 2, -2, 0],
          skewX: [0, 2, -1, 1, 0],
        }}
        transition={{
          duration: intensityConfig.duration * 0.85,
          ease: [0.25, 0.1, 0.25, 1]
        }}
      />
    </div>
  );
}
