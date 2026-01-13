import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Download, Mail, MapPin, Calendar } from 'lucide-react';
import GlitchText from '@/components/effects/GlitchText';
import MovingSquares from '@/components/effects/MovingSquares';
import HoverGlitch from '@/components/effects/HoverGlitch';
import ScrollGlitchTrigger from '@/components/effects/ScrollGlitchTrigger';
import EmotionalColorZone from '@/components/effects/EmotionalColorZone';
import GeometricGlitch from '@/components/effects/GeometricGlitch';
import ScreenTear from '@/components/effects/ScreenTear';
import NeonButton from '@/components/common/NeonButton';
import SkillTag from '@/components/about/SkillTag';

const SKILLS = {
  frontend: ['React', 'Vue.js', 'TypeScript', 'Next.js', 'Tailwind CSS', 'Three.js', 'GSAP'],
  backend: ['Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'GraphQL', 'REST APIs'],
  tools: ['Figma', 'Git', 'Docker', 'AWS', 'Vercel', 'VS Code']
};

const TIMELINE = [
  {
    year: '2024',
    title: 'Senior Creative Developer',
    company: 'Dimension Labs',
    description: 'Leading creative tech initiatives and building immersive web experiences.'
  },
  {
    year: '2022',
    title: 'Frontend Developer',
    company: 'Pixel Forge',
    description: 'Built high-performance React applications for enterprise clients.'
  },
  {
    year: '2020',
    title: 'Junior Developer',
    company: 'StartupXYZ',
    description: 'Started the journey building full-stack applications from scratch.'
  }
];

export default function About() {
  const [scrollY, setScrollY] = useState(0);
  const [triggerGlitch, setTriggerGlitch] = useState(false);
  const [triggerTear, setTriggerTear] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setTriggerGlitch(true);
      setTimeout(() => setTriggerGlitch(false), 300);

      if (Math.random() > 0.5) {
        setTimeout(() => {
          setTriggerTear(true);
          setTimeout(() => setTriggerTear(false), 200);
        }, 350);
      }

      if (Math.random() > 0.6) {
        setTimeout(() => {
          setTriggerGlitch(true);
          setTimeout(() => setTriggerGlitch(false), 250);
        }, 800);
      }
    }, 6000 + Math.random() * 4000);

    return () => clearInterval(glitchInterval);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white pt-24">
      {/* Glitching Background */}
      <MovingSquares scrollY={scrollY} />
      <GeometricGlitch trigger={triggerGlitch} intensity="high" position="center" />
      <ScreenTear trigger={triggerTear} />

      {/* Hero Section */}
      <EmotionalColorZone emotion="mysterious" intensity="low">
        <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[3/4] overflow-hidden">
              {/* Main Image */}
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
                alt="Miles Morales"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
              
              {/* Halftone Overlay */}
              <div 
                className="absolute inset-0 mix-blend-multiply opacity-30"
                style={{
                  backgroundImage: 'radial-gradient(circle, #00F0FF 1px, transparent 1px)',
                  backgroundSize: '6px 6px'
                }}
              />

              {/* Border Offset */}
              <div className="absolute -bottom-4 -right-4 w-full h-full border-4 border-cyan-400 -z-10" />
              <div className="absolute -bottom-8 -right-8 w-full h-full border-2 border-fuchsia-500 -z-20" />
            </div>

            {/* Floating Tags */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute -top-4 -right-4 bg-yellow-400 text-black px-4 py-2 font-black text-sm transform rotate-3"
            >
              CREATIVE CODER
            </motion.div>
          </motion.div>

          {/* Content */}
          <ScrollGlitchTrigger threshold={0.2}>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-cyan-400 font-mono text-sm tracking-widest mb-4">ABOUT ME</p>
              <HoverGlitch intensity="high">
                <h1 className="text-4xl md:text-6xl font-black mb-6 cursor-pointer">
                  <GlitchText>THE ORIGIN</GlitchText>
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500">
                    STORY
                  </span>
                </h1>
              </HoverGlitch>

            <div className="space-y-4 text-gray-400 text-lg leading-relaxed mb-8">
              <p>
                I'm a <span className="text-white font-semibold">creative developer</span> who believes 
                the web should be more than just functional—it should be an <span className="text-cyan-400">experience</span>.
              </p>
              <p>
                With a background in both design and engineering, I bridge the gap between 
                <span className="text-fuchsia-400"> stunning visuals</span> and 
                <span className="text-yellow-400"> rock-solid code</span>.
              </p>
              <p>
                When I'm not pushing pixels, you'll find me exploring manga, watching wrestling, 
                or diving into the latest hip-hop drops.
              </p>
            </div>

            {/* Quick Info */}
            <div className="flex flex-wrap gap-6 mb-8">
              <div className="flex items-center gap-2 text-gray-400">
                <MapPin className="w-4 h-4 text-cyan-400" />
                <span>Brooklyn, NY</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Calendar className="w-4 h-4 text-fuchsia-400" />
                <span>5+ Years Experience</span>
              </div>
              <div className="flex items-center gap-2 text-gray-400">
                <Mail className="w-4 h-4 text-yellow-400" />
                <span>Available for work</span>
              </div>
            </div>

              <NeonButton color="cyan">
                <Download className="w-4 h-4" />
                DOWNLOAD RESUME
              </NeonButton>
            </motion.div>
          </ScrollGlitchTrigger>
        </div>
      </section>
      </EmotionalColorZone>

      {/* Skills Section */}
      <EmotionalColorZone emotion="energetic" intensity="low">
        <section className="px-6 py-20 bg-[#0A0A0A]">
        <div className="max-w-7xl mx-auto">
          <ScrollGlitchTrigger threshold={0.3}>
            <HoverGlitch intensity="medium">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16 cursor-pointer"
              >
                <p className="text-fuchsia-400 font-mono text-sm tracking-widest mb-4">ARSENAL</p>
                <h2 className="text-4xl md:text-5xl font-black">
                  <GlitchText>SKILLS & TOOLS</GlitchText>
                </h2>
              </motion.div>
            </HoverGlitch>
          </ScrollGlitchTrigger>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Frontend */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-cyan-400 font-mono text-sm tracking-widest mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-cyan-400" />
                FRONTEND
              </h3>
              <div className="flex flex-wrap gap-3">
                {SKILLS.frontend.map((skill, index) => (
                  <SkillTag key={skill} skill={skill} index={index} color="cyan" />
                ))}
              </div>
            </motion.div>

            {/* Backend */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <h3 className="text-fuchsia-400 font-mono text-sm tracking-widest mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-fuchsia-400" />
                BACKEND
              </h3>
              <div className="flex flex-wrap gap-3">
                {SKILLS.backend.map((skill, index) => (
                  <SkillTag key={skill} skill={skill} index={index} color="magenta" />
                ))}
              </div>
            </motion.div>

            {/* Tools */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <h3 className="text-yellow-400 font-mono text-sm tracking-widest mb-6 flex items-center gap-2">
                <span className="w-8 h-px bg-yellow-400" />
                TOOLS
              </h3>
              <div className="flex flex-wrap gap-3">
                {SKILLS.tools.map((skill, index) => (
                  <SkillTag key={skill} skill={skill} index={index} color="yellow" />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      </EmotionalColorZone>

      {/* Timeline Section */}
      <EmotionalColorZone emotion="lonely" intensity="low">
        <section className="px-6 py-20">
        <div className="max-w-4xl mx-auto">
          <ScrollGlitchTrigger threshold={0.4}>
            <HoverGlitch intensity="medium">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-center mb-16 cursor-pointer"
              >
                <p className="text-yellow-400 font-mono text-sm tracking-widest mb-4">JOURNEY</p>
                <h2 className="text-4xl md:text-5xl font-black">
                  <GlitchText>EXPERIENCE</GlitchText>
                </h2>
              </motion.div>
            </HoverGlitch>
          </ScrollGlitchTrigger>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-400 via-fuchsia-500 to-yellow-400" />

            {/* Timeline Items */}
            {TIMELINE.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative mb-12 md:w-1/2 ${
                  index % 2 === 0 ? 'md:pr-12' : 'md:ml-auto md:pl-12'
                } pl-8 md:pl-0`}
              >
                {/* Dot */}
                <div 
                  className={`absolute left-0 md:left-auto ${
                    index % 2 === 0 ? 'md:right-0 md:translate-x-1/2' : 'md:left-0 md:-translate-x-1/2'
                  } top-0 w-4 h-4 rounded-full bg-black border-2 border-cyan-400`}
                  style={{ boxShadow: '0 0 10px #00F0FF' }}
                />

                {/* Content */}
                <div className="bg-[#0A0A0A] border border-gray-800 p-6 hover:border-cyan-400/50 transition-colors">
                  <span className="text-cyan-400 font-mono text-sm">{item.year}</span>
                  <h3 className="text-xl font-bold mt-2">{item.title}</h3>
                  <p className="text-fuchsia-400 text-sm mb-3">{item.company}</p>
                  <p className="text-gray-400">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      </EmotionalColorZone>

      {/* Fun Facts / Easter Eggs */}
      <EmotionalColorZone emotion="chaotic" intensity="low">
        <section className="px-6 py-20 bg-[#0A0A0A]">
        <div className="max-w-5xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p className="text-gray-500 font-mono text-sm tracking-widest mb-8">
              // WHEN I'M NOT CODING...
            </p>
            
            <div className="flex flex-wrap justify-center gap-4">
              {['🎮 Gaming', '📚 Manga', '🎤 Hip-Hop', '🎬 Anime', '💪 Wrestling'].map((interest, index) => (
                <motion.span
                  key={interest}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.1, rotate: [-1, 1, -1, 0] }}
                  className="px-6 py-3 bg-black border border-gray-800 text-gray-400 hover:text-white hover:border-cyan-400/50 transition-all cursor-default"
                >
                  {interest}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </div>
      </section>
      </EmotionalColorZone>
    </div>
  );
}