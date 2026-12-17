
import React, { useState, useEffect, useCallback } from 'react';
import { Clock } from 'lucide-react';
import { COMPANY_INFO } from '../data';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const ChaveiroAgoraBar: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [currentTime, setCurrentTime] = useState('');

  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(COMPANY_INFO.whatsappMessage)}`;

  const updateTime = useCallback(() => {
    const now = new Date();
    const formatted = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Sao_Paulo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now);
    setCurrentTime(formatted);
  }, []);

  useEffect(() => {
    updateTime();
    const interval = setInterval(updateTime, 1000);

    const handleVisibilityChange = () => updateTime();
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('focus', handleVisibilityChange);
    window.addEventListener('pageshow', handleVisibilityChange);

    return () => {
      clearInterval(interval);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('focus', handleVisibilityChange);
      window.removeEventListener('pageshow', handleVisibilityChange);
    };
  }, [updateTime]);

  useEffect(() => {
    const showBar = () => {
      setIsVisible(true);
      window.removeEventListener('scroll', showBar);
      window.removeEventListener('wheel', showBar);
    };

    window.addEventListener('scroll', showBar, { passive: true });
    window.addEventListener('wheel', showBar, { passive: true });

    return () => {
      window.removeEventListener('scroll', showBar);
      window.removeEventListener('wheel', showBar);
    };
  }, []);

  return (
    <a
      href={whatsappLink}
      data-whatsapp={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chaveiro agora pelo WhatsApp"
      className={`
        fixed z-[100] transition-all duration-700 ease-out cursor-pointer group
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange
        
        /* Layout & Position */
        bottom-4 left-4 right-4 sm:left-1/2 sm:-translate-x-1/2 sm:right-auto
        sm:w-[360px] p-3 sm:p-4
        rounded-[24px] 
        bg-[#0A192F]/95 backdrop-blur-xl 
        border border-blue-500/30
        shadow-[0_15px_40px_rgba(0,0,0,0.5)]
        
        /* Appearance when visible */
        ${isVisible ? 'translate-y-0 opacity-100 visible pointer-events-auto' : 'translate-y-12 opacity-0 invisible pointer-events-none'}
        
        flex flex-col gap-3
      `}
    >
      {/* Top Row: Status & Time */}
      <div className="flex items-center gap-3">
        {/* Time Pill */}
        <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-brand-orange/40 bg-black/40 text-brand-orange">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-orange shadow-[0_0_8px_rgba(245,158,11,0.8)] animate-pulse" />
          <Clock className="w-3.5 h-3.5" />
          <span className="font-bold text-xs sm:text-sm tabular-nums">
            {currentTime}
          </span>
        </div>
        
        <p className="text-white text-xs sm:text-sm font-medium leading-tight">
          Chaveiro de plantão, <span className="font-black">resolva agora</span>
        </p>
      </div>

      {/* Bottom Row: WhatsApp Button */}
      <div className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white py-3 rounded-2xl flex items-center justify-center gap-2 transition-all transform group-active:scale-95 shadow-md">
        <WhatsAppIcon className="w-5 h-5 fill-current" />
        <span className="font-black text-sm sm:text-base uppercase tracking-wider">
          CHAVEIRO AGORA
        </span>
      </div>
    </a>
  );
};

export default ChaveiroAgoraBar;
