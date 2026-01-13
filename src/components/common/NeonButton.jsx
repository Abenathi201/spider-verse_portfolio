import React from 'react';
import { motion } from 'framer-motion';
import GlitchText from '@/components/effects/GlitchText';

const colorMap = {
  cyan: {
    bg: 'bg-[#00D9FF]',
    border: 'border-[#00D9FF]',
    text: 'text-[#00D9FF]',
    shadow: 'shadow-[#00D9FF]/50',
    glow: 'hover:shadow-[#00D9FF]/80',
    glowColor: '#00D9FF'
  },
  magenta: {
    bg: 'bg-[#FF1493]',
    border: 'border-[#FF1493]',
    text: 'text-[#FF1493]',
    shadow: 'shadow-[#FF1493]/50',
    glow: 'hover:shadow-[#FF1493]/80',
    glowColor: '#FF1493'
  },
  yellow: {
    bg: 'bg-[#FFE135]',
    border: 'border-[#FFE135]',
    text: 'text-[#FFE135]',
    shadow: 'shadow-[#FFE135]/50',
    glow: 'hover:shadow-[#FFE135]/80',
    glowColor: '#FFE135'
  },
  purple: {
    bg: 'bg-[#B8A8D8]',
    border: 'border-[#B8A8D8]',
    text: 'text-[#B8A8D8]',
    shadow: 'shadow-[#B8A8D8]/50',
    glow: 'hover:shadow-[#B8A8D8]/80',
    glowColor: '#B8A8D8'
  },
  dread: {
    bg: 'bg-[#B91F23]',
    border: 'border-[#B91F23]',
    text: 'text-[#B91F23]',
    shadow: 'shadow-[#B91F23]/50',
    glow: 'hover:shadow-[#B91F23]/80',
    glowColor: '#B91F23'
  }
};

const sizeMap = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg'
};

export default function NeonButton({ 
  children, 
  color = "cyan", 
  variant = "solid",
  size = "md",
  className = "",
  onClick,
  disabled = false,
  type = "button"
}) {
  const [isGlitching, setIsGlitching] = React.useState(false);
  const colors = colorMap[color] || colorMap.cyan;
  const sizeClass = sizeMap[size] || sizeMap.md;

  const baseClasses = `
    relative overflow-hidden
    font-bold uppercase tracking-wider
    transition-all duration-300 ease-out
    ${sizeClass}
    ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
  `;

  const solidClasses = `
    ${colors.bg} text-black
    border-2 ${colors.border}
    shadow-lg ${colors.shadow}
    hover:shadow-2xl ${colors.glow}
    hover:scale-105
    active:scale-95
  `;

  const outlineClasses = `
    bg-transparent ${colors.text}
    border-2 ${colors.border}
    hover:${colors.bg} hover:text-black
    shadow-lg ${colors.shadow}
    hover:shadow-2xl ${colors.glow}
    hover:scale-105
    active:scale-95
  `;

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      onMouseEnter={() => {
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 150);
      }}
      animate={isGlitching ? {
        x: [0, -3, 2, -1, 3, 0],
        y: [0, 2, -3, 1, -2, 0],
        rotate: [0, -1, 1, 0]
      } : {}}
      whileHover={{ scale: disabled ? 1 : 1.05, rotate: disabled ? 0 : 1 }}
      whileTap={{ scale: disabled ? 1 : 0.92, rotate: 0 }}
      transition={{ duration: 0.1 }}
      className={`
        ${baseClasses}
        ${variant === 'solid' ? solidClasses : outlineClasses}
        ${className}
      `}
    >
      {/* Animated border effect */}
      <span className="absolute inset-0 overflow-hidden">
        <span 
          className={`absolute top-0 left-0 w-full h-[2px] ${colors.bg} animate-pulse`}
          style={{ 
            background: `linear-gradient(90deg, transparent, ${color === 'cyan' ? '#00F0FF' : color === 'magenta' ? '#FF006E' : '#FFEA00'}, transparent)`,
            animation: 'borderFlow 2s linear infinite'
          }}
        />
      </span>
      
      {/* Button text with glitch */}
      <span className="relative z-10 flex items-center justify-center gap-2">
        {isGlitching ? <GlitchText intensity="low">{children}</GlitchText> : children}
      </span>

      {/* Hover glow effect */}
      <span 
        className={`
          absolute inset-0 opacity-0 hover:opacity-20 transition-opacity duration-300
          ${colors.bg} blur-xl
        `}
      />
    </motion.button>
  );
}