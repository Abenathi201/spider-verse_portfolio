import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';
import FilmGrain from '@/components/effects/FilmGrain';
import ScanLines from '@/components/effects/ScanLines';
import GlitchText from '@/components/effects/GlitchText';

const NAV_ITEMS = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Projects', path: '/projects' },
  { name: 'Contact', path: '/contact' }
];

export default function Layout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const currentPageName = NAV_ITEMS.find(item => item.path === location.pathname)?.name || 'Home';

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <style>{`
        @keyframes grain {
          0%, 100% { transform: translate(0, 0); }
          10% { transform: translate(-5%, -10%); }
          20% { transform: translate(-15%, 5%); }
          30% { transform: translate(7%, -25%); }
          40% { transform: translate(-5%, 25%); }
          50% { transform: translate(-15%, 10%); }
          60% { transform: translate(15%, 0%); }
          70% { transform: translate(0%, 15%); }
          80% { transform: translate(3%, 35%); }
          90% { transform: translate(-10%, 10%); }
        }

        @keyframes borderFlow {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }


        ::selection {
          background: #FF006E;
          color: white;
        }

        html {
          scroll-behavior: smooth;
        }
      `}</style>

      {/* Film Grain Overlay */}
      <FilmGrain opacity={0.03} />

      {/* Scan Lines */}
      <ScanLines opacity={0.015} />

      {/* Navigation */}
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.87, 0, 0.13, 1] }}
        className={`
          fixed top-0 left-0 right-0 z-50
          transition-all duration-300
          ${scrolled ? 'bg-black/80 backdrop-blur-lg border-b border-gray-800/50' : 'bg-transparent'}
        `}
      >
        <nav className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="relative group"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2"
            >
              <div className="relative">
                <Zap className="w-8 h-8 text-cyan-400" />
                <motion.div
                  className="absolute inset-0 text-fuchsia-500"
                  animate={{ x: [0, 2, 0], opacity: [0, 0.5, 0] }}
                  transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
                >
                  <Zap className="w-8 h-8" />
                </motion.div>
              </div>
              <span className="font-black text-xl tracking-tighter hidden sm:inline">
                MILES<span className="text-cyan-400">.</span>
              </span>
            </motion.div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_ITEMS.map((item) => {
              const [isHovered, setIsHovered] = React.useState(false);
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className="relative group"
                  onMouseEnter={() => setIsHovered(true)}
                  onMouseLeave={() => setIsHovered(false)}
                >
                  <motion.span
                    className={`
                      text-sm font-bold uppercase tracking-widest
                      transition-colors duration-300
                      ${location.pathname === item.path ? 'text-[#00D9FF]' : 'text-gray-400 hover:text-white'}
                    `}
                    animate={isHovered ? {
                      x: [0, -2, 1, -1, 2, 0],
                      y: [0, 1, -1, 1, 0]
                    } : {}}
                    transition={{ duration: 0.15 }}
                  >
                    {isHovered && location.pathname !== item.path ? (
                      <GlitchText intensity="low">{item.name}</GlitchText>
                    ) : (
                      item.name
                    )}
                  </motion.span>

                  {/* Active indicator */}
                  {location.pathname === item.path && (
                    <motion.div
                      layoutId="activeNav"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-[#00D9FF]"
                      style={{ boxShadow: '0 0 10px #00D9FF' }}
                    />
                  )}

                  {/* Hover effect */}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-[#FF1493] transition-all duration-300 group-hover:w-full" />
                </Link>
              );
            })}
          </div>

          {/* Mobile Menu Toggle */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative z-50 p-2"
          >
            <AnimatePresence mode="wait">
              {isMenuOpen ? (
                <motion.div
                  key="close"
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                >
                  <X className="w-6 h-6 text-cyan-400" />
                </motion.div>
              ) : (
                <motion.div
                  key="menu"
                  initial={{ rotate: 90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: -90, opacity: 0 }}
                >
                  <Menu className="w-6 h-6" />
                </motion.div>
              )}
            </AnimatePresence>
          </motion.button>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/95 backdrop-blur-lg"
              onClick={() => setIsMenuOpen(false)}
            />

            {/* Menu Content */}
            <motion.nav
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25 }}
              className="absolute right-0 top-0 bottom-0 w-3/4 max-w-sm bg-[#0A0A0A] border-l border-gray-800 p-8 pt-24"
            >
              <div className="space-y-6">
                {NAV_ITEMS.map((item, index) => (
                  <motion.div
                    key={item.path}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Link
                      to={item.path}
                      className={`
                        block text-3xl font-black uppercase tracking-tight
                        ${location.pathname === item.path ? 'text-cyan-400' : 'text-white'}
                      `}
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
              </div>

              {/* Decorative element */}
              <div className="absolute bottom-8 left-8 right-8">
                <div className="h-px bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-yellow-400" />
                <p className="text-gray-500 text-xs mt-4 font-mono">
                  © 2024 // MILES MORALES
                </p>
              </div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Page Content */}
      <AnimatePresence mode="wait">
        <motion.main
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.87, 0, 0.13, 1] }}
        >
          {children}
        </motion.main>
      </AnimatePresence>

      {/* Footer */}
      <footer className="bg-[#0A0A0A] border-t border-gray-800 py-12 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <Zap className="w-6 h-6 text-cyan-400" />
              <span className="font-black text-lg tracking-tighter">
                MILES<span className="text-cyan-400">.</span>
              </span>
            </div>

            <div className="flex gap-8">
              {['GitHub', 'LinkedIn', 'Twitter'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-gray-500 hover:text-cyan-400 transition-colors text-sm font-mono"
                >
                  {social}
                </a>
              ))}
            </div>

            <p className="text-gray-600 text-sm font-mono">
              © 2024 // Built with 🕷️ in the multiverse
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
