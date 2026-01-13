import React from 'react';
import { motion } from 'framer-motion';

// Emotional Color Storytelling System
// Each "universe/zone" has its own emotional color palette
export default function EmotionalColorZone({
  children,
  emotion = 'bold',
  intensity = 'medium',
  className = ''
}) {
  // Emotion-based color palettes inspired by Spider-Verse
  const emotionalPalettes = {
    // BOLD & CONFIDENT - Purple/Blue dominance (Hero energy)
    bold: {
      primary: '#8B5CF6',    // Purple
      secondary: '#3B82F6',  // Blue
      accent: '#6366F1',     // Indigo
      glow: 'rgba(139, 92, 246, 0.4)',
      gradient: 'radial-gradient(circle at 30% 50%, rgba(139, 92, 246, 0.35) 0%, rgba(59, 130, 246, 0.25) 40%, transparent 70%)',
      atmosphere: 'Powerful, confident, heroic',
      textShadow: '0 0 80px rgba(139, 92, 246, 0.8), 0 0 160px rgba(59, 130, 246, 0.6)'
    },

    // MYSTERIOUS & CREATIVE - Deep Purple/Indigo (Innovation, intrigue)
    mysterious: {
      primary: '#6366F1',    // Indigo
      secondary: '#8B5CF6',  // Purple
      accent: '#A855F7',     // Deep purple
      glow: 'rgba(99, 102, 241, 0.5)',
      gradient: 'radial-gradient(circle at 60% 40%, rgba(99, 102, 241, 0.4) 0%, rgba(139, 92, 246, 0.3) 35%, rgba(168, 85, 247, 0.2) 60%, transparent 80%)',
      atmosphere: 'Mysterious, innovative, deep',
      textShadow: '0 0 70px rgba(99, 102, 241, 0.9), 0 0 140px rgba(139, 92, 246, 0.7)'
    },

    // ENERGETIC & TECHNICAL - Cyan/Blue (Action, precision)
    energetic: {
      primary: '#3B82F6',    // Blue
      secondary: '#06B6D4',  // Cyan
      accent: '#0EA5E9',     // Sky blue
      glow: 'rgba(59, 130, 246, 0.5)',
      gradient: 'radial-gradient(circle at 70% 50%, rgba(59, 130, 246, 0.4) 0%, rgba(6, 182, 212, 0.35) 40%, rgba(14, 165, 233, 0.2) 65%, transparent 80%)',
      atmosphere: 'Energetic, technical, precise',
      textShadow: '0 0 90px rgba(59, 130, 246, 0.8), 0 0 180px rgba(6, 182, 212, 0.6)'
    },

    // INTENSE & URGENT - Deep Purple/Magenta (Compelling, dramatic)
    intense: {
      primary: '#A855F7',    // Deep purple
      secondary: '#EC4899',  // Pink
      accent: '#D946EF',     // Fuchsia
      glow: 'rgba(168, 85, 247, 0.6)',
      gradient: 'radial-gradient(circle at 50% 50%, rgba(168, 85, 247, 0.5) 0%, rgba(236, 72, 153, 0.4) 35%, rgba(217, 70, 239, 0.3) 60%, transparent 75%)',
      atmosphere: 'Intense, urgent, dramatic',
      textShadow: '0 0 100px rgba(168, 85, 247, 0.9), 0 0 200px rgba(236, 72, 153, 0.7)'
    },

    // LONELY & ISOLATED - Muted Purple/Blue-Gray (Melancholy, introspection)
    lonely: {
      primary: '#7C3AED',    // Purple
      secondary: '#475569',  // Slate
      accent: '#6366F1',     // Indigo
      glow: 'rgba(124, 58, 237, 0.3)',
      gradient: 'radial-gradient(circle at 40% 60%, rgba(124, 58, 237, 0.25) 0%, rgba(71, 85, 105, 0.2) 45%, transparent 70%)',
      atmosphere: 'Lonely, introspective, melancholic',
      textShadow: '0 0 60px rgba(124, 58, 237, 0.6), 0 0 120px rgba(71, 85, 105, 0.4)'
    },

    // CHAOTIC & UNSTABLE - Multi-color clash (Disorienting, fractured)
    chaotic: {
      primary: '#8B5CF6',    // Purple
      secondary: '#FF0000',  // Red
      accent: '#00FFFF',     // Cyan
      glow: 'rgba(255, 0, 255, 0.6)',
      gradient: 'radial-gradient(circle at 50% 50%, rgba(139, 92, 246, 0.4) 0%, rgba(255, 0, 0, 0.3) 30%, rgba(0, 255, 255, 0.3) 60%, transparent 80%)',
      atmosphere: 'Chaotic, unstable, fractured',
      textShadow: '0 0 80px rgba(255, 0, 255, 0.8), 0 0 160px rgba(139, 92, 246, 0.6)'
    }
  };

  const palette = emotionalPalettes[emotion];

  const intensityConfig = {
    low: { opacity: 0.3, blur: 80, scale: 0.9 },
    medium: { opacity: 0.5, blur: 100, scale: 1.0 },
    high: { opacity: 0.7, blur: 120, scale: 1.1 }
  }[intensity];

  return (
    <div className={`relative ${className}`}>
      {/* Animated Emotional Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            background: [
              palette.gradient,
              palette.gradient.replace(/circle at \d+% \d+%/, `circle at ${Math.random() * 40 + 30}% ${Math.random() * 40 + 30}%`),
              palette.gradient.replace(/circle at \d+% \d+%/, `circle at ${Math.random() * 40 + 30}% ${Math.random() * 40 + 30}%`),
              palette.gradient,
            ]
          }}
          transition={{
            duration: emotion === 'chaotic' ? 8 : 15,
            repeat: Infinity,
            ease: emotion === 'chaotic' ? [0.45, 0.05, 0.55, 0.95] : 'linear'
          }}
          className="absolute inset-0"
          style={{ opacity: intensityConfig.opacity }}
        />

        {/* Pulsing Glow */}
        <motion.div
          animate={{
            opacity: [intensityConfig.opacity * 0.5, intensityConfig.opacity * 0.8, intensityConfig.opacity * 0.5],
            scale: [intensityConfig.scale, intensityConfig.scale * 1.1, intensityConfig.scale]
          }}
          transition={{
            duration: emotion === 'chaotic' ? 2 : 4,
            repeat: Infinity,
            ease: 'easeInOut'
          }}
          className="absolute inset-0"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${palette.glow} 0%, transparent 60%)`,
            filter: `blur(${intensityConfig.blur}px)`
          }}
        />

        {/* Grid overlay with emotional color */}
        {emotion !== 'chaotic' && (
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `
                linear-gradient(${palette.primary}40 1px, transparent 1px),
                linear-gradient(90deg, ${palette.primary}40 1px, transparent 1px)
              `,
              backgroundSize: '100px 100px',
              opacity: 0.1
            }}
          />
        )}

        {/* Chaotic distortion for chaotic emotion */}
        {emotion === 'chaotic' && (
          <motion.div
            animate={{
              rotate: [0, 5, -5, 0],
              scale: [1, 1.02, 0.98, 1],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
            className="absolute inset-0"
            style={{
              background: `
                repeating-linear-gradient(
                  45deg,
                  ${palette.primary}20 0px,
                  transparent 2px,
                  transparent 4px,
                  ${palette.secondary}20 4px,
                  transparent 6px,
                  transparent 8px,
                  ${palette.accent}20 8px,
                  transparent 10px,
                  transparent 20px
                )
              `,
              opacity: 0.15
            }}
          />
        )}

        {/* Emotional light rays */}
        <div className="absolute inset-0" style={{ opacity: 0.2 }}>
          {Array.from({ length: 3 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                left: `${i * 33}%`,
                top: 0,
                width: '1px',
                height: '100%',
                background: `linear-gradient(to bottom, transparent, ${palette.primary}, transparent)`,
                boxShadow: `0 0 20px ${palette.primary}, 0 0 40px ${palette.secondary}`
              }}
              animate={{
                opacity: [0.2, 0.5, 0.2],
                scaleY: [1, 1.2, 1]
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                delay: i * 0.5,
                ease: 'easeInOut'
              }}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}

// Export palette info for use in other components
export function getEmotionalPalette(emotion) {
  const palettes = {
    bold: {
      primary: '#8B5CF6',
      secondary: '#3B82F6',
      accent: '#6366F1',
      glow: 'rgba(139, 92, 246, 0.4)',
      textShadow: '0 0 80px rgba(139, 92, 246, 0.8), 0 0 160px rgba(59, 130, 246, 0.6)'
    },
    mysterious: {
      primary: '#6366F1',
      secondary: '#8B5CF6',
      accent: '#A855F7',
      glow: 'rgba(99, 102, 241, 0.5)',
      textShadow: '0 0 70px rgba(99, 102, 241, 0.9), 0 0 140px rgba(139, 92, 246, 0.7)'
    },
    energetic: {
      primary: '#3B82F6',
      secondary: '#06B6D4',
      accent: '#0EA5E9',
      glow: 'rgba(59, 130, 246, 0.5)',
      textShadow: '0 0 90px rgba(59, 130, 246, 0.8), 0 0 180px rgba(6, 182, 212, 0.6)'
    },
    intense: {
      primary: '#A855F7',
      secondary: '#EC4899',
      accent: '#D946EF',
      glow: 'rgba(168, 85, 247, 0.6)',
      textShadow: '0 0 100px rgba(168, 85, 247, 0.9), 0 0 200px rgba(236, 72, 153, 0.7)'
    },
    lonely: {
      primary: '#7C3AED',
      secondary: '#475569',
      accent: '#6366F1',
      glow: 'rgba(124, 58, 237, 0.3)',
      textShadow: '0 0 60px rgba(124, 58, 237, 0.6), 0 0 120px rgba(71, 85, 105, 0.4)'
    },
    chaotic: {
      primary: '#8B5CF6',
      secondary: '#FF0000',
      accent: '#00FFFF',
      glow: 'rgba(255, 0, 255, 0.6)',
      textShadow: '0 0 80px rgba(255, 0, 255, 0.8), 0 0 160px rgba(139, 92, 246, 0.6)'
    }
  };

  return palettes[emotion] || palettes.bold;
}
