import React, { useState } from 'react';
import { Key, Zap } from 'lucide-react';
import { COMPANY_INFO } from '../data';

interface BrandLogoProps {
  variant?: 'navbar' | 'footer' | 'compact';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ variant = 'navbar', className = '' }) => {
  const [imgError, setImgError] = useState(false);

  // Fallback vector in case network image fails to load
  const fallbackVector = (
    <div className={`flex items-center gap-2.5 select-none ${className}`}>
      <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-red-600 via-amber-500 to-red-700 p-[1.5px] shadow-[0_0_20px_rgba(220,38,38,0.35)] flex-shrink-0">
        <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center relative overflow-hidden">
          <Key className="w-5 h-5 text-amber-400 transform -rotate-45" />
          <div className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-red-600 rounded-full flex items-center justify-center shadow-[0_0_8px_rgba(220,38,38,0.8)]">
            <Zap className="w-2 h-2 text-white fill-white" />
          </div>
        </div>
      </div>
      <div className="text-left leading-none flex flex-col justify-center">
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-black uppercase tracking-tight text-white font-sans">
            CHAVEIRO
          </span>
          <span className="text-lg font-black uppercase italic tracking-tight text-amber-400">
            PRIME
          </span>
        </div>
      </div>
    </div>
  );

  if (imgError) {
    return fallbackVector;
  }

  if (variant === 'footer') {
    return (
      <div className={`flex flex-col items-center select-none ${className}`}>
        <img 
          src={COMPANY_INFO.logo} 
          alt={COMPANY_INFO.name}
          width="160"
          height="120"
          onError={() => setImgError(true)}
          className="h-24 sm:h-28 w-auto object-contain filter drop-shadow-[0_4px_25px_rgba(0,0,0,0.6)] hover:scale-105 transition-transform duration-300"
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  // Default navbar variant
  return (
    <div className={`flex items-center select-none ${className}`}>
      <div className="relative flex-shrink-0 group">
        <img 
          src={COMPANY_INFO.logo} 
          alt={COMPANY_INFO.name}
          width="80"
          height="56"
          onError={() => setImgError(true)}
          className="relative h-12 sm:h-14 w-auto object-contain filter drop-shadow-[0_4px_16px_rgba(245,158,11,0.35)] group-hover:scale-105 transition-transform duration-200"
          decoding="async"
        />
      </div>
    </div>
  );
};

export default BrandLogo;
