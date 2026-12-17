import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Phone, ShieldCheck, Clock, MapPin } from 'lucide-react';
import { COMPANY_INFO, getOptimizedImageUrl } from '../data';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const Hero: React.FC = () => {
  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(COMPANY_INFO.whatsappMessage)}`;
  const phoneLink = `tel:+55${COMPANY_INFO.phone.replace(/\D/g, '')}`;
  
  const rawImage = "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Screenshot_2_zz03m8.jpg?updatedAt=1766057747297";
  const bgImage = getOptimizedImageUrl(rawImage, 800, 50);
  const rightColumnImg = getOptimizedImageUrl(rawImage, 400, 65);

  return (
    <section 
      id="home" 
      className="relative min-h-[95vh] flex items-center bg-brand-slate overflow-hidden pt-32 pb-16 lg:pt-40 lg:pb-24"
      style={{
        backgroundImage: `url(${bgImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* Heavy Overlay for Text Readability - Optimized opacity for high contrast without backdrop filter */}
      <div className="absolute inset-0 z-0 bg-brand-slate/90" />

      <div className="container mx-auto px-4 z-10">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-brand-orange/10 border border-brand-orange/30 text-brand-orange text-sm font-bold uppercase tracking-widest mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-orange opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-orange"></span>
              </span>
              EXPERIÊNCIA CHAVES AUTOMOTIVAS
            </div>

            <h1 className="text-4xl md:text-6xl xl:text-7xl font-extrabold text-white leading-[1.1] mb-6 text-balance">
              Chaveiro Profissional <br />
              <span className="text-brand-orange">Rápido e Seguro.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl lg:mx-0 mx-auto font-light leading-relaxed">
              Atendimento especializado em toda a Capital de São Paulo. Abrimos sua porta ou carro sem danos e com rapidez.
            </p>

            {/* Large Centered Logo with Effect */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4, duration: 0.8, ease: "easeOut" }}
              className="flex justify-center lg:justify-start mb-10"
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-orange to-brand-blue rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                <img 
                  src={COMPANY_INFO.logo} 
                  alt="Chaveiro VB Logo" 
                  className="relative h-32 sm:h-48 md:h-64 object-contain drop-shadow-[0_15px_40px_rgba(0,0,0,0.6)]"
                />
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <motion.a
                href={whatsappLink}
                data-whatsapp={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-5 rounded-2xl text-lg font-black shadow-lg shadow-green-500/20 hover:bg-green-600 transition-all border-b-4 border-green-700 active:border-b-0 active:translate-y-1"
              >
                <WhatsAppIcon className="w-6 h-6 fill-white" />
                WHATSAPP AGORA
              </motion.a>

              <motion.a
                href={phoneLink}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-3 bg-white text-brand-dark px-8 py-5 rounded-2xl text-lg font-black shadow-lg hover:bg-gray-50 transition-all border-b-4 border-gray-300 active:border-b-0 active:translate-y-1"
              >
                <Phone className="w-6 h-6 fill-brand-dark" />
                LIGAR AGORA
              </motion.a>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 flex flex-wrap justify-center lg:justify-start gap-6 opacity-90">
              <div className="flex items-center gap-2 text-white text-sm font-bold uppercase tracking-tight">
                <ShieldCheck className="w-5 h-5 text-brand-green" />
                Confiança Total
              </div>
              <div className="flex items-center gap-2 text-white text-sm font-bold uppercase tracking-tight">
                <Clock className="w-5 h-5 text-brand-orange" />
                Chegamos rápido
              </div>
              <div className="flex items-center gap-2 text-white text-sm font-bold uppercase tracking-tight">
                <MapPin className="w-5 h-5 text-brand-blue" />
                Toda SP Capital
              </div>
            </div>
          </motion.div>

          {/* Right Content - Visual Representation */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1 }}
            className="flex-1 relative hidden lg:block"
          >
            <div className="relative z-10 rounded-3xl overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.5)] border-8 border-white/5 bg-brand-slate">
              <img 
                src={rightColumnImg} 
                alt="Chaveiro Automotivo Profissional" 
                className="w-full h-auto"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-slate/80 via-transparent to-transparent" />
            </div>
            
            {/* Decorative Floating Card */}
            <div className="absolute -bottom-6 -right-6 bg-white p-6 rounded-2xl shadow-2xl z-20 flex items-center gap-4 border border-gray-100">
              <div className="w-14 h-14 bg-brand-orange rounded-full flex items-center justify-center text-white font-bold text-2xl">5.0</div>
              <div>
                <p className="text-brand-slate font-black text-base">Avaliação Máxima</p>
                <div className="flex text-brand-orange">
                  {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-gray-400 text-[10px] uppercase font-bold mt-1">No Google Maps</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

// Simple Star component helper for decoration
const Star = (props: React.SVGProps<SVGSVGElement>) => (
  <svg {...props} fill="currentColor" viewBox="0 0 20 20">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

export default Hero;