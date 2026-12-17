import React from 'react';

export const AmbientGridBackground: React.FC = () => {
  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Subtle Perspective Grid */}
      <div
        className="absolute inset-0 opacity-[0.28]"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(245, 158, 11, 0.18) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(245, 158, 11, 0.18) 1px, transparent 1px)
          `,
          backgroundSize: '42px 42px',
          maskImage: 'radial-gradient(ellipse 80% 65% at 50% 25%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 65% at 50% 25%, #000 40%, transparent 100%)',
        }}
      />

      {/* Animated Aurora Orbs (Mobile-optimized GPU transforms) */}
      <div
        className="absolute -top-20 -left-20 w-80 h-80 md:w-[32rem] md:h-[32rem] rounded-full bg-amber-500/25 blur-[70px] animate-float-slow"
      />
      <div
        className="absolute top-1/3 -right-24 w-72 h-72 md:w-[28rem] md:h-[28rem] rounded-full bg-orange-600/20 blur-[80px] animate-float-slow"
        style={{ animationDelay: '-2.5s' }}
      />
      <div
        className="absolute bottom-10 left-1/4 w-64 h-64 rounded-full bg-yellow-500/18 blur-[75px] animate-float-slow"
        style={{ animationDelay: '-4s' }}
      />
    </div>
  );
};
