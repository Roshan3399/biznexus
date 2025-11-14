import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  // FIX: Add onClick prop to allow click handlers.
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({ children, className = '', onClick }) => {
  return (
    <div
      // FIX: Apply the onClick handler to the div.
      onClick={onClick}
      className={`bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl shadow-lg transition-all duration-300 hover:border-white/20 hover:shadow-2xl hover:shadow-cyan-500/10 ${className}`}
    >
      {children}
    </div>
  );
};

export default GlassCard;