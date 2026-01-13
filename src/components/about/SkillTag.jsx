import React from 'react';
import { motion } from 'framer-motion';

const colorMap = {
  cyan: {
    border: 'border-cyan-400/30',
    hoverBorder: 'hover:border-cyan-400',
    text: 'text-cyan-400',
    glow: 'hover:shadow-cyan-400/20'
  },
  magenta: {
    border: 'border-fuchsia-400/30',
    hoverBorder: 'hover:border-fuchsia-400',
    text: 'text-fuchsia-400',
    glow: 'hover:shadow-fuchsia-400/20'
  },
  yellow: {
    border: 'border-yellow-400/30',
    hoverBorder: 'hover:border-yellow-400',
    text: 'text-yellow-400',
    glow: 'hover:shadow-yellow-400/20'
  }
};

export default function SkillTag({ skill, index, color = 'cyan' }) {
  const colors = colorMap[color] || colorMap.cyan;

  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ scale: 1.05, y: -2 }}
      className={`
        px-4 py-2 
        bg-black/50 
        border ${colors.border} ${colors.hoverBorder}
        ${colors.text}
        font-mono text-sm
        cursor-default
        transition-all duration-300
        hover:shadow-lg ${colors.glow}
      `}
    >
      {skill}
    </motion.span>
  );
}