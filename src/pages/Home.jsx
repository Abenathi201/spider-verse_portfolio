import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ExternalLink, Code, Palette, Zap } from 'lucide-react';
import GlitchText from '@/components/effects/GlitchText';
import GeometricGlitch from '@/components/effects/GeometricGlitch';
import ScreenTear from '@/components/effects/ScreenTear';
import MovingSquares from '@/components/effects/MovingSquares';
import HoverGlitch from '@/components/effects/HoverGlitch';
import ScrollGlitchTrigger from '@/components/effects/ScrollGlitchTrigger';
import EmotionalColorZone from '@/components/effects/EmotionalColorZone';
import NeonButton from '@/components/common/NeonButton';
import ProjectCard from '@/components/common/ProjectCard';

const FEATURED_PROJECTS = [
  {
    id: 1,
    title: "NEURAL BEATS",
    category: "Web App",
    tags: ["React", "Three.js", "WebAudio"],
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
    color: "#8B5CF6"
  },
  {
    id: 2,
    title: "VOID COMMERCE",
    category: "E-Commerce",
    tags: ["Next.js", "Stripe", "Prisma"],
    image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80",
    color: "#3B82F6"
  },
  {
    id: 3,
    title: "CYBER DASH",
    category: "Dashboard",
    tags: ["Vue", "D3.js", "Node"],
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&q=80",
    color: "#6366F1"
  }
];

export default function Home() {
  const containerRef = useRef(null);
  const [triggerGlitch, setTriggerGlitch] = useState(false);
  const [triggerTear, setTriggerTear] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Scroll transforms for parallax
  const heroOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.3], [1, 1.1]);

  const aboutY = useTransform(scrollYProgress, [0.2, 0.4], [100, 0]);
  const aboutOpacity = useTransform(scrollYProgress, [0.2, 0.4], [0, 1]);

  const projectsY = useTransform(scrollYProgress, [0.5, 0.7], [100, 0]);
  const projectsOpacity = useTransform(scrollYProgress, [0.5, 0.7], [0, 1]);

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

      // More frequent screen tears
      if (Math.random() > 0.5) {
        setTimeout(() => {
          setTriggerTear(true);
          setTimeout(() => setTriggerTear(false), 200);
        }, 350);
      }

      // Random second glitch for intensity
      if (Math.random() > 0.6) {
        setTimeout(() => {
          setTriggerGlitch(true);
          setTimeout(() => setTriggerGlitch(false), 250);
        }, 800);
      }
    }, 5000 + Math.random() * 4000); // More frequent glitches

    return () => clearInterval(glitchInterval);
  }, []);

  return (
    <div ref={containerRef} className="bg-black text-white">
      {/* Glitching Background */}
      <MovingSquares scrollY={scrollY} />
      <GeometricGlitch trigger={triggerGlitch} intensity="high" position="center" />
      <ScreenTear trigger={triggerTear} />

      {/* HERO SECTION - Full Screen, Massive 3D Text */}
      <EmotionalColorZone emotion="bold" intensity="low">
        <motion.section
          style={{ opacity: heroOpacity, scale: heroScale }}
          className="relative h-screen flex items-center justify-center overflow-hidden"
        >

        {/* Massive 3D Hero Text */}
        <div className="relative z-20 text-center px-6">
          {/* Dark contrast overlay behind text */}
          <div className="absolute inset-0 -inset-x-20 -inset-y-32 bg-black/40 backdrop-blur-sm" style={{ zIndex: -1 }} />

          <HoverGlitch intensity="high">
            <motion.div
              initial={{ opacity: 0, y: 100 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: [0.87, 0, 0.13, 1] }}
            >
              <h1
                className="text-[20vw] md:text-[15vw] font-black leading-none mb-8 cursor-pointer select-none relative"
                style={{
                  textShadow: `
                    0 0 120px rgba(139, 92, 246, 1),
                    0 0 200px rgba(59, 130, 246, 0.8),
                    0 0 80px rgba(139, 92, 246, 0.9),
                    10px 10px 0 rgba(139, 92, 246, 0.5),
                    20px 20px 0 rgba(59, 130, 246, 0.4),
                    -2px -2px 0 #8B5CF6
                  `,
                  background: 'linear-gradient(180deg, #8B5CF6 0%, #3B82F6 50%, #6366F1 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  WebkitTextStroke: '2px rgba(139, 92, 246, 0.3)'
                }}
              >
                <GlitchText intensity="high" continuous>MILES</GlitchText>
              </h1>
              <h1
                className="text-[20vw] md:text-[15vw] font-black leading-none cursor-pointer select-none relative"
                style={{
                  textShadow: `
                    0 0 120px rgba(59, 130, 246, 1),
                    0 0 200px rgba(139, 92, 246, 0.8),
                    0 0 80px rgba(59, 130, 246, 0.9),
                    -10px -10px 0 rgba(59, 130, 246, 0.5),
                    -20px -20px 0 rgba(139, 92, 246, 0.4),
                    2px 2px 0 #3B82F6
                  `,
                  background: 'linear-gradient(180deg, #3B82F6 0%, #6366F1 50%, #8B5CF6 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  WebkitTextStroke: '2px rgba(59, 130, 246, 0.3)'
                }}
              >
                <GlitchText intensity="high" continuous>MORALES</GlitchText>
              </h1>
            </motion.div>
          </HoverGlitch>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="text-2xl md:text-3xl text-gray-400 font-light tracking-wider mt-12"
          >
            <GlitchText intensity="low">CREATIVE DEVELOPER • DIGITAL ARCHITECT</GlitchText>
          </motion.p>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          animate={{ y: [0, 20, 0], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-purple-400"
        >
          <span className="text-xs font-mono tracking-[0.3em] uppercase">Scroll to Explore</span>
          <ArrowDown className="w-6 h-6" />
        </motion.div>
      </motion.section>
      </EmotionalColorZone>

      {/* ABOUT SECTION - Full Screen Statement */}
      <EmotionalColorZone emotion="mysterious" intensity="low">
        <motion.section
          style={{ y: aboutY, opacity: aboutOpacity }}
          className="relative min-h-screen flex items-center justify-center px-6 py-32"
        >
        <div className="max-w-6xl mx-auto">
          <ScrollGlitchTrigger threshold={0.3}>
            <HoverGlitch intensity="medium">
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1 }}
                className="cursor-pointer"
              >
                <h2
                  className="text-6xl md:text-8xl lg:text-9xl font-black mb-16 leading-tight"
                  style={{
                    textShadow: '5px 5px 0 rgba(139, 92, 246, 0.3), 10px 10px 0 rgba(59, 130, 246, 0.2)'
                  }}
                >
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 via-blue-500 to-indigo-500">
                    <GlitchText intensity="high">I DON'T BUILD</GlitchText>
                  </span>
                  <br />
                  <span className="text-white">
                    <GlitchText intensity="high">WEBSITES.</GlitchText>
                  </span>
                  <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500">
                    <GlitchText intensity="high">I CRAFT</GlitchText>
                  </span>
                  <br />
                  <span className="text-white">
                    <GlitchText intensity="high">EXPERIENCES.</GlitchText>
                  </span>
                </h2>

                <p className="text-2xl md:text-3xl text-gray-400 font-light leading-relaxed max-w-4xl">
                  <GlitchText intensity="low">
                    Bridging design and code to create digital products that inspire, engage, and convert.
                    Every pixel has a purpose. Every interaction tells a story.
                  </GlitchText>
                </p>
              </motion.div>
            </HoverGlitch>
          </ScrollGlitchTrigger>

          {/* Skills Grid - Minimalist */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-32"
          >
            {[
              { icon: Code, title: 'DEVELOPMENT', desc: 'React • Next.js • TypeScript • Node.js' },
              { icon: Palette, title: 'DESIGN', desc: 'UI/UX • Motion • 3D • Branding' },
              { icon: Zap, title: 'INNOVATION', desc: 'Web3 • AI • WebGL • Performance' }
            ].map((skill, index) => (
              <HoverGlitch key={skill.title} intensity="low">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 + index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                  className="group cursor-pointer"
                >
                  <div className="border border-purple-500/20 p-8 hover:border-purple-500/50 transition-all duration-500 hover:bg-purple-500/5">
                    <skill.icon className="w-12 h-12 mb-6 text-purple-400 group-hover:text-blue-400 transition-colors" />
                    <h3 className="text-xl font-bold mb-4 tracking-wider">
                      <GlitchText>{skill.title}</GlitchText>
                    </h3>
                    <p className="text-gray-400 font-light">{skill.desc}</p>
                  </div>
                </motion.div>
              </HoverGlitch>
            ))}
          </motion.div>
        </div>
      </motion.section>
      </EmotionalColorZone>

      {/* PROJECTS SECTION - Full Screen Gallery */}
      <EmotionalColorZone emotion="energetic" intensity="low">
        <motion.section
          style={{ y: projectsY, opacity: projectsOpacity }}
          className="relative min-h-screen flex flex-col justify-center px-6 py-32"
        >
        <div className="max-w-7xl mx-auto w-full">
          <ScrollGlitchTrigger threshold={0.4}>
            {/* Massive Section Title */}
            <HoverGlitch intensity="medium">
              <motion.div
                initial={{ opacity: 0, x: -100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 1 }}
                className="mb-24 cursor-pointer"
              >
                <h2
                  className="text-7xl md:text-9xl font-black"
                  style={{
                    textShadow: '5px 5px 0 rgba(59, 130, 246, 0.3), 10px 10px 0 rgba(139, 92, 246, 0.2)',
                    background: 'linear-gradient(135deg, #8B5CF6 0%, #3B82F6 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  <GlitchText intensity="high">SELECTED</GlitchText>
                  <br />
                  <GlitchText intensity="high">WORK</GlitchText>
                </h2>
                <p className="text-xl text-gray-400 mt-6 font-light">
                  <GlitchText intensity="low">Projects that push boundaries</GlitchText>
                </p>
              </motion.div>
            </HoverGlitch>

            {/* Project Cards - Interactive */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {FEATURED_PROJECTS.map((project, index) => (
                <HoverGlitch key={project.id} intensity="low">
                  <motion.div
                    initial={{ opacity: 0, y: 80 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.8,
                      delay: index * 0.2,
                      ease: [0.87, 0, 0.13, 1]
                    }}
                    whileHover={{ y: -10 }}
                  >
                    <div className="relative group cursor-pointer">
                      {/* Image */}
                      <div className="aspect-[4/5] overflow-hidden bg-gray-900 border border-purple-500/20 group-hover:border-purple-500/50 transition-all duration-500">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-110"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                      </div>

                      {/* Info */}
                      <div className="mt-6">
                        <h3 className="text-2xl font-bold mb-2 tracking-wider">
                          <GlitchText>{project.title}</GlitchText>
                        </h3>
                        <p className="text-gray-400 mb-4">{project.category}</p>
                        <div className="flex flex-wrap gap-2">
                          {project.tags.map(tag => (
                            <span
                              key={tag}
                              className="text-xs px-3 py-1 border border-purple-500/30 text-purple-400 font-mono"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Hover Arrow */}
                      <motion.div
                        className="absolute top-6 right-6 w-12 h-12 bg-purple-500 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                        whileHover={{ scale: 1.1, rotate: 45 }}
                      >
                        <ExternalLink className="w-6 h-6 text-black" />
                      </motion.div>
                    </div>
                  </motion.div>
                </HoverGlitch>
              ))}
            </div>

            {/* View All Link */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center mt-20"
            >
              <Link to="/projects">
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="inline-flex items-center gap-4 text-2xl font-bold text-gray-400 hover:text-purple-400 transition-colors group"
                >
                  <GlitchText>VIEW ALL PROJECTS</GlitchText>
                  <motion.div
                    animate={{ x: [0, 10, 0] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <ExternalLink className="w-8 h-8" />
                  </motion.div>
                </motion.div>
              </Link>
            </motion.div>
          </ScrollGlitchTrigger>
        </div>
      </motion.section>
      </EmotionalColorZone>

      {/* CTA SECTION - Full Screen, Bold */}
      <EmotionalColorZone emotion="intense" intensity="low">
        <section className="relative h-screen flex items-center justify-center overflow-hidden">

        <div className="relative z-10 text-center px-6">
          <ScrollGlitchTrigger threshold={0.5}>
            <HoverGlitch intensity="high">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 1 }}
              >
                <h2
                  className="text-6xl md:text-8xl lg:text-9xl font-black mb-12 leading-tight cursor-pointer"
                  style={{
                    textShadow: `
                      0 0 80px rgba(139, 92, 246, 0.8),
                      0 0 160px rgba(59, 130, 246, 0.6),
                      8px 8px 0 rgba(139, 92, 246, 0.3)
                    `,
                    background: 'linear-gradient(135deg, #8B5CF6 0%, #3B82F6 50%, #6366F1 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text'
                  }}
                >
                  <GlitchText intensity="high">LET'S BUILD</GlitchText>
                  <br />
                  <GlitchText intensity="high">THE FUTURE</GlitchText>
                </h2>

                <p className="text-2xl md:text-3xl text-gray-400 font-light mb-16 max-w-3xl mx-auto">
                  <GlitchText intensity="low">
                    Ready to create something extraordinary? Let's turn your vision into reality.
                  </GlitchText>
                </p>

                <div className="flex flex-wrap justify-center gap-6">
                  <Link to="/contact">
                    <motion.div
                      whileHover={{ scale: 1.1, boxShadow: '0 0 50px rgba(139, 92, 246, 0.6)' }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="px-12 py-6 bg-gradient-to-r from-purple-600 to-blue-600 text-white text-xl font-bold tracking-wider cursor-pointer">
                        START A PROJECT
                      </div>
                    </motion.div>
                  </Link>

                  <Link to="/about">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="px-12 py-6 border-2 border-purple-500 text-purple-400 text-xl font-bold tracking-wider hover:bg-purple-500/10 transition-colors cursor-pointer">
                        LEARN MORE
                      </div>
                    </motion.div>
                  </Link>
                </div>
              </motion.div>
            </HoverGlitch>
          </ScrollGlitchTrigger>
        </div>
      </section>
      </EmotionalColorZone>
    </div>
  );
}
