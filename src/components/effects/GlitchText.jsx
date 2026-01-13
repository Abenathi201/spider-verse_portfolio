import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function GlitchText({
  children,
  className = "",
  intensity = "medium",
  continuous = false
}) {
  const [isGlitching, setIsGlitching] = useState(false);
  const [glitchLayers, setGlitchLayers] = useState([]);
  const textRef = useRef(null);

  useEffect(() => {
    if (continuous) {
      const interval = setInterval(() => {
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 800);
      }, 3000 + Math.random() * 2000); // More frequent continuous glitches
      return () => clearInterval(interval);
    }
  }, [continuous]);

  useEffect(() => {
    if (isGlitching) {
      // Generate jagged, puzzle-like glitch layers with CLASHING colors
      const generateLayers = () => {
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

        const layers = Array.from({ length: 8 }, (_, i) => {
          // Create jagged, triangular clip paths
          const randomPoints = () => {
            const points = [];
            for (let j = 0; j < 4; j++) {
              points.push(`${Math.random() * 100}% ${Math.random() * 100}%`);
            }
            return points.join(', ');
          };

          return {
            color: clashingColors[i % clashingColors.length],
            x: (Math.random() - 0.5) * 15,
            y: (Math.random() - 0.5) * 10,
            clipPath: `polygon(${randomPoints()})`,
            opacity: 0.4 + Math.random() * 0.5,
            scale: 0.95 + Math.random() * 0.1,
            rotate: (Math.random() - 0.5) * 5,
            delay: i * 0.015
          };
        });
        setGlitchLayers(layers);
      };

      generateLayers();

      // Rapid regeneration for disorienting flashing effect - MORE INTENSE
      const regenerateInterval = setInterval(generateLayers, 60);

      return () => clearInterval(regenerateInterval);
    }
  }, [isGlitching]);

  const intensityConfig = {
    low: { shake: 3, layers: 4, duration: 0.4 },
    medium: { shake: 5, layers: 6, duration: 0.5 },
    high: { shake: 8, layers: 8, duration: 0.6 }
  }[intensity];

  return (
    <span
      ref={textRef}
      className={`relative inline-block ${className}`}
      onMouseEnter={() => setIsGlitching(true)}
      onMouseLeave={() => setIsGlitching(false)}
      style={{ display: 'inline-block' }}
    >
      {/* Base text with disorienting shake */}
      <motion.span
        className="relative z-10"
        animate={isGlitching ? {
          x: [0, -intensityConfig.shake, intensityConfig.shake, -intensityConfig.shake * 0.7, intensityConfig.shake * 0.5, 0],
          y: [0, intensityConfig.shake * 0.8, -intensityConfig.shake * 0.6, intensityConfig.shake * 0.4, 0],
          rotate: [0, -1, 1.5, -0.8, 0],
          scaleX: [1, 1.02, 0.98, 1.01, 1],
          scaleY: [1, 0.98, 1.02, 0.99, 1]
        } : {}}
        transition={{
          duration: intensityConfig.duration,
          ease: [0.25, 0.1, 0.25, 1],
          times: [0, 0.2, 0.5, 0.8, 1]
        }}
      >
        {children}
      </motion.span>

      {/* Jagged fractured layers with CLASHING colors */}
      <AnimatePresence>
        {isGlitching && glitchLayers.slice(0, intensityConfig.layers).map((layer, i) => (
          <motion.span
            key={`glitch-${i}`}
            initial={{ opacity: 0 }}
            animate={{
              opacity: [0, layer.opacity, layer.opacity * 0.9, layer.opacity * 1.1, 0],
              x: [0, layer.x * 1.8, -layer.x * 0.8, layer.x, 0],
              y: [0, layer.y * 1.2, -layer.y * 0.6, layer.y * 0.8, 0],
              scaleX: [layer.scale, 1.03, 0.97, 1.02, layer.scale],
              scaleY: [layer.scale, 0.97, 1.03, 0.98, layer.scale],
              skewX: [0, layer.rotate * 1.5, -layer.rotate, layer.rotate * 0.5, 0],
              skewY: [0, layer.rotate * 0.5, -layer.rotate * 0.8, 0],
            }}
            exit={{ opacity: 0 }}
            transition={{
              duration: intensityConfig.duration * 1.2,
              delay: layer.delay,
              ease: [0.25, 0.1, 0.25, 1],
              times: [0, 0.25, 0.5, 0.75, 1]
            }}
            className="absolute inset-0 pointer-events-none"
            style={{
              color: layer.color,
              clipPath: layer.clipPath,
              mixBlendMode: 'screen',
              filter: 'contrast(150%) brightness(130%) saturate(200%)',
              textShadow: `0 0 15px ${layer.color}, 0 0 25px ${layer.color}80, 0 0 35px ${layer.color}40`
            }}
            aria-hidden="true"
          >
            {children}
          </motion.span>
        ))}
      </AnimatePresence>

      {/* Intense chromatic aberration with clashing RGB */}
      {isGlitching && (
        <>
          {/* Red channel */}
          <motion.span
            className="absolute inset-0 pointer-events-none"
            animate={{
              x: [0, 4, -2, 3, 0],
              y: [0, -2, 3, -1, 0],
              opacity: [0, 0.5, 0.4, 0.6, 0],
            }}
            transition={{
              duration: intensityConfig.duration,
              ease: [0.25, 0.1, 0.25, 1]
            }}
            style={{
              color: '#FF0000',
              mixBlendMode: 'screen',
              filter: 'blur(0.8px) contrast(150%)'
            }}
            aria-hidden="true"
          >
            {children}
          </motion.span>
          {/* Green channel - clashes with red */}
          <motion.span
            className="absolute inset-0 pointer-events-none"
            animate={{
              x: [0, -4, 2, -3, 0],
              y: [0, 2, -3, 1, 0],
              opacity: [0, 0.5, 0.4, 0.6, 0],
            }}
            transition={{
              duration: intensityConfig.duration,
              ease: [0.25, 0.1, 0.25, 1]
            }}
            style={{
              color: '#00FF00',
              mixBlendMode: 'screen',
              filter: 'blur(0.8px) contrast(150%)'
            }}
            aria-hidden="true"
          >
            {children}
          </motion.span>
          {/* Blue channel */}
          <motion.span
            className="absolute inset-0 pointer-events-none"
            animate={{
              x: [0, 2, -3, 1, 0],
              y: [0, 3, -2, 2, 0],
              opacity: [0, 0.4, 0.5, 0.4, 0],
            }}
            transition={{
              duration: intensityConfig.duration,
              ease: [0.25, 0.1, 0.25, 1]
            }}
            style={{
              color: '#0000FF',
              mixBlendMode: 'screen',
              filter: 'blur(0.8px) contrast(150%)'
            }}
            aria-hidden="true"
          >
            {children}
          </motion.span>
        </>
      )}
    </span>
  );
}
