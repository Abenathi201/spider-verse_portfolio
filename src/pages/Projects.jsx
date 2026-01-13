import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter } from 'lucide-react';
import GlitchText from '@/components/effects/GlitchText';
import MovingSquares from '@/components/effects/MovingSquares';
import HoverGlitch from '@/components/effects/HoverGlitch';
import ScrollGlitchTrigger from '@/components/effects/ScrollGlitchTrigger';
import EmotionalColorZone from '@/components/effects/EmotionalColorZone';
import GeometricGlitch from '@/components/effects/GeometricGlitch';
import ScreenTear from '@/components/effects/ScreenTear';
import ProjectCard from '@/components/common/ProjectCard';

const CATEGORIES = ['All', 'Web App', 'E-Commerce', 'Dashboard', 'Creative'];

const ALL_PROJECTS = [
  {
    id: 1,
    title: "NEURAL BEATS",
    category: "Web App",
    tags: ["React", "Three.js", "WebAudio"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    color: "#00F0FF",
    description: "An immersive audio visualization experience powered by WebGL and real-time audio analysis."
  },
  {
    id: 2,
    title: "VOID COMMERCE",
    category: "E-Commerce",
    tags: ["Next.js", "Stripe", "Prisma"],
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80",
    color: "#FF006E",
    description: "A next-gen e-commerce platform with seamless checkout and real-time inventory."
  },
  {
    id: 3,
    title: "CYBER DASH",
    category: "Dashboard",
    tags: ["Vue", "D3.js", "Node"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    color: "#7209B7",
    description: "Enterprise analytics dashboard with real-time data visualization."
  },
  {
    id: 4,
    title: "NEON GALLERY",
    category: "Creative",
    tags: ["React", "GSAP", "Framer"],
    image: "https://images.unsplash.com/photo-1534972195531-d756b9bfa9f2?w=800&q=80",
    color: "#FFEA00",
    description: "An experimental digital art gallery with immersive navigation."
  },
  {
    id: 5,
    title: "PULSE SOCIAL",
    category: "Web App",
    tags: ["React Native", "Firebase", "Redux"],
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&q=80",
    color: "#3DD100",
    description: "A social platform designed for creators and artists to connect."
  },
  {
    id: 6,
    title: "QUANTUM SHOP",
    category: "E-Commerce",
    tags: ["Shopify", "React", "GraphQL"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
    color: "#00F0FF",
    description: "Headless commerce solution with blazing-fast performance."
  },
  {
    id: 7,
    title: "DATA FORGE",
    category: "Dashboard",
    tags: ["Angular", "Chart.js", "Python"],
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80",
    color: "#FF006E",
    description: "Business intelligence platform with AI-powered insights."
  },
  {
    id: 8,
    title: "WAVE FORM",
    category: "Creative",
    tags: ["p5.js", "Tone.js", "WebGL"],
    image: "https://images.unsplash.com/photo-1614850523296-d8c1af93d400?w=800&q=80",
    color: "#7209B7",
    description: "Generative art project exploring sound and visual harmony."
  }
];

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredFilter, setHoveredFilter] = useState(null);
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
    }, 5000 + Math.random() * 4000);

    return () => clearInterval(glitchInterval);
  }, []);

  const filteredProjects = activeCategory === 'All' 
    ? ALL_PROJECTS 
    : ALL_PROJECTS.filter(p => p.category === activeCategory);

  return (
    <div className="min-h-screen bg-black text-white pt-24">
      {/* Glitching Background */}
      <MovingSquares scrollY={scrollY} />
      <GeometricGlitch trigger={triggerGlitch} intensity="high" position="center" />
      <ScreenTear trigger={triggerTear} />

      {/* Header */}
      <EmotionalColorZone emotion="bold" intensity="low">
        <section className="px-6 py-16">
        <div className="max-w-7xl mx-auto">
          <ScrollGlitchTrigger threshold={0.2}>
            <HoverGlitch intensity="high">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="cursor-pointer"
              >
                <p className="text-cyan-400 font-mono text-sm tracking-widest mb-4">PORTFOLIO</p>
                <h1 className="text-5xl md:text-7xl font-black mb-6">
                  <GlitchText>SELECTED</GlitchText>
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-yellow-400">
                    WORKS
                  </span>
                </h1>
                <p className="text-gray-400 text-lg max-w-xl">
                  A curated collection of projects that push boundaries and break conventions.
                </p>
              </motion.div>
            </HoverGlitch>
          </ScrollGlitchTrigger>
        </div>
      </section>
      </EmotionalColorZone>

      {/* Filter */}
      <section className="px-6 pb-12 sticky top-20 z-30 bg-black/80 backdrop-blur-lg">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide"
          >
            <Filter className="w-4 h-4 text-gray-500 flex-shrink-0" />
            
            {CATEGORIES.map((category) => (
              <motion.button
                key={category}
                onClick={() => setActiveCategory(category)}
                onMouseEnter={() => setHoveredFilter(category)}
                onMouseLeave={() => setHoveredFilter(null)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`
                  relative px-4 py-2 font-mono text-sm tracking-wider uppercase whitespace-nowrap
                  transition-colors duration-300
                  ${activeCategory === category 
                    ? 'text-black' 
                    : 'text-gray-400 hover:text-white'}
                `}
              >
                {/* Active Background */}
                {activeCategory === category && (
                  <motion.div
                    layoutId="activeFilter"
                    className="absolute inset-0 bg-cyan-400"
                    style={{ zIndex: -1 }}
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                
                {/* Hover Border */}
                {hoveredFilter === category && activeCategory !== category && (
                  <motion.div
                    layoutId="hoverFilter"
                    className="absolute inset-0 border border-cyan-400/50"
                    style={{ zIndex: -1 }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  />
                )}
                
                {category}
              </motion.button>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Projects Grid */}
      <EmotionalColorZone emotion="energetic" intensity="low">
        <section className="px-6 pb-20">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ 
                    duration: 0.4, 
                    delay: index * 0.05,
                    layout: { type: "spring", bounce: 0.2 }
                  }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Empty State */}
          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-gray-500 font-mono">
                // NO PROJECTS FOUND IN THIS DIMENSION
              </p>
            </motion.div>
          )}
        </div>
      </section>
      </EmotionalColorZone>

      {/* Stats Section */}
      <EmotionalColorZone emotion="intense" intensity="low">
        <section className="px-6 py-20 bg-[#0A0A0A] border-t border-gray-800">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { number: '50+', label: 'Projects Completed' },
              { number: '30+', label: 'Happy Clients' },
              { number: '5+', label: 'Years Experience' },
              { number: '∞', label: 'Cups of Coffee' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-fuchsia-500 mb-2">
                  {stat.number}
                </div>
                <p className="text-gray-500 text-sm font-mono uppercase tracking-wider">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      </EmotionalColorZone>
    </div>
  );
}