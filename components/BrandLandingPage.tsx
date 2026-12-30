import React, { lazy, Suspense, useState, useEffect } from 'react';
import { m } from 'framer-motion';
import {
  Zap,
  Phone,
  ShieldCheck,
  Key,
  Car,
  CheckCircle2,
  ArrowLeft,
  ChevronRight,
  Clock,
  Wrench,
  Film,
  Camera
} from 'lucide-react';
import { COMPANY_INFO, GALLERY_IMAGES, ROUTES } from '../data';
import { AudiScrollShowcase } from './AudiScrollShowcase';
import { BRAND_LANDING_PAGES, BrandLandingConfig } from '../brandLandingData';
import HeroPhotoCard from './HeroPhotoCard';
import { AmbientGridBackground } from './ui/AmbientGridBackground';
import { BlurText } from './ui/BlurText';

const Testimonials = lazy(() => import('./Testimonials'));
const MapSection = lazy(() => import('./MapSection'));
const FinalCTA = lazy(() => import('./FinalCTA'));

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

interface BrandLandingPageProps {
  brand: BrandLandingConfig;
}

export const BrandLandingPage: React.FC<BrandLandingPageProps> = ({ brand }) => {
  const [showAllPhotos, setShowAllPhotos] = useState(false);

  useEffect(() => {
    setShowAllPhotos(false);
  }, [brand.id]);

  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
    `${brand.whatsappMessage} (${COMPANY_INFO.name})`
  )}`;
  const phoneLink = `tel:${COMPANY_INFO.phone.replace(/\D/g, '')}`;
  const heroImages = brand.images.length > 0 ? brand.images : GALLERY_IMAGES;
  const visiblePhotos = showAllPhotos ? brand.images : brand.images.slice(0, 8);
  const otherBrands = BRAND_LANDING_PAGES.filter(b => b.id !== brand.id);
  const isPremiumShowcase = true;
  const MONO_DARK_LOGOS = new Set([
    'audi', 'jeep', 'kia', 'jaguar', 'citroen', 'volvo',
    'nissan', 'renault', 'geely', 'toyota', 'mercedes-benz',
  ]);
  const isMonoDark = MONO_DARK_LOGOS.has(brand.id);

  return (
    <div className="bg-gradient-to-b from-[#040B1B] via-[#07142E] to-[#040B1B] text-slate-100">
      {/* HERO DEDICADO DA MONTADORA */}
      <section className="relative pt-24 sm:pt-28 pb-16 bg-[#07142B] overflow-hidden">
        {isPremiumShowcase && <AmbientGridBackground />}
        <img loading="lazy" 
          src="/assets/aistudio/chaveiro_agora_88cbcb07.webp"
          alt=""
          className="absolute inset-0 w-full h-full object-cover z-0"
          fetchpriority="high"
          decoding="async"
          width="1280"
          height="800"
        />
        <div className="absolute inset-0 z-0 bg-[#051026]/85 backdrop-blur-[2px]" />
        {isPremiumShowcase && <div className="hero-overlay" />}

        <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-10">
            <div className="flex-1 text-center md:text-left">
              {isPremiumShowcase && (
                <m.div
                  initial={{ opacity: 0, scale: 0.75, y: -20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-5 flex justify-center md:justify-start"
                >
                  <div className="relative inline-flex items-center justify-center animate-float-slow">
                    <div className="absolute inset-0 z-0 rounded-full bg-amber-400/35 blur-3xl scale-150 pointer-events-none" />
                    {brand.id === 'suzuki' ? (
                      <svg viewBox="0 0 120 80" className="relative z-10 w-36 h-24 sm:w-44 sm:h-28 object-contain drop-shadow-[0_0_20px_rgba(255,255,255,0.45)]" aria-label="Logo Suzuki">
                        <path d="M60 6L96 28L76 40L96 52L60 74L24 52L44 40L24 28L60 6Z" fill="#e11d48" stroke="#ffffff" strokeWidth="3" strokeLinejoin="round" />
                      </svg>
                    ) : brand.id === 'subaru' ? (
                      <svg viewBox="0 0 120 72" className="relative z-10 w-36 h-24 sm:w-44 sm:h-28 object-contain drop-shadow-[0_0_20px_rgba(255,255,255,0.45)]" aria-label="Logo Subaru">
                        <ellipse cx="60" cy="36" rx="54" ry="30" fill="#1d4ed8" stroke="#e2e8f0" strokeWidth="4" />
                        <polygon points="38,20 42,31 53,35 42,39 38,50 34,39 23,35 34,31" fill="#ffffff" />
                        <polygon points="62,15 64,21 70,23 64,25 62,31 60,25 54,23 60,21" fill="#ffffff" />
                        <polygon points="80,22 82,27 87,29 82,31 80,36 78,31 73,29 78,27" fill="#ffffff" />
                        <polygon points="65,36 67,41 72,43 67,45 65,50 63,45 58,43 63,41" fill="#ffffff" />
                        <polygon points="84,38 86,43 91,45 86,47 84,52 82,47 77,45 82,43" fill="#ffffff" />
                        <polygon points="75,48 77,52 81,54 77,56 75,60 73,56 69,54 73,52" fill="#ffffff" />
                      </svg>
                    ) : brand.id === 'gwm' ? (
                      <span className="relative z-10 font-bebas text-6xl sm:text-7xl tracking-[0.12em] text-white drop-shadow-[0_0_24px_rgba(255,255,255,0.45)] select-none">
                        GWM
                      </span>
                    ) : (
                      <img loading="lazy" decoding="async"
                        src={brand.id === 'bmw' ? '/assets/brands/bmw.webp' : `/assets/brands/${brand.id}.png`}
                        alt={`Logo ${brand.name}`}
                        className={`relative z-10 w-36 h-36 sm:w-44 sm:h-44 object-contain ${
                          brand.id === 'volkswagen'
                            ? 'brightness-0 invert opacity-85 contrast-125 drop-shadow-[0_0_14px_rgba(226,232,240,0.85)]'
                            : isMonoDark
                            ? 'brightness-0 invert opacity-95 drop-shadow-[0_0_20px_rgba(255,255,255,0.45)]'
                            : brand.id === 'bmw'
                            ? 'drop-shadow-[0_0_22px_rgba(255,255,255,0.45)]'
                            : 'brightness-125 contrast-110 drop-shadow-[0_0_20px_rgba(255,255,255,0.45)]'
                        }`}
                        style={brand.id === 'porsche' ? { clipPath: 'inset(0 0 25% 0)' } : undefined}
                      />
                    )}
                  </div>
                </m.div>
              )}

              {!isPremiumShowcase && (
                <div className="inline-flex items-center gap-2 bg-brand-orange text-brand-slate text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1.5 rounded-sm mb-6 mx-auto md:mx-0">
                  <Zap className="w-3.5 h-3.5 fill-current" /> {brand.badge}
                </div>
              )}

              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-[2.85rem] xl:text-6xl font-black italic leading-[1.03] mb-5 uppercase tracking-tight text-white">
                {isPremiumShowcase ? (
                  <>
                    <BlurText text={brand.heroTitle} className="block text-white" delay={0.05} />
                    <BlurText text={COMPANY_INFO.city.toUpperCase()} className="block text-amber-400 mt-1" delay={0.22} />
                  </>
                ) : (
                  <>
                    {brand.heroTitle} <br />
                    <span className="text-brand-orange">{COMPANY_INFO.city.toUpperCase()}</span>
                  </>
                )}
              </h1>

              <div className="w-24 h-1 bg-brand-orange mb-6 mx-auto md:mx-0" />

              <p className="text-gray-100 text-base sm:text-lg md:text-xl font-medium max-w-2xl leading-relaxed mx-auto md:mx-0">
                {brand.heroSubtitle}
              </p>

              <p className="mt-4 text-sm text-amber-300/90 font-semibold max-w-2xl mx-auto md:mx-0">
                {brand.technicalHighlight}
              </p>

              <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-2xl text-lg font-black shadow-lg hover:bg-green-600 transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <WhatsAppIcon className="w-6 h-6 fill-white" />
                  ORÇAMENTO {brand.name.toUpperCase()} NO WHATSAPP
                </a>

                <a
                  href={phoneLink}
                  className="flex items-center justify-center gap-3 bg-white/5 border border-white/20 hover:border-brand-orange/50 text-white px-8 py-4 rounded-2xl text-lg font-black shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  <Phone className="w-6 h-6 text-brand-orange fill-brand-orange" />
                  LIGAR AGORA
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-center md:justify-start gap-4 text-xs text-gray-300 font-semibold">
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-brand-orange" /> Plantão 24 Horas
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-brand-orange" /> Abertura Sem Danos
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Wrench className="w-4 h-4 text-brand-orange" /> Serviço Independente Especializado
                </span>
              </div>
            </div>

            <div className="flex-1 w-full flex justify-center lg:justify-end">
              <HeroPhotoCard
                images={heroImages}
                serviceTitle={`Chaveiro ${brand.name}`}
                serviceSubtitle={`Codificação, Programação e Abertura ${brand.name}`}
                badgeText={`Especialista ${brand.name}`}
              />
            </div>
          </div>
        </div>
      </section>

      {/* AVALIAÇÕES GOOGLE LOGO ABAIXO DA HERO */}
      <Suspense
        fallback={
          <div className="py-10 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-brand-orange border-t-transparent rounded-full animate-spin" />
          </div>
        }
      >
        <Testimonials data={brand.testimonials} className="pt-10 pb-8" />
      </Suspense>

      {/* SERVIÇOS DE INTENÇÃO COMERCIAL (SERVICE INTENT) */}
      <section className="py-12 md:py-16 px-4 max-w-7xl mx-auto">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <p className="text-brand-orange font-black text-xs uppercase tracking-[0.25em] mb-2">
            SERVIÇOS ESPECIALIZADOS PARA {brand.name.toUpperCase()}
          </p>
          <h2 className="text-3xl sm:text-4xl font-black uppercase italic text-white">
            SOLUÇÃO COMPLETA PARA CHAVE {brand.name.toUpperCase()}
          </h2>
          <p className="mt-3 text-gray-300 text-sm sm:text-base">
            Atendimento móvel para abertura sem danos e estrutura especializada para codificação, programação de chave presencial, perda total e chave reserva sem depender de concessionária.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {brand.services.map((service, idx) => (
            <article
              key={idx}
              className="bg-slate-950/80 border border-white/10 hover:border-brand-orange/40 rounded-3xl p-6 sm:p-8 transition-all shadow-xl flex flex-col justify-between"
            >
              <div>
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-2xl bg-brand-orange/15 text-brand-orange mb-5">
                  {idx === 0 ? (
                    <Car className="w-6 h-6" />
                  ) : idx === 1 ? (
                    <Key className="w-6 h-6" />
                  ) : idx === 2 ? (
                    <ShieldCheck className="w-6 h-6" />
                  ) : (
                    <Wrench className="w-6 h-6" />
                  )}
                </div>
                <h3 className="text-xl sm:text-2xl font-black uppercase italic text-white mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm sm:text-base leading-relaxed mb-5">
                  {service.description}
                </p>
                <ul className="space-y-2 mb-6">
                  {service.highlights.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-200 font-medium">
                      <CheckCircle2 className="w-4 h-4 text-brand-orange flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-brand-orange hover:text-brand-slate border border-white/15 hover:border-brand-orange text-white font-black uppercase text-xs tracking-widest px-5 py-3.5 rounded-xl transition-all"
              >
                Solicitar {service.title.split(' ')[0]} {brand.name}
                <ChevronRight className="w-4 h-4" />
              </a>
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIÊNCIA SCROLL CINEMATOGRÁFICA (TODAS AS MONTADORAS) */}
      <AudiScrollShowcase brand={brand} whatsappLink={whatsappLink} />

      {/* MODELOS ATENDIDOS (RELEVÂNCIA DE PALAVRAS-CHAVE POR MODELO) */}
      <section className="py-12 md:py-16 px-4 max-w-6xl mx-auto">
        <div className="bg-slate-950/75 border border-white/10 rounded-[2rem] p-6 sm:p-10 text-center">
          <p className="text-brand-orange font-black text-xs uppercase tracking-[0.25em] mb-2">
            MODELOS {brand.name.toUpperCase()} ATENDIDOS
          </p>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-white mb-4">
            CHAVEIRO AUTOMOTIVO PARA TODA A LINHA {brand.name.toUpperCase()}
          </h2>
          <p className="text-gray-300 text-sm sm:text-base max-w-2xl mx-auto mb-8">
            Atendimento especializado para abertura, programação e cópia de chaves nos principais modelos {brand.name}:
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {brand.models.map(model => (
              <a
                key={model}
                href={`https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(
                  `Olá! Preciso de chaveiro automotivo para ${brand.name} ${model}.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-black/60 border border-white/15 hover:border-brand-orange text-white hover:text-brand-orange px-4 py-2.5 rounded-xl text-sm font-bold transition-all"
              >
                Chaveiro Automotivo {brand.name} {model}
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* GALERIA DE FOTOS REAIS DA MONTADORA */}
      {brand.images.length > 0 && (
        <section className="py-12 md:py-16 px-4 max-w-7xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-brand-orange font-black text-xs uppercase tracking-[0.25em] mb-2 inline-flex items-center gap-2">
              <Camera className="w-4 h-4" /> SERVIÇOS REAIS REALIZADOS
            </p>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-white">
              GALERIA CHAVEIRO AUTOMOTIVO {brand.name.toUpperCase()}
            </h2>
            <p className="mt-2 text-gray-300 text-sm sm:text-base">
              Registros reais de atendimento, abertura, codificação e chaves {brand.name}.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {visiblePhotos.map((imgSrc, idx) => (
              <div
                key={imgSrc}
                className="group bg-slate-950 border border-white/10 hover:border-brand-orange/40 rounded-2xl overflow-hidden shadow-lg aspect-[4/3]"
              >
                <img
                  src={imgSrc}
                  alt={`Chaveiro automotivo ${brand.name} - serviço e chave codificada ${idx + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            ))}
          </div>

          {brand.images.length > 8 && (
            <div className="mt-8 text-center">
              <button
                type="button"
                onClick={() => setShowAllPhotos(prev => !prev)}
                className="inline-flex items-center gap-2 bg-white/5 hover:bg-brand-orange hover:text-brand-slate border border-white/20 hover:border-brand-orange text-white font-black uppercase text-xs tracking-widest px-6 py-3.5 rounded-xl transition-all"
              >
                {showAllPhotos
                  ? `Mostrar menos fotos (${brand.name})`
                  : `Ver todas as ${brand.images.length} fotos ${brand.name}`}
              </button>
            </div>
          )}
        </section>
      )}

      {/* GALERIA DE VÍDEOS (QUANDO ADICIONADOS EM brandLandingData.ts) */}
      {brand.videos.length > 0 && (
        <section className="py-12 md:py-16 px-4 max-w-6xl mx-auto">
          <div className="text-center mb-10">
            <p className="text-brand-orange font-black text-xs uppercase tracking-[0.25em] mb-2 inline-flex items-center gap-2">
              <Film className="w-4 h-4" /> SERVIÇOS REAIS EM VÍDEO
            </p>
            <h2 className="text-2xl sm:text-3xl font-black uppercase italic text-white">
              PROGRAMAÇÃO DE CHAVE {brand.name.toUpperCase()} NA PRÁTICA
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {brand.videos.map((video, idx) => (
              <div
                key={idx}
                className="bg-slate-950 border border-white/10 rounded-2xl overflow-hidden shadow-xl"
              >
                <video
                  src={video.src}
                  poster={video.poster}
                  controls
                  preload="metadata"
                  playsInline
                  className="w-full aspect-video object-cover bg-black"
                />
                <p className="p-4 text-sm font-bold text-gray-200">{video.title}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FAQ NATIVO ACESSÍVEL (<details> NÃO-EXCLUSIVO, SEM HEADING DENTRO DE <summary>) */}
      <section
        className="py-14 md:py-20 px-4 max-w-4xl mx-auto"
        aria-labelledby={`faq-heading-${brand.id}`}
      >
        <div className="text-center mb-10">
          <p className="text-brand-orange font-black text-xs uppercase tracking-[0.25em] mb-2">
            DÚVIDAS FREQUENTES
          </p>
          <h2
            id={`faq-heading-${brand.id}`}
            className="text-2xl sm:text-3xl md:text-4xl font-black uppercase italic text-white"
          >
            PERGUNTAS SOBRE CHAVEIRO {brand.name.toUpperCase()}
          </h2>
        </div>

        <div className="space-y-3">
          {brand.faqs.map((faq, idx) => (
            <details
              key={idx}
              open={idx === 0}
              className="group bg-slate-950/80 border border-white/10 open:border-brand-orange/40 rounded-2xl transition-colors"
            >
              <summary className="list-none cursor-pointer flex items-center gap-3 px-6 py-5 text-left text-base sm:text-lg font-bold text-white select-none">
                <ChevronRight
                  aria-hidden="true"
                  className="w-5 h-5 text-brand-orange flex-shrink-0 transition-transform duration-200 group-open:rotate-90"
                />
                <span>{faq.question}</span>
              </summary>
              <div className="px-6 pb-5 pl-14 text-gray-300 text-sm sm:text-base leading-relaxed">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-gray-400">
          Aviso de transparência: {COMPANY_INFO.name} é um serviço independente de chaveiro automotivo especializado e não possui vínculo oficial ou representação de concessionária com a marca {brand.name}.
        </p>
      </section>

      {/* LINKS INTERNOS PARA OUTRAS MONTADORAS */}
      <section className="py-10 px-4 max-w-5xl mx-auto">
        <div className="bg-slate-950/60 border border-white/10 rounded-3xl p-6 sm:p-8 text-center">
          <p className="text-xs font-black uppercase tracking-[0.2em] text-brand-orange mb-4">
            OUTRAS MONTADORAS ESPECIALIZADAS
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {otherBrands.map(item => (
              <a
                key={item.id}
                href={item.path}
                className="inline-flex items-center gap-1.5 bg-white/5 hover:bg-brand-orange hover:text-brand-slate border border-white/15 hover:border-brand-orange text-white font-bold text-xs sm:text-sm uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all"
              >
                Chaveiro {item.name}
                <ChevronRight className="w-3.5 h-3.5" />
              </a>
            ))}
            <a
              href={ROUTES.AUTOMOTIVO}
              className="inline-flex items-center gap-1.5 bg-black/50 hover:border-brand-orange border border-white/15 text-gray-200 hover:text-brand-orange font-bold text-xs sm:text-sm uppercase tracking-wider px-4 py-2.5 rounded-xl transition-all"
            >
              Ver Todos os Serviços Automotivos
            </a>
          </div>
        </div>
      </section>

      <Suspense
        fallback={
          <div className="py-12 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-brand-orange border-t-transparent rounded-full animate-spin" />
          </div>
        }
      >
        <MapSection />
        <FinalCTA />
      </Suspense>
    </div>
  );
};

export default BrandLandingPage;
