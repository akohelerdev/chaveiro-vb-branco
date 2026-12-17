
import React, { useEffect, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { LazyMotion } from 'framer-motion';
import StickyBar from './components/StickyBar';
import Hero from './components/Hero';
import Services from './components/Services';
import ChaveiroAgoraBar from './components/ChaveiroAgoraBar';
import AutomotiveBrandsGrid from './components/AutomotiveBrandsGrid';
import AutomotivePage from './components/AutomotivePage';
import ChavesCodificadasPage from './components/ChavesCodificadasPage';
import ChavesCanivetePage from './components/ChavesCanivetePage';
import ChavesPresencialPage from './components/ChavesPresencialPage';
import FechadurasPage from './components/FechadurasPage';
import AberturaVeiculosPage from './components/AberturaVeiculosPage';
import Features from './components/Features';
import Gallery from './components/Gallery';
import HowItWorks from './components/HowItWorks';
import MapSection from './components/MapSection';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';
import { BRAND_LANDING_PAGES } from './brandLandingData';

const loadFeatures = () =>
  import('framer-motion').then(res => res.domAnimation);

const BrandLandingPage = lazy(() => import('./components/BrandLandingPage'));

const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  
  useEffect(() => {
    if (hash) {
      const id = hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        const headerOffset = 90;
        const elementPosition = element.getBoundingClientRect().top;
        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth'
        });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);
  
  return null;
};

const HomePage = () => (
  <>
    <Hero />
    <Testimonials />
    <Services />
    <div className="bg-brand-slate">
      <AutomotiveBrandsGrid />
    </div>
    <Features />
    <Gallery />
    <HowItWorks />
    <MapSection />
    <FAQ />
    <FinalCTA />
  </>
);

const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900 selection:bg-brand-orange selection:text-white">
      <ScrollToTop />
      <StickyBar />
      
      <main>
        <Suspense
          fallback={
            <div className="min-h-[60vh] flex items-center justify-center bg-[#030712]">
              <div className="w-10 h-10 border-4 border-brand-orange border-t-transparent rounded-full animate-spin" />
            </div>
          }
        >
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/automotivo" element={<AutomotivePage />} />
            <Route path="/chaves-codificadas" element={<ChavesCodificadasPage />} />
            <Route path="/chaves-canivete" element={<ChavesCanivetePage />} />
            <Route path="/chaves-presencial" element={<ChavesPresencialPage />} />
            <Route path="/fechaduras" element={<FechadurasPage />} />
            <Route path="/abertura-de-veiculos" element={<AberturaVeiculosPage />} />
            <Route path="/abertura-veiculos" element={<AberturaVeiculosPage />} />
            {BRAND_LANDING_PAGES.map((brand) => (
              <Route
                key={brand.id}
                path={brand.path}
                element={<BrandLandingPage brand={brand} />}
              />
            ))}
            {/* Fallback to home for any unknown routes */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
      <ChaveiroAgoraBar />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <LazyMotion features={loadFeatures}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </LazyMotion>
  );
};

export default App;
