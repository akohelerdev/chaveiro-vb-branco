
import React, { useEffect, useState, Suspense, lazy } from 'react';
import { LazyMotion } from 'framer-motion';
import StickyBar from './components/StickyBar';

const loadFeatures = () =>
  import('framer-motion').then(res => res.domAnimation);
import Hero from './components/Hero';
import AutomotiveBrandsGrid from './components/AutomotiveBrandsGrid';
import { ChavesCodificadasHero } from './components/ChavesCodificadasHero';
import { ChaveCaniveteHero } from './components/ChaveCaniveteHero';
import { ChavePresencialHero } from './components/ChavePresencialHero';
import { AberturaVeiculosHero } from './components/AberturaVeiculosHero';
import Services from './components/Services';
import FloatingWhatsApp from './components/FloatingWhatsApp';
import Footer from './components/Footer';

import { COMPANY_INFO, ROUTES } from './data';
import { getBrandByPath } from './brandLandingData';

// Lazy load non-critical components
const BrandLandingPage = lazy(() => import('./components/BrandLandingPage'));
const AutomotivePage = lazy(() => import('./components/AutomotivePage'));
const ChavesCodificadasPage = lazy(() => import('./components/ChavesCodificadasPage'));
const ChaveCanivetePage = lazy(() => import('./components/ChaveCanivetePage'));
const ChavePresencialPage = lazy(() => import('./components/ChavePresencialPage'));
const AberturaVeiculosPage = lazy(() => import('./components/AberturaVeiculosPage'));
const MotosPage = lazy(() => import('./components/MotosPage'));
const FechadurasPage = lazy(() => import('./components/FechadurasPage'));
const Features = lazy(() => import('./components/Features'));
const Gallery = lazy(() => import('./components/Gallery'));
const HowItWorks = lazy(() => import('./components/HowItWorks'));
const MapSection = lazy(() => import('./components/MapSection'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const FAQ = lazy(() => import('./components/FAQ'));
const FinalCTA = lazy(() => import('./components/FinalCTA'));
const EmergencyLockoutBanner = lazy(() => import('./components/EmergencyLockoutBanner'));

const getNormalizedPath = () => {
  const pathname = window.location.pathname.toLowerCase().split('?')[0].split('#')[0];
  const path = pathname.replace(/\/+$/, '') || '/';
  return path;
};

const App: React.FC = () => {
  const [currentPath, setCurrentPath] = useState<string>(getNormalizedPath());

  // Compatibilidade retroativa para rotas em Hash (#rota ou #/rota -> /rota)
  useEffect(() => {
    const handleHashRedirect = () => {
      const rawHash = window.location.hash.replace(/^#\/?/, '').toLowerCase().split('?')[0].replace(/\/+$/, '');
      const hashToPathMap: Record<string, string> = {
        'automotivo': ROUTES.AUTOMOTIVO,
        'abertura-de-veiculos': ROUTES.ABERTURA_VEICULOS,
        'chaves-codificadas': ROUTES.CHAVES_CODIFICADAS,
        'chave-canivete': ROUTES.CHAVE_CANIVETE,
        'chave-presencial': ROUTES.CHAVE_PRESENCIAL,
        'motos': ROUTES.MOTOS,
        'troca-de-fechaduras': ROUTES.TROCA_FECHADURAS,
      };

      if (rawHash && hashToPathMap[rawHash]) {
        const cleanPath = hashToPathMap[rawHash];
        window.history.replaceState({}, '', cleanPath);
        setCurrentPath(cleanPath);
      }
    };

    handleHashRedirect();
    window.addEventListener('hashchange', handleHashRedirect);
    return () => window.removeEventListener('hashchange', handleHashRedirect);
  }, []);

  // Monitorar popstate (voltar / avançar do navegador)
  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPath(getNormalizedPath());
    };
    window.addEventListener('popstate', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
    };
  }, []);

  // Interceptador global de cliques para rotas limpas HTML5
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest('a');
      if (!target) return;

      const href = target.getAttribute('href');
      const targetAttr = target.getAttribute('target');

      // Se for link interno com rota limpa (/rota) e sem target="_blank"
      if (href && href.startsWith('/') && !href.startsWith('//') && targetAttr !== '_blank') {
        e.preventDefault();
        if (window.location.pathname !== href) {
          window.history.pushState({}, '', href);
          window.dispatchEvent(new PopStateEvent('popstate'));
        } else {
          window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        }
      }
    };

    document.addEventListener('click', handleDocumentClick);
    return () => document.removeEventListener('click', handleDocumentClick);
  }, []);

  // Atualização dinâmica de Título, Metatags e Canonical a cada rota
  useEffect(() => {
    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'instant' as ScrollBehavior
    });

    const path = currentPath.toLowerCase().split('?')[0].replace(/\/+$/, '') || '/';
    const isAuto = path === ROUTES.AUTOMOTIVO || path === '/automotivo' || path.endsWith('/automotivo');
    const isChaves = path === ROUTES.CHAVES_CODIFICADAS || path === '/chaves-codificadas' || path.endsWith('/chaves-codificadas');
    const isCanivete = path === ROUTES.CHAVE_CANIVETE || path === '/chaves-canivete' || path === '/chave-canivete' || path.endsWith('/chaves-canivete') || path.endsWith('/chave-canivete');
    const isPresencial = path === ROUTES.CHAVE_PRESENCIAL || path === '/chaves-presencial' || path === '/chave-presencial' || path.endsWith('/chaves-presencial') || path.endsWith('/chave-presencial');
    const isAbertura = path === ROUTES.ABERTURA_VEICULOS || path === '/abertura-de-veiculos' || path === '/abertura-veiculos' || path.endsWith('/abertura-de-veiculos');
    const isMoto = path === ROUTES.MOTOS || path === '/motos' || path.endsWith('/motos');
    const isFech = path === ROUTES.TROCA_FECHADURAS || path === ROUTES.FECHADURAS || path === '/fechaduras' || path === '/troca-de-fechaduras' || path.endsWith('/fechaduras') || path.endsWith('/troca-de-fechaduras');

    const city = COMPANY_INFO.city;
    const name = COMPANY_INFO.name;

    let title = `${name} | Chaveiro 24 Horas em ${city} - Atendimento Rápido`;
    let desc = `Chaveiro 24 Horas em ${city}. Atendimento móvel para abertura técnica de portas e veículos sem danos, troca de fechaduras e codificação de chaves com alta precisão. Plantão 24h.`;

    if (isAbertura) {
      title = `Abertura de Carros 24h ${city} | ${name}`;
      desc = `Trancou a chave dentro do carro ou no porta-malas em ${city}? Atendimento móvel para abrir seu veículo sem danificar a fechadura, sem riscar a pintura e sem amassar a porta.`;
    } else if (isChaves) {
      title = `Cópia e Codificação de Chaves Automotivas em ${city} | ${name}`;
      desc = `Perdeu a única chave do carro ou precisa de uma reserva em ${city}? Fazemos a programação de chave codificada com equipamentos especializados, total segurança e garantia.`;
    } else if (isCanivete) {
      title = `Conserto e Cópia de Chave Canivete em ${city} | ${name}`;
      desc = `A chave canivete quebrou, travou a lâmina ou os botões estragaram em ${city}? Fazemos troca de carcaça, botões novos, lâmina nova e programação eletrônica.`;
    } else if (isPresencial) {
      title = `Chave Presencial e Smart Key em ${city} | ${name}`;
      desc = `O carro não reconhece a chave de presença ou não liga no Start/Stop em ${city}? Cópia, programação e conserto de chaves inteligentes sem depender de concessionária.`;
    } else if (isMoto) {
      title = `Chaveiro de Motos 24 Horas em ${city} | ${name}`;
      desc = `Chaveiro de motos 24h em ${city}. Especialistas em chave presencial Smart Key (PCX, ADV, NMAX, XMAX), cópia de chaves codificadas e abertura de baús e travas.`;
    } else if (isFech) {
      title = `Troca de Fechaduras e Fechadura Digital em ${city} | ${name}`;
      desc = `Instalação e manutenção de fechaduras biométricas, digitais e troca de segredo com cilindros de alta segurança para residências e empresas em ${city}.`;
    } else if (isAuto) {
      title = `Chaveiro Automotivo 24 Horas em ${city} | ${name}`;
      desc = `Chaveiro automotivo 24h em ${city}. Carros nacionais ou importados. Chaves codificadas, presença, canivete e abertura técnica sem danos.`;
    } else {
      const matchedBrand = getBrandByPath(path);
      if (matchedBrand) {
        title = `${matchedBrand.seoTitlePrefix} em ${city} | ${name}`;
        desc = `${matchedBrand.seoDescription} Atendimento rápido em ${city}.`;
      }
    }

    document.title = title;

    // Atualizar meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.setAttribute('name', 'description');
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute('content', desc);

    // Atualizar Open Graph
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);

    // Garantir tag <link rel="canonical">
    let canonicalLink = document.querySelector('link[rel="canonical"]');
    if (!canonicalLink) {
      canonicalLink = document.createElement('link');
      canonicalLink.setAttribute('rel', 'canonical');
      document.head.appendChild(canonicalLink);
    }
    canonicalLink.setAttribute('href', `${window.location.origin}${currentPath === '/' ? '' : currentPath}`);
  }, [currentPath]);

  // Roteamento condicional robusto (normalizado)
  const cleanPath = currentPath.toLowerCase().split('?')[0].replace(/\/+$/, '') || '/';
  const isAutomotive = cleanPath === ROUTES.AUTOMOTIVO || cleanPath === '/automotivo' || cleanPath.endsWith('/automotivo');
  const isChavesCodificadas = cleanPath === ROUTES.CHAVES_CODIFICADAS || cleanPath === '/chaves-codificadas' || cleanPath.endsWith('/chaves-codificadas');
  const isChaveCanivete = cleanPath === ROUTES.CHAVE_CANIVETE || cleanPath === '/chaves-canivete' || cleanPath === '/chave-canivete' || cleanPath.endsWith('/chaves-canivete') || cleanPath.endsWith('/chave-canivete');
  const isChavePresencial = cleanPath === ROUTES.CHAVE_PRESENCIAL || cleanPath === '/chaves-presencial' || cleanPath === '/chave-presencial' || cleanPath.endsWith('/chaves-presencial') || cleanPath.endsWith('/chave-presencial');
  const isAberturaVeiculos = cleanPath === ROUTES.ABERTURA_VEICULOS || cleanPath === '/abertura-de-veiculos' || cleanPath === '/abertura-veiculos' || cleanPath.endsWith('/abertura-de-veiculos');
  const isMotos = cleanPath === ROUTES.MOTOS || cleanPath === '/motos' || cleanPath.endsWith('/motos');
  const isFechaduras = cleanPath === ROUTES.TROCA_FECHADURAS || cleanPath === ROUTES.FECHADURAS || cleanPath === '/fechaduras' || cleanPath === '/troca-de-fechaduras' || cleanPath.endsWith('/fechaduras') || cleanPath.endsWith('/troca-de-fechaduras');
  const activeBrand = getBrandByPath(cleanPath);

  return (
    <LazyMotion features={loadFeatures}>
      <div className="min-h-screen bg-gradient-to-b from-[#040B1B] via-[#07142E] to-[#040B1B] font-sans text-slate-100 selection:bg-[#D4AF37] selection:text-[#040B1B] relative overflow-hidden">
        {/* Royal Blue, Silver & Gold ambient atmosphere */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-[4%] left-[-10%] w-[52vw] h-[52vw] rounded-full bg-blue-600/[0.08] blur-[150px]" />
          <div className="absolute top-[38%] right-[-12%] w-[45vw] h-[45vw] rounded-full bg-slate-300/[0.05] blur-[140px]" />
          <div className="absolute bottom-[8%] left-[15%] w-[48vw] h-[48vw] rounded-full bg-[#D4AF37]/[0.05] blur-[150px]" />
        </div>

        <div className="relative z-10">
          <StickyBar
            activeBrandName={activeBrand?.name}
            activeBrandLogo={activeBrand ? `/assets/brands/${activeBrand.id}.png` : undefined}
            hideCallButton={Boolean(activeBrand)}
          />
          
          <main>
            {activeBrand ? (
              <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                <BrandLandingPage brand={activeBrand} />
              </Suspense>
            ) : isChavesCodificadas ? (
              <>
                <ChavesCodificadasHero />
                <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                  <ChavesCodificadasPage />
                </Suspense>
              </>
            ) : isChaveCanivete ? (
              <>
                <ChaveCaniveteHero />
                <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                  <ChaveCanivetePage />
                </Suspense>
              </>
            ) : isChavePresencial ? (
              <>
                <ChavePresencialHero />
                <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                  <ChavePresencialPage />
                </Suspense>
              </>
            ) : isAberturaVeiculos ? (
              <>
                <AberturaVeiculosHero />
                <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                  <AberturaVeiculosPage />
                </Suspense>
              </>
            ) : isAutomotive ? (
              <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                <AutomotivePage />
              </Suspense>
            ) : isMotos ? (
              <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                <MotosPage />
              </Suspense>
            ) : isFechaduras ? (
              <Suspense fallback={<div className="min-h-screen bg-[#030712] flex items-center justify-center"><div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                <FechadurasPage />
              </Suspense>
            ) : (
              /* HOME PAGE / RESIDENCIAL */
              <>
                <Hero />
                <Suspense fallback={<div className="min-h-[600px] py-20 bg-transparent flex items-center justify-center"><div className="w-8 h-8 border-4 border-brand-orange border-t-transparent rounded-full animate-spin"></div></div>}>
                  <div className="contain-content-chunk">
                    <Testimonials className="pt-6 pb-12 md:pt-10 md:pb-16" />
                  </div>
                  <div className="contain-content-chunk">
                    <AutomotiveBrandsGrid 
                      title="TODOS OS MODELOS" 
                      subtitle="ATENDEMOS TODAS AS MONTADORAS" 
                    />
                  </div>
                  <div className="contain-content-chunk">
                    <Gallery />
                  </div>
                  <EmergencyLockoutBanner />
                  <div className="contain-content-chunk">
                    <Services />
                  </div>
                  <div className="contain-content-chunk">
                    <Features />
                  </div>
                  <div className="contain-content-chunk">
                    <HowItWorks />
                  </div>
                  <div className="contain-content-chunk">
                    <MapSection />
                  </div>
                  <FAQ />
                  <FinalCTA />
                </Suspense>
              </>
            )}
          </main>

          <Footer />
          <FloatingWhatsApp customMessage={activeBrand?.whatsappMessage} />
        </div>
      </div>
    </LazyMotion>
  );
};

export default App;
