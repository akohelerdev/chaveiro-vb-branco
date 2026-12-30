import React from 'react';
import { m } from 'framer-motion';
import { BRAND_LANDING_PAGES } from '../brandLandingData';
import { navigateTo } from '../data';

interface AutomotiveBrandsGridProps {
  title?: string;
  subtitle?: string;
  className?: string;
}

// Logos que ficam nítidas em branco puro no fundo escuro
const MONO_DARK_LOGOS = new Set([
  'audi',
  'jeep',
  'kia',
  'jaguar',
  'citroen',
  'volvo',
  'nissan',
  'renault',
  'geely',
  'toyota',
  'mercedes-benz',
]);

export const AutomotiveBrandsGrid: React.FC<AutomotiveBrandsGridProps> = ({
  title = "TODOS OS MODELOS",
  subtitle = "ATENDEMOS TODAS AS MONTADORAS",
  className = "py-12 md:py-16 px-2 sm:px-6"
}) => {
  return (
    <section className={`relative z-10 max-w-6xl mx-auto ${className}`}>
      <div className="text-center text-white">
        <m.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl md:text-5xl font-black uppercase italic mb-2 leading-tight text-white tracking-tight drop-shadow-md"
        >
          {title}
        </m.h2>
        <p className="text-brand-orange font-bold text-[11px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] mb-8 sm:mb-10">
          {subtitle}
        </p>

        <nav
          aria-label="Montadoras atendidas"
          className="grid grid-cols-4 gap-2 sm:gap-5 md:gap-7 items-center justify-items-center"
        >
          {BRAND_LANDING_PAGES.map((brand, index) => {
            const slug = brand.path.replace('/chaveiro-', '');
            const isMonoDark = MONO_DARK_LOGOS.has(slug);

            return (
              <m.button
                key={brand.path}
                type="button"
                onClick={() => navigateTo(brand.path)}
                aria-label={`Chaveiro ${brand.name}`}
                title={`Chaveiro ${brand.name}`}
                initial={{ opacity: 0, y: 24, scale: 0.82 }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                  scale: [0.82, 1.12, 1],
                }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: (index % 4) * 0.07,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{
                  scale: 1.18,
                  y: -4,
                  transition: { type: 'spring', stiffness: 360, damping: 16 },
                }}
                whileTap={{ scale: 0.94 }}
                className="group relative flex items-center justify-center p-1 bg-transparent border-0 outline-none cursor-pointer"
              >
                {slug === 'suzuki' ? (
                  <svg viewBox="0 0 120 80" className="w-20 h-14 sm:w-24 sm:h-16 md:w-28 md:h-20 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.45)] group-hover:drop-shadow-[0_0_18px_rgba(245,158,11,0.65)] transition-all duration-300" aria-label="Suzuki">
                    <path d="M60 6L96 28L76 40L96 52L60 74L24 52L44 40L24 28L60 6Z" fill="#e11d48" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
                  </svg>
                ) : slug === 'subaru' ? (
                  <svg viewBox="0 0 120 72" className="w-20 h-14 sm:w-24 sm:h-16 md:w-28 md:h-20 object-contain drop-shadow-[0_0_8px_rgba(255,255,255,0.45)] group-hover:drop-shadow-[0_0_18px_rgba(245,158,11,0.65)] transition-all duration-300" aria-label="Subaru">
                    <ellipse cx="60" cy="36" rx="54" ry="30" fill="#1d4ed8" stroke="#e2e8f0" strokeWidth="4" />
                    <polygon points="38,20 42,31 53,35 42,39 38,50 34,39 23,35 34,31" fill="#ffffff" />
                    <polygon points="62,15 64,21 70,23 64,25 62,31 60,25 54,23 60,21" fill="#ffffff" />
                    <polygon points="80,22 82,27 87,29 82,31 80,36 78,31 73,29 78,27" fill="#ffffff" />
                    <polygon points="65,36 67,41 72,43 67,45 65,50 63,45 58,43 63,41" fill="#ffffff" />
                    <polygon points="84,38 86,43 91,45 86,47 84,52 82,47 77,45 82,43" fill="#ffffff" />
                    <polygon points="75,48 77,52 81,54 77,56 75,60 73,56 69,54 73,52" fill="#ffffff" />
                  </svg>
                ) : slug === 'gwm' ? (
                  <span className="font-bebas text-3xl sm:text-4xl md:text-5xl tracking-[0.12em] text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.25)] group-hover:text-amber-400 transition-colors select-none">
                    GWM
                  </span>
                ) : slug === 'porsche' ? (
                  <img
                    src="/assets/brands/porsche.png"
                    alt={`Chaveiro ${brand.name}`}
                    className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 object-contain scale-[1.22] brightness-125 contrast-110 drop-shadow-[0_0_8px_rgba(255,255,255,0.45)] group-hover:drop-shadow-[0_0_18px_rgba(245,158,11,0.65)] transition-all duration-300"
                    style={{ clipPath: 'inset(0 0 25% 0)' }}
                    loading="lazy"
                    decoding="async"
                  />
                ) : (
                <img
                    src={`/assets/brands/${slug}.png`}
                    alt={`Chaveiro ${brand.name}`}
                    className={`w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 object-contain transition-all duration-300 ${
                      slug === 'mercedes-benz' ? 'scale-[1.45]' :
                      slug === 'ram' ? 'scale-[1.28]' : ''
                    } ${
                      slug === 'volkswagen'
                        ? 'brightness-0 invert opacity-85 contrast-125 drop-shadow-[0_0_10px_rgba(226,232,240,0.85)] group-hover:opacity-100 group-hover:drop-shadow-[0_0_18px_rgba(226,232,240,0.95)]'
                        : isMonoDark
                        ? 'brightness-0 invert opacity-95 group-hover:opacity-100 group-hover:drop-shadow-[0_0_16px_rgba(255,255,255,0.75)]'
                        : 'brightness-125 contrast-110 drop-shadow-[0_0_6px_rgba(255,255,255,0.42)] group-hover:drop-shadow-[0_0_18px_rgba(245,158,11,0.65)]'
                    }`}
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </m.button>
            );
          })}
        </nav>

        <p className="mt-8 text-gray-400 font-bold text-xs sm:text-sm uppercase tracking-widest">
          E TODAS AS DEMAIS MONTADORAS NACIONAIS E IMPORTADAS
        </p>
      </div>
    </section>
  );
};

export default AutomotiveBrandsGrid;
