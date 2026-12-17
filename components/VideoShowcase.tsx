import React, { useEffect, useRef, useState } from 'react';

const VideoShowcase: React.FC = () => {
  const videoUrl = "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Logos/WhatsApp%20Video%202025-12-18%20at%2009.20.34.mp4";
  const posterUrl = `${videoUrl}/ik-thumbnail.jpg`;
  
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setShouldLoad(true);
          observer.disconnect();
        }
      },
      {
        rootMargin: '120px', // Carrega um pouco antes de entrar totalmente na tela
      }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <section className="py-12 bg-white flex justify-center items-center">
      <div className="container mx-auto px-4">
        <div 
          ref={containerRef}
          className="max-w-2xl mx-auto rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(0,0,0,0.12)] border-[10px] border-gray-50 bg-brand-slate relative group aspect-video"
        >
          {shouldLoad ? (
            <video 
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full block object-cover"
              poster={posterUrl}
            >
              <source src={videoUrl} type="video/mp4" />
              Seu navegador não suporta a reprodução de vídeos.
            </video>
          ) : (
            <div className="w-full h-full relative bg-brand-slate">
              <img 
                src={posterUrl} 
                alt="Demonstração do Chaveiro" 
                className="w-full h-full object-cover opacity-60"
                loading="lazy"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-full bg-brand-orange/20 border border-brand-orange/40 flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 animate-spin text-brand-orange" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                </div>
              </div>
            </div>
          )}
          
          {/* Subtle overlay hint */}
          <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      </div>
    </section>
  );
};

export default VideoShowcase;