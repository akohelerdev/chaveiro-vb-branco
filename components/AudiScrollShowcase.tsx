import React, { useRef } from 'react';
import { m, useScroll, useTransform } from 'framer-motion';
import { Star, ShieldCheck, KeyRound } from 'lucide-react';

interface AudiScrollShowcaseProps {
  brand: {
    slug: string;
    name: string;
    images: string[];
  };
  whatsappLink?: string;
}

export const AudiScrollShowcase: React.FC<AudiScrollShowcaseProps> = ({ brand }) => {
  const firstStageRef = useRef<HTMLDivElement>(null);
  const secondStageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress: progress1 } = useScroll({
    target: firstStageRef,
    offset: ['start end', 'end start'],
  });

  const { scrollYProgress: progress2 } = useScroll({
    target: secondStageRef,
    offset: ['start end', 'end start'],
  });

  // Foto 1: full-bleed no fundo, mais clara, zoom suave ao rolar
  const bgScale1 = useTransform(progress1, [0.05, 0.5, 0.95], [1.16, 1.03, 1.0]);
  const bgOpacity1 = useTransform(progress1, [0.0, 0.22, 0.8, 1.0], [0.45, 0.88, 0.88, 0.45]);

  // Texto do Bloco 1
  const textX = useTransform(progress1, [0.06, 0.35], [-45, 0]);
  const textOpacity = useTransform(progress1, [0.06, 0.3], [0, 1]);

  // Barra de progresso + Logo da montadora correndo junto
  const barWidth = useTransform(progress1, [0.08, 0.72], ['0%', '100%']);
  const logoLeft = useTransform(progress1, [0.08, 0.72], ['4%', '90%']);

  // Foto 2: full-bleed logo abaixo, sem bordas, surgindo com profundidade e travando suavemente
  const bgScale2 = useTransform(progress2, [0.05, 0.5, 0.95], [1.16, 1.02, 1.0]);
  const bgOpacity2 = useTransform(progress2, [0.0, 0.25, 0.82, 1.0], [0.25, 0.9, 0.9, 0.45]);
  const overlay2Y = useTransform(progress2, [0.12, 0.45], [35, 0]);
  const overlay2Opacity = useTransform(progress2, [0.12, 0.38], [0, 1]);

  const bgPhoto = brand.images[0] || '/marcas/audi/img-20251101-wa0005.jpg';
  const secondPhoto = brand.images[1] || '/marcas/audi/img-20251101-wa0010.jpg';
  const brandKey = brand.slug.replace(/^chaveiro-/, '');
  const brandLogo = `/assets/brands/${brandKey}.png`;
  const isGermanBrand = ['audi', 'porsche', 'bmw', 'mercedes-benz', 'volkswagen'].includes(brandKey);
  const headlinePrefix = isGermanBrand ? 'ENGENHARIA ALEMÃ' : 'TECNOLOGIA E PRECISÃO';

  return (
    <div className="w-full relative my-0">
      {/* BLOCO 1: Full-bleed sem bordas, Foto 1 no fundo + Barra com Logo da Montadora */}
      <section
        ref={firstStageRef}
        aria-label={`Experiência ${brand.name} - Parte 1`}
        className="relative min-h-[82vh]"
      >
        <div
          className="sticky top-14 sm:top-16 h-[62vh] min-h-[420px] max-h-[600px] w-full overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to bottom, transparent 0%, #000 12%, #000 86%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 12%, #000 86%, transparent 100%)',
          }}
        >
          {/* Foto 1 travada no fundo, integrada à página sem bordas */}
          <m.div
            style={{ scale: bgScale1, opacity: bgOpacity1 }}
            className="absolute inset-0 will-change-transform"
          >
            <img
              src={bgPhoto}
              alt={`Chaveiro especializado ${brand.name} em São Paulo`}
              className="w-full h-full object-cover object-center brightness-110 contrast-105"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#05070C]/85 via-[#05070C]/45 to-[#05070C]/15" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#05070C] via-transparent to-[#05070C]/60" />
          </m.div>

          <div className="relative z-10 h-full max-w-6xl mx-auto flex items-center px-6 sm:px-10 py-8">
            <m.div
              style={{ x: textX, opacity: textOpacity }}
              className="max-w-2xl will-change-transform"
            >
              <h2 className="font-bebas text-4xl sm:text-5xl md:text-6xl leading-[0.9] uppercase tracking-tight text-white mb-4 drop-shadow-[0_4px_16px_rgba(0,0,0,0.85)]">
                {headlinePrefix}{' '}
                <span className="text-yellow-400 text-shadow-neon block sm:inline">
                  SEM MARGEM PARA ERRO
                </span>
              </h2>

              <p className="text-gray-100 text-sm sm:text-base md:text-lg max-w-xl leading-relaxed mb-6 drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
                Atendimento para toda a linha {brand.name}: equipamentos dedicados para codificação segura, chave presencial, canivete e abertura técnica sem danos.
              </p>

              {/* Barra de Progresso com Logo da Montadora em destaque claro */}
              <div className="w-full max-w-md my-14 sm:my-20">
                <div className="relative h-3 sm:h-3.5 bg-white/20 rounded-full overflow-visible backdrop-blur-sm">
                  <m.div
                    style={{ width: barWidth }}
                    className="h-full rounded-full bg-gradient-to-r from-yellow-400 via-amber-300 to-sky-400 shadow-[0_0_18px_rgba(245,184,0,0.7)]"
                  />
                  <m.div
                    style={{ left: logoLeft }}
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-gradient-to-br from-white to-slate-200 border-[3px] border-yellow-400 shadow-[0_0_28px_rgba(245,184,0,0.8)] flex items-center justify-center p-1.5 will-change-transform"
                  >
                    <img loading="lazy" decoding="async"
                      src={brandLogo}
                      alt={`Logo ${brand.name}`}
                      className="w-full h-full object-contain scale-110"
                    />
                  </m.div>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-gray-100 font-semibold">
                <span className="flex items-center gap-1.5 bg-black/50 px-3.5 py-1.5 rounded-full backdrop-blur-sm">
                  <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  Nota 5.0 no Google
                </span>
                <span className="flex items-center gap-1.5 bg-black/50 px-3.5 py-1.5 rounded-full backdrop-blur-sm">
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                  Especialistas em chave {brand.name}
                </span>
              </div>
            </m.div>
          </div>
        </div>
      </section>

      {/* BLOCO 2: Colado logo abaixo, full-bleed sem bordas e sem espaço vazio */}
      <section
        ref={secondStageRef}
        aria-label={`Experiência ${brand.name} - Parte 2`}
        className="relative h-[52vh] min-h-[360px] max-h-[500px] -mt-12 -mb-2 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent 0%, #000 14%, #000 84%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, #000 14%, #000 84%, transparent 100%)',
        }}
      >
        <m.div
          style={{ scale: bgScale2, opacity: bgOpacity2 }}
          className="absolute inset-0 will-change-transform"
        >
          <img
            src={secondPhoto}
            alt={`Chave codificada e atendimento ${brand.name}`}
            className="w-full h-full object-cover object-center brightness-110"
            loading="lazy"
            decoding="async"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#05070C] via-[#05070C]/35 to-[#05070C]/55" />
        </m.div>

        <m.div
          style={{ y: overlay2Y, opacity: overlay2Opacity }}
          className="relative z-10 h-full max-w-6xl mx-auto flex flex-col justify-end px-6 sm:px-10 pb-8 will-change-transform"
        >
          <div className="max-w-xl">
            <div className="flex items-center gap-2 text-yellow-400 text-xs font-black uppercase tracking-[0.22em] mb-2 drop-shadow">
              <KeyRound className="w-4 h-4 text-sky-400" />
              ESPECIALISTAS EM CHAVE {brand.name.toUpperCase()} • 24H
            </div>
            <h3 className="font-bebas text-3xl sm:text-5xl text-white uppercase tracking-wide leading-none mb-2 drop-shadow-[0_4px_14px_rgba(0,0,0,0.9)]">
              RESOLVA SEU PROBLEMA RÁPIDO
            </h3>
            <p className="text-gray-100 text-sm sm:text-base leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)]">
              Atendimento móvel especializado em São Paulo para chave presencial, canivete e abertura técnica sem danos ao seu {brand.name}.
            </p>
          </div>
        </m.div>
      </section>
    </div>
  );
};
