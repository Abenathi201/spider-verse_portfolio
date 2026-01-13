import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import GlitchText from '@/components/effects/GlitchText';

export default function ProjectCard({ project }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isGlitching, setIsGlitching] = useState(false);

  return (
    <motion.div
      onMouseEnter={() => {
        setIsHovered(true);
        setIsGlitching(true);
        setTimeout(() => setIsGlitching(false), 200);
      }}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative bg-[#0A0A0A] border-2 border-gray-800 overflow-hidden cursor-pointer"
      animate={isGlitching ? {
        x: [0, -4, 3, -2, 4, 0],
        y: [0, 3, -4, 2, -3, 0],
        rotate: [0, -1, 1, -0.5, 0.5, 0],
        scale: [1, 1.02, 0.98, 1.01, 1]
      } : {}}
      whileHover={{ 
        y: -8,
        rotate: isHovered ? (Math.random() > 0.5 ? 1 : -1) : 0,
        scale: 1.02
      }}
      transition={{ duration: 0.2 }}
    >
      {/* Neon border on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-20"
        initial={{ opacity: 0 }}
        animate={{ opacity: isHovered ? 1 : 0 }}
        style={{
          boxShadow: `inset 0 0 0 2px ${project.color}, 0 0 20px ${project.color}40`
        }}
      />

      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <motion.img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover"
          animate={{ scale: isHovered ? 1.1 : 1 }}
          transition={{ duration: 0.6 }}
        />
        
        {/* Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"
          animate={{ opacity: isHovered ? 0.9 : 0.7 }}
        />

        {/* Halftone Pattern - More pronounced */}
        <motion.div 
          className="absolute inset-0 opacity-40 mix-blend-overlay pointer-events-none"
          animate={isHovered ? {
            backgroundPosition: ['0% 0%', '50% 50%', '100% 100%'],
          } : {}}
          transition={{ duration: 2, repeat: Infinity, repeatType: 'reverse' }}
          style={{
            backgroundImage: `radial-gradient(circle, ${project.color} 1.5px, transparent 1.5px)`,
            backgroundSize: '6px 6px'
          }}
        />

        {/* Scan lines */}
        <div 
          className="absolute inset-0 pointer-events-none opacity-10"
          style={{
            background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.3) 2px, rgba(0,0,0,0.3) 4px)'
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 p-6">
        <p 
          className="text-xs font-mono tracking-widest mb-2"
          style={{ color: project.color }}
        >
          {project.category}
        </p>
        
        <h3 className="text-xl md:text-2xl font-black text-white mb-4 tracking-tight">
          {isHovered ? (
            <GlitchText intensity="medium">{project.title}</GlitchText>
          ) : (
            project.title
          )}
        </h3>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, index) => (
            <span
              key={index}
              className="px-2 py-1 text-xs font-mono bg-white/5 border border-white/10 text-gray-400"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Actions */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
          className="flex gap-4"
        >
          <Link
            to={`/projects?id=${project.id}`}
            className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider hover:text-cyan-400 transition-colors"
          >
            View Project <ExternalLink className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>

      {/* Corner accent */}
      <div 
        className="absolute top-0 right-0 w-16 h-16 opacity-50"
        style={{
          background: `linear-gradient(135deg, ${project.color} 0%, transparent 50%)`
        }}
      />
    </motion.div>
  );
}