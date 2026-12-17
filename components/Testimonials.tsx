
import React from 'react';
import { motion } from 'framer-motion';
import { Star, Check, ChevronRight } from 'lucide-react';
// Fix: Import Testimonial type from types.ts instead of data.ts
import { TESTIMONIALS } from '../data';
import { Testimonial as TestimonialType } from '../types';

const GoogleIcon = () => (
  <div className="w-14 h-14 bg-white rounded-xl shadow-lg flex items-center justify-center flex-shrink-0 border border-gray-100">
    <svg viewBox="0 0 24 24" className="w-8 h-8">
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  </div>
);

interface TestimonialsProps {
  isDark?: boolean;
  data?: TestimonialType[];
  className?: string;
}

const Testimonials: React.FC<TestimonialsProps> = ({ isDark = false, data = TESTIMONIALS, className = 'py-16 md:py-24' }) => {
  return (
    <section id="testimonials" className={`${className} ${isDark ? 'bg-transparent' : 'bg-gray-50'} scroll-mt-28 overflow-hidden`}>
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Header no estilo Google */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="flex items-start gap-5">
            <GoogleIcon />
            <div>
              <h2 className={`text-3xl md:text-5xl font-black ${isDark ? 'text-white' : 'text-brand-slate'} tracking-tight mb-2`}>
                AVALIAÇÕES NO GOOGLE
              </h2>
              <div className="flex flex-wrap items-center gap-3">
                <div className="flex text-brand-orange">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" className="w-5 h-5" />)}
                </div>
                <span className={`text-lg font-black ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>5.0/5.0</span>
                <span className="bg-[#E8F0FE] text-[#1967D2] text-[10px] font-black px-3 py-1 rounded-full uppercase">Excelência no Google</span>
              </div>
            </div>
          </div>
          
          <div className="text-gray-500 font-black text-[10px] tracking-[0.2em] uppercase">Deslize para ver mais</div>
        </div>

        {/* Carrossel de Cards */}
        <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-8 px-2 -mx-2 snap-x">
          {data.map((t, i) => {
            const initials = t.name.split(' ').map(n => n[0]).join('').toUpperCase();
            const timeAgo = i === 0 ? '1 semana atrás' : i === 1 ? '2 semanas atrás' : i === 2 ? '3 semanas atrás' : '1 mês atrás';
            const count = (i + 1) * 3;
            
            return (
              <motion.div
                key={t.id}
                whileHover={{ y: -5 }}
                className="flex-shrink-0 w-[300px] md:w-[450px] bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col snap-start h-full"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-[#1967D2] rounded-full flex items-center justify-center font-black text-white text-xl">{initials}</div>
                    <div>
                      <h4 className="font-black text-lg leading-tight text-brand-slate">{t.name}</h4>
                      <p className="text-gray-400 text-xs font-bold uppercase tracking-wider">• {count} avaliações</p>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex text-brand-orange">{[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-current" />)}</div>
                  <span className="text-gray-400 text-xs font-bold uppercase tracking-wider">{timeAgo}</span>
                </div>

                <p className="text-gray-600 text-sm font-medium leading-relaxed mb-8 flex-grow">
                  {t.text}
                </p>
                
                <div className="mt-auto pt-8 border-t border-gray-100">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-full border border-gray-200 flex items-center justify-center flex-shrink-0 overflow-hidden">
                       <span className="text-[10px] font-black text-brand-orange">VB</span>
                    </div>
                    <div>
                       <div className="flex items-center gap-2 mb-1">
                         <h5 className="font-black text-xs text-brand-slate">Chaveiro VB (Proprietário)</h5>
                         <span className="text-gray-400 text-[10px] font-bold">{timeAgo}</span>
                       </div>
                       <p className="text-gray-500 text-xs font-medium italic leading-relaxed">
                         Obrigado pela avaliação positiva! Ficamos felizes em ajudar. Conte conosco sempre que precisar!
                       </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
