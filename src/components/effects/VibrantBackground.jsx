import React from 'react';
import { motion } from 'framer-motion';

// Emotional atmospheric background with Spider-Verse style color storytelling
// Colors aren't just aesthetic; they ARE the emotion
export default function VibrantBackground() {
  // Emotional color palette inspired by Spider-Verse
  // Miles's world: Dark, sharp with hints of hope
  const emotionalColors = [
    { color: '#FF006E', name: 'passion', opacity: 0.06 }, // Deep pink - passion/danger
    { color: '#00D9FF', name: 'hope', opacity: 0.08 }, // Cyan - hope/belonging
    { color: '#FFE135', name: 'energy', opacity: 0.05 }, // Yellow - energy/chaos
    { color: '#7209B7', name: 'mystery', opacity: 0.07 }, // Purple - mystery/multiverse
  ];

  // Noir-inspired darker tones for depth
  const noirAccents = [
    { color: '#B91F23', name: 'dread', opacity: 0.04 }, // Dark red - dread
    { color: '#1A1A2E', name: 'noir', opacity: 0.10 }, // Deep blue-black
    { color: '#0F3460', name: 'longing', opacity: 0.08 }, // Dark blue - longing
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Emotional atmospheric orbs - slow, heavy movement */}
      {emotionalColors.map((item, i) => (
        <motion.div
          key={item.name}
          className="absolute rounded-full blur-3xl"
          style={{
            backgroundColor: item.color,
            opacity: item.opacity,
          }}
          animate={{
            x: [
              `${15 + i * 22}%`,
              `${25 + i * 18}%`,
              `${8 + i * 28}%`,
              `${15 + i * 22}%`
            ],
            y: [
              `${25 + i * 18}%`,
              `${45 + i * 12}%`,
              `${18 + i * 22}%`,
              `${25 + i * 18}%`
            ],
            scale: [1, 1.3, 0.85, 1],
          }}
          transition={{
            duration: 20 + i * 3,
            repeat: Infinity,
            ease: [0.45, 0.05, 0.55, 0.95] // Heavier easing for emotional weight
          }}
          initial={{
            width: `${350 + i * 120}px`,
            height: `${350 + i * 120}px`,
            x: `${15 + i * 22}%`,
            y: `${25 + i * 18}%`
          }}
        />
      ))}

      {/* Noir-inspired darker accents */}
      {noirAccents.map((item, i) => (
        <motion.div
          key={`noir-${item.name}`}
          className="absolute rounded-full blur-2xl"
          style={{
            backgroundColor: item.color,
            opacity: item.opacity,
          }}
          animate={{
            x: [
              `${60 + i * 15}%`,
              `${70 + i * 10}%`,
              `${55 + i * 20}%`,
              `${60 + i * 15}%`
            ],
            y: [
              `${40 + i * 20}%`,
              `${55 + i * 15}%`,
              `${35 + i * 25}%`,
              `${40 + i * 20}%`
            ],
            scale: [1, 1.2, 0.9, 1],
          }}
          transition={{
            duration: 18 + i * 2,
            repeat: Infinity,
            ease: [0.45, 0.05, 0.55, 0.95]
          }}
          initial={{
            width: `${280 + i * 100}px`,
            height: `${280 + i * 100}px`,
            x: `${60 + i * 15}%`,
            y: `${40 + i * 20}%`
          }}
        />
      ))}

      {/* Subtle halftone pattern - comic book aesthetic */}
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: [0.02, 0.04, 0.02],
          backgroundPosition: ['0% 0%', '100% 100%', '0% 0%']
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'linear'
        }}
        style={{
          backgroundImage: `
            radial-gradient(circle, rgba(255, 0, 110, 0.03) 1px, transparent 1px),
            radial-gradient(circle, rgba(0, 217, 255, 0.03) 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
          backgroundPosition: '0 0, 10px 10px'
        }}
      />

      {/* Atmospheric "wrong universe" hints - subtle color pulses */}
      {emotionalColors.map((item, i) => (
        <motion.div
          key={`pulse-${item.name}`}
          className="absolute rounded-full"
          style={{
            left: `${20 + i * 30}%`,
            top: `${30 + i * 25}%`,
            width: '3px',
            height: '3px',
            backgroundColor: item.color,
            boxShadow: `0 0 60px 30px ${item.color}`,
          }}
          animate={{
            opacity: [0, 0.12, 0],
            scale: [1, 2.5, 1],
          }}
          transition={{
            duration: 4 + i * 0.7,
            repeat: Infinity,
            delay: i * 1.2,
            ease: [0.45, 0.05, 0.55, 0.95]
          }}
        />
      ))}

      {/* Fractured light particles - universe instability */}
      {Array.from({ length: 6 }).map((_, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1"
          style={{
            backgroundColor: emotionalColors[i % emotionalColors.length].color,
            opacity: 0.08,
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' // Diamond
          }}
          animate={{
            y: [0, -150, -300],
            opacity: [0, 0.15, 0],
            scale: [1, 2, 0.5],
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 15 + i * 3,
            repeat: Infinity,
            delay: i * 2.5,
            ease: 'linear'
          }}
        />
      ))}

      {/* Subtle chromatic aberration grid */}
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: [0.015, 0.03, 0.015],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: [0.45, 0.05, 0.55, 0.95]
        }}
        style={{
          backgroundImage: `
            linear-gradient(rgba(255, 0, 0, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 0, 0.02) 1px, transparent 1px),
            linear-gradient(rgba(0, 0, 255, 0.02) 1px, transparent 1px)
          `,
          backgroundSize: '100px 100px, 100px 100px, 100px 100px',
          backgroundPosition: '0 0, 2px 2px, -2px -2px'
        }}
      />

      {/* Emotional color wash - adds atmosphere */}
      <motion.div
        className="absolute inset-0"
        animate={{
          opacity: [0.02, 0.05, 0.02],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: [0.45, 0.05, 0.55, 0.95]
        }}
        style={{
          background: `
            radial-gradient(ellipse at 20% 30%, rgba(255, 0, 110, 0.04), transparent 50%),
            radial-gradient(ellipse at 80% 70%, rgba(0, 217, 255, 0.04), transparent 50%),
            radial-gradient(ellipse at 50% 50%, rgba(114, 9, 183, 0.03), transparent 60%)
          `
        }}
      />
    </div>
  );
}
