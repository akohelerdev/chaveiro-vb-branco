
import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, ChevronLeft, ChevronRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { SERVICES, COMPANY_INFO, getOptimizedImageUrl } from '../data';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const AutoImageSlider: React.FC<{ images: string[]; title: string }> = ({ images, title }) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [userControlled, setUserControlled] = React.useState(false);

  React.useEffect(() => {
    if (userControlled) return;

    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [images.length, userControlled]);

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    setUserControlled(true);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setUserControlled(true);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + images.length) % images.length);
  };

  const handleDotClick = (e: React.MouseEvent, idx: number) => {
    e.stopPropagation();
    setUserControlled(true);
    setCurrentIndex(idx);
  };

  return (
    <div className="relative w-full h-full group/slider">
      {images.map((imgUrl, idx) => (
        <div
          key={idx}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            idx === currentIndex ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <img
            src={getOptimizedImageUrl(imgUrl, 380, 60)}
            alt={`${title} - foto ${idx + 1}`}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
          />
        </div>
      ))}

      {/* Manual Arrow Controls (Visible on Hover / Accessible) */}
      <button
        onClick={handlePrev}
        className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 active:scale-95 text-white p-2 rounded-full backdrop-blur-md transition-all duration-300 opacity-0 group-hover/slider:opacity-100 z-20 shadow-md border border-white/10"
        aria-label="Foto anterior"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <button
        onClick={handleNext}
        className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-black/70 active:scale-95 text-white p-2 rounded-full backdrop-blur-md transition-all duration-300 opacity-0 group-hover/slider:opacity-100 z-20 shadow-md border border-white/10"
        aria-label="Próxima foto"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Slider indicators */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex gap-1.5 z-10">
        {images.map((_, idx) => (
          <button
            key={idx}
            onClick={(e) => handleDotClick(e, idx)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${
              idx === currentIndex ? 'bg-brand-orange w-4' : 'bg-white/60 hover:bg-white/90'
            }`}
            aria-label={`Ver foto ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

const Services: React.FC = () => {
  const navigate = useNavigate();

  const handleInternalNav = (e: React.MouseEvent, path: string) => {
    e.stopPropagation(); // Evita disparar o link do WhatsApp do card pai
    navigate(path);
  };

  return (
    <section id="services" className="py-20 lg:py-24 bg-white scroll-mt-28">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-brand-slate mb-4">Serviços Profissionais</h2>
          <p className="text-gray-500 max-w-xl mx-auto font-medium">Atendimento rápido em toda a Capital de São Paulo com equipamentos de precisão.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {SERVICES.map((service, index) => {
             const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent(service.whatsappMessage)}`;

             return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                onClick={() => service.id === 7 ? navigate('/abertura-de-veiculos') : window.open(whatsappLink, '_blank')}
                data-whatsapp={service.id === 7 ? undefined : whatsappLink}
                className="group bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-500 border border-gray-100 flex flex-col h-full cursor-pointer"
              >
                <div className="relative h-64 overflow-hidden">
                  {service.images ? (
                    <AutoImageSlider images={service.images} title={service.title} />
                  ) : (
                    <img 
                      src={getOptimizedImageUrl(service.image, 380, 60)} 
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      loading="lazy"
                    />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none" />
                  <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-white/50 z-10 pointer-events-none">
                    <service.icon className="w-7 h-7 text-brand-blue" />
                  </div>
                </div>

                <div className="p-8 flex flex-col flex-grow">
                  <h3 className="text-2xl font-black text-brand-slate mb-4 group-hover:text-brand-blue transition-colors">
                    {service.title}
                  </h3>
                  
                  <ul className="space-y-4 mb-8 flex-grow">
                    {service.items.map((item, i) => (
                      <li key={i} className="flex items-center text-gray-600 text-sm font-semibold">
                        <CheckCircle2 className="w-5 h-5 text-brand-green mr-3 flex-shrink-0" />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto space-y-3">
                    {/* Botão Especial de Redirecionamento para Automotivo */}
                    {service.id === 2 && (
                      <button 
                        onClick={(e) => handleInternalNav(e, '/automotivo')}
                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-brand-slate/10 text-brand-slate font-black text-xs uppercase tracking-widest hover:bg-brand-slate hover:text-white transition-all mb-1 group/btn"
                      >
                        Ver Especialidades Automotivas
                        <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    )}

                    {/* Botão Especial de Redirecionamento para Fechaduras */}
                    {service.id === 4 && (
                      <button 
                        onClick={(e) => handleInternalNav(e, '/fechaduras')}
                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-brand-slate/10 text-brand-slate font-black text-xs uppercase tracking-widest hover:bg-brand-slate hover:text-white transition-all mb-1 group/btn"
                      >
                        Ver Detalhes de Fechaduras
                        <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    )}

                    {/* Botão Especial de Redirecionamento para Abertura de Veículos */}
                    {service.id === 7 && (
                      <button 
                        onClick={(e) => handleInternalNav(e, '/abertura-de-veiculos')}
                        className="flex items-center justify-center gap-2 w-full py-3 rounded-xl border-2 border-brand-slate/10 text-brand-slate font-black text-xs uppercase tracking-widest hover:bg-brand-slate hover:text-white transition-all mb-1 group/btn"
                      >
                        Ver Detalhes de Abertura
                        <ChevronRight className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
                      </button>
                    )}

                    <div 
                      className={`flex items-center justify-center gap-3 ${service.id === 7 ? 'bg-brand-slate text-white' : 'bg-[#25D366] text-white'} w-full py-4 rounded-2xl font-black text-sm shadow-[0_10px_20px_rgba(0,0,0,0.1)] hover:shadow-[0_15px_30px_rgba(0,0,0,0.2)] transition-all group-hover:translate-y-[-4px]`}
                    >
                      {service.id === 7 ? <ChevronRight className="w-5 h-5" /> : <WhatsAppIcon className="w-5 h-5 fill-current" />}
                      {service.id === 7 ? 'VER DETALHES DA ABERTURA' : 'CHAMAR NO WHATSAPP'}
                    </div>
                    
                    <div className="w-full mt-2 text-center text-brand-blue font-bold text-[10px] uppercase tracking-[0.2em] opacity-60 group-hover:opacity-100 transition-opacity">
                      Atendimento Imediato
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

export default Services;
