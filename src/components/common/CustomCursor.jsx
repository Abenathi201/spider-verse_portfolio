import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isClicking, setIsClicking] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if device has mouse
    const hasMouseCheck = window.matchMedia('(hover: hover)').matches;
    if (!hasMouseCheck) return;

    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
      setIsVisible(true);
    };

    const handleMouseDown = () => setIsClicking(true);
    const handleMouseUp = () => setIsClicking(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    // Add hover detection for interactive elements
    const handleElementHover = () => {
      const interactiveElements = document.querySelectorAll('a, button, [role="button"], input, textarea, select');
      
      interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => setIsHovering(true));
        el.addEventListener('mouseleave', () => setIsHovering(false));
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    // Use MutationObserver to handle dynamically added elements
    const observer = new MutationObserver(handleElementHover);
    observer.observe(document.body, { childList: true, subtree: true });
    handleElementHover();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
      observer.disconnect();
    };
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Main cursor ring */}
      <motion.div
        className="fixed pointer-events-none z-[100] mix-blend-difference hidden md:block"
        animate={{
          x: mousePos.x - 16,
          y: mousePos.y - 16,
          scale: isHovering ? 1.5 : isClicking ? 0.8 : 1
        }}
        transition={{
          type: "spring",
          stiffness: 500,
          damping: 28
        }}
      >
        <div 
          className={`
            w-8 h-8 rounded-full border-2 
            ${isHovering ? 'border-fuchsia-400' : 'border-cyan-400'}
            transition-colors duration-200
          `}
        />
      </motion.div>

      {/* Cursor dot */}
      <motion.div
        className="fixed pointer-events-none z-[100] hidden md:block"
        animate={{
          x: mousePos.x - 3,
          y: mousePos.y - 3,
          scale: isClicking ? 2 : 1
        }}
        transition={{
          type: "spring",
          stiffness: 1000,
          damping: 28
        }}
      >
        <div 
          className={`
            w-1.5 h-1.5 rounded-full 
            ${isHovering ? 'bg-fuchsia-400' : 'bg-cyan-400'}
            transition-colors duration-200
          `}
        />
      </motion.div>

      {/* Trail effect */}
      {[...Array(3)].map((_, i) => (
        <motion.div
          key={i}
          className="fixed pointer-events-none z-[99] hidden md:block"
          animate={{
            x: mousePos.x - 2,
            y: mousePos.y - 2,
            opacity: 0.3 - i * 0.1
          }}
          transition={{
            type: "spring",
            stiffness: 300 - i * 50,
            damping: 20 + i * 5
          }}
        >
          <div 
            className={`w-1 h-1 rounded-full ${isHovering ? 'bg-fuchsia-400' : 'bg-cyan-400'}`}
          />
        </motion.div>
      ))}
    </>
  );
}