import React from 'react';

export default function ScanLines({ opacity = 0.02 }) {
  return (
    <div 
      className="fixed inset-0 pointer-events-none z-40"
      style={{
        opacity,
        background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0, 0, 0, 0.5) 2px, rgba(0, 0, 0, 0.5) 4px)'
      }}
    />
  );
}