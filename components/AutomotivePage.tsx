
import React, { useRef, useState, useEffect } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { 
  Phone, ShieldCheck, Car, Wrench, 
  Check, Key, Zap, ChevronRight, Clock, MapPin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COMPANY_INFO, getOptimizedImageUrl } from '../data';
import Testimonials from './Testimonials';
import AutomotiveBrandsGrid from './AutomotiveBrandsGrid';

const WhatsAppIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
  </svg>
);

const GalleryCarousel = ({ images }: { images: string[] }) => {
  const controls = useAnimationControls();
  const [hasInteracted, setHasInteracted] = useState(false);
  
  useEffect(() => {
    if (!hasInteracted) {
      controls.start({
        x: [0, -1200],
        transition: {
          x: {
            repeat: Infinity,
            repeatType: "loop",
            duration: 30,
            ease: "linear",
          }
        }
      });
    }
  }, [hasInteracted, controls]);

  const handleInteraction = () => {
    if (!hasInteracted) {
      setHasInteracted(true);
      controls.stop();
    }
  };

  return (
    <div className="overflow-hidden relative w-full rounded-2xl cursor-grab active:cursor-grabbing">
      <motion.div 
        animate={hasInteracted ? undefined : controls}
        drag="x"
        dragConstraints={{ right: 0, left: -(images.length * 320 - 400) }}
        onDragStart={handleInteraction}
        onPointerDown={handleInteraction}
        className="flex gap-4 w-max py-4"
      >
        {images.map((img, i) => (
          <div key={i} className="w-64 md:w-80 aspect-[4/3] rounded-2xl overflow-hidden flex-shrink-0 border border-white/10 shadow-md select-none">
            <img 
              src={getOptimizedImageUrl(img, 450, 70)} 
              alt={`Trabalho Realizado ${i}`} 
              className="w-full h-full object-cover pointer-events-none" 
              draggable="false"
              loading="lazy"
            />
          </div>
        ))}
      </motion.div>
      <div className="absolute bottom-2 right-4 text-[10px] font-bold text-white/40 uppercase tracking-widest pointer-events-none bg-black/20 px-2 py-1 rounded-full backdrop-blur-sm">
        {hasInteracted ? 'Navegação Manual Ativada' : 'Arraste para Controlar'}
      </div>
    </div>
  );
};

const AutomotivePage: React.FC = () => {
  const navigate = useNavigate();
  // Reforço para scroll ao topo no mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Olá, preciso de um serviço de Chaveiro Automotivo urgente.")}`;
  const phoneLink = `tel:+55${COMPANY_INFO.phone.replace(/\D/g, '')}`;
  
  const bgImage = getOptimizedImageUrl("https://ik.imagekit.io/2crdcvrzq/Chaveiro%20Mineiro%20Site/chaveiro%20proximo%20(13).jpg?updatedAt=1767660313332", 800, 50);

  const gallery1 = [
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_6_u6kizr.jpg?updatedAt=1766058352413",
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_2_ufkl7f.jpg?updatedAt=1766058352519",
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0071_jp9vxa.jpg?updatedAt=1766058352566",
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0044_pfxq9q.jpg?updatedAt=1766058352404",
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0023_oviq9i.jpg?updatedAt=1766058352324",
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0121_mbc44s.jpg?updatedAt=1766058352300"
  ];

  const gallery2 = [
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_3_cffhih.jpg?updatedAt=1766058351964",
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_1_fkmxan.jpg?updatedAt=1766058352296",
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_1_zefstc.jpg?updatedAt=1766058352079",
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_2_zz03m8.jpg?updatedAt=1766058352368",
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_3_gbok5k.jpg?updatedAt=1766058352225",
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0013_ad65sq.jpg?updatedAt=1766058352294"
  ];

  const brands = [
    "BMW", "MERCEDES", "AUDI", "PORSCHE",
    "VOLVO", "JEEP", "JAGUAR", "LAND ROVER",
    "RENAULT", "TOYOTA", "HONDA", "HYUNDAI",
    "CHEVROLET", "VOLKSWAGEN", "FIAT", "FORD",
    "MITSUBISHI", "NISSAN", "PEUGEOT", "CITROËN",
    "KIA", "CHERY", "BYD", "HAVAL", "ENTRE OUTRAS"
  ];

  return (
    <div className="bg-[#050A15] text-white font-sans selection:bg-brand-orange selection:text-brand-slate">
      {/* HERO SECTION */}
      <section 
        className="relative pt-32 pb-40 px-4 md:px-8 lg:pt-44 bg-brand-slate overflow-hidden"
        style={{
          backgroundImage: `url("${bgImage}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 z-0 bg-brand-slate/85" />

        <div className="relative z-10 max-w-7xl mx-auto text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-brand-orange text-brand-slate text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-sm mb-6 mx-auto md:mx-0">
              <Zap className="w-3 h-3 fill-current" /> EXPERIÊNCIA CHAVES AUTOMOTIVAS
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black italic leading-[0.85] mb-6 uppercase tracking-tighter text-white">
              CHAVEIRO <br />
              <span className="text-brand-orange">AUTOMOTIVO</span>
            </h1>
            <div className="w-24 h-1 bg-brand-orange mb-6 mx-auto md:mx-0" />
            <p className="text-gray-200 text-lg md:text-xl font-medium max-w-xl leading-relaxed mb-8 mx-auto md:mx-0 uppercase italic font-bold">
              Especialistas em chaves automotivas. <br /> Atendimento ágil e seguro.
            </p>

            {/* Large Logo with Effect */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
              className="flex justify-center md:justify-start mb-10"
            >
              <div className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-orange to-brand-blue rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200 animate-pulse"></div>
                <img 
                  src={COMPANY_INFO.logo} 
                  alt="Chaveiro VB Logo" 
                  className="relative h-28 sm:h-36 md:h-44 object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                />
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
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
                className="flex items-center justify-center gap-3 bg-white text-brand-slate px-8 py-5 rounded-2xl text-lg font-black shadow-lg hover:bg-gray-50 transition-all border-b-4 border-gray-300 active:border-b-0 active:translate-y-1"
              >
                <Phone className="w-6 h-6 fill-brand-slate" />
                LIGAR AGORA
              </motion.a>
            </div>

            {/* Trust Badges */}
            <div className="mt-12 flex flex-wrap justify-center md:justify-start gap-6 opacity-90">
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
        </div>
      </section>

      {/* MAIN GRID */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto -mt-32 relative z-20 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-8">
            <Testimonials isDark={true} />
            
            <div className="bg-[#0F172A] border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-xl backdrop-blur-sm relative overflow-hidden">
              <div className="relative z-10">
                <div className="mb-8">
                  <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-[0.9] text-white">
                    PRECISÃO &
                  </h2>
                  <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-[0.9] text-brand-orange mb-3">
                    TECNOLOGIA
                  </h2>
                  <p className="text-lg md:text-2xl font-medium uppercase tracking-[0.1em] text-gray-400">
                    PARA SEU VEÍCULO
                  </p>
                </div>
                
                <p className="text-gray-300 mb-10 text-lg font-medium leading-relaxed max-w-2xl">
                  Oferecemos socorro automotivo com agilidade para toda a região. Da abertura técnica ao conserto de chaves codificadas de alta segurança.
                </p>

                <div className="mb-12">
                  <a 
                    href={whatsappLink}
                    data-whatsapp={whatsappLink}
                    className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-2xl font-black text-lg shadow-[0_8px_20px_rgba(37,211,102,0.2)] hover:scale-[1.02] transition-all"
                  >
                    <WhatsAppIcon className="w-6 h-6 fill-current" />
                    Chamar no WhatsApp Agora
                  </a>
                </div>
              </div>
              
              <GalleryCarousel images={gallery1} />
              
              <div className="absolute top-0 right-0 w-96 h-96 bg-brand-orange/5 blur-[120px] -z-0" />
            </div>

            {/* CHECKLIST SECTION */}
            <div className="bg-[#0F172A]/80 border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-xl relative overflow-hidden group">
              <div className="flex gap-4 mb-10 items-start relative z-10">
                <Zap className="w-8 h-8 text-brand-orange flex-shrink-0 mt-1" />
                <h2 className="text-2xl md:text-4xl font-black text-gray-100 uppercase italic leading-tight">
                  TECNOLOGIA DE ÚLTIMA GERAÇÃO PARA:
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-1 gap-y-5 mb-12 relative z-10">
                {[
                  "CÓPIA DE CHAVES CANIVETE",
                  "ABERTURA TÉCNICA DE VEÍCULOS",
                  "EXTRAÇÃO DE CHAVE QUEBRADA",
                  "TROCA DE CARCAÇAS DANIFICADAS",
                  "CHAVES CODIFICADAS",
                  "CONSERTO DE CILINDROS DE IGNIÇÃO",
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0">
                      <Check className="w-4 h-4 text-brand-slate stroke-[4px]" />
                    </div>
                    <span className="font-black text-sm md:text-base text-gray-200 uppercase italic tracking-tight">{item}</span>
                  </div>
                ))}
              </div>

              <a 
                href={whatsappLink}
                data-whatsapp={whatsappLink}
                className="flex items-center justify-center gap-3 bg-[#25D366] text-white w-full py-5 rounded-3xl font-black text-lg shadow-[0_8px_20px_rgba(37,211,102,0.2)] hover:scale-[1.01] transition-all relative z-10"
              >
                <WhatsAppIcon className="w-6 h-6 fill-current" />
                Chamar no WhatsApp Agora
              </a>
            </div>

            <div className="bg-white rounded-[2.5rem] p-10 md:p-16 text-center text-brand-slate shadow-xl">
              <h2 className="text-4xl md:text-6xl font-black uppercase italic mb-2 leading-none">
                ESPECIALIDADES <br /> TÉCNICAS
              </h2>
              <p className="text-brand-blue font-bold text-[10px] uppercase tracking-[0.4em] mb-12">
                ESPECIALISTAS NAS PRINCIPAIS MONTADORAS
              </p>
              
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-10 gap-x-6">
                {brands.map((brand, i) => (
                  <div key={i} className="font-black text-xl uppercase tracking-tighter">
                    {brand}
                  </div>
                ))}
              </div>
            </div>

            <GalleryCarousel images={gallery2} />

          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#0F172A] border border-white/10 rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
            >
              <div className="mb-8">
                <span className="text-brand-orange font-black text-[10px] uppercase tracking-[0.3em] block mb-2">Atendimento Imediato</span>
                <h3 className="text-3xl font-black uppercase italic leading-none text-white text-center md:text-left">COMO PODEMOS <br /> AJUDAR AGORA?</h3>
              </div>

              <div className="space-y-4">
                <a 
                  href={whatsappLink}
                  data-whatsapp={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-[#25D366] text-white w-full py-6 rounded-2xl font-black text-lg uppercase italic shadow-lg hover:bg-green-600 transition-all"
                >
                  <WhatsAppIcon className="w-6 h-6 fill-white" />
                  CHAMAR WHATSAPP
                </a>

                <div className="text-center py-4">
                  <span className="text-gray-500 font-bold text-[10px] uppercase tracking-widest italic">OU LIGUE PARA NÓS</span>
                </div>

                <a 
                  href={phoneLink}
                  className="flex items-center justify-center gap-4 bg-white/5 border border-white/10 text-white w-full py-6 rounded-2xl font-black text-xl hover:bg-white/10 transition-all"
                >
                  <Phone className="w-5 h-5 text-brand-orange fill-brand-orange" />
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </motion.div>

            <a 
              href={whatsappLink}
              data-whatsapp={whatsappLink}
              className="flex flex-col items-center justify-center gap-1 bg-brand-orange text-brand-slate w-full py-8 rounded-[2rem] font-black text-2xl uppercase italic shadow-xl hover:bg-brand-orange/90 transition-all text-center leading-tight"
            >
              <WhatsAppIcon className="w-8 h-8 fill-brand-slate mb-1" />
              SOLICITAR ORÇAMENTO AGORA
            </a>
          </div>
        </div>
      </section>

      {/* EMERGENCY SECTION */}
      <section className="relative w-full overflow-hidden min-h-[750px] flex py-16 px-4 md:px-16 mt-12">
        <div 
          className="absolute inset-0 z-0"
          style={{ 
            backgroundImage: `url("https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/trancado%20para%20fora%201.jpg?updatedAt=1787141353377")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        >
          <div className="absolute inset-0 bg-black/30" />
        </div>
        
        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-[0.85] text-white mb-4 tracking-tighter">
              FICOU TRANCADO <br />
              <span className="text-brand-orange">PARA FORA?</span>
            </h2>
            <p className="text-white text-lg md:text-xl font-black uppercase italic">
              Abertura rápida sem danos!
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl"
          >
            <div className="flex flex-col gap-3 mb-10">
              {[
                { icon: ShieldCheck, text: "Sem danificar" },
                { icon: Clock, text: "Chegada rápida" },
                { icon: Zap, text: "Plantão 24h" }
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-3 bg-black/40 backdrop-blur-md border border-white/10 self-start px-4 py-2 rounded-full">
                  <badge.icon className="w-4 h-4 text-brand-orange" />
                  <span className="text-white font-black text-[10px] uppercase tracking-widest">{badge.text}</span>
                </div>
              ))}
            </div>

            <a 
              href={whatsappLink}
              data-whatsapp={whatsappLink}
              className="inline-flex items-center justify-center gap-3 bg-[#22C55E] text-white px-10 py-5 rounded-full font-black text-xl italic uppercase shadow-[0_10px_30px_rgba(34,197,94,0.3)] hover:scale-[1.05] transition-all group"
            >
              <WhatsAppIcon className="w-7 h-7 fill-current" />
              CHAMAR NO WHATSAPP <ChevronRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* FOOTER INFO */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white/5 border border-white/5 rounded-[3rem] p-10 md:p-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             {[
               { label: "CONFIANÇA TOTAL", icon: ShieldCheck },
               { label: "NACIONAIS & IMPORTADOS", icon: Car },
               { label: "TÉCNICA LIMPA", icon: Wrench },
               { label: "CÓPIA IMEDIATA", icon: Key },
             ].map((feat, i) => (
               <div key={i} className="flex flex-col items-center gap-4 text-center">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-brand-orange border border-white/5">
                    <feat.icon className="w-8 h-8" />
                  </div>
                  <span className="font-black uppercase text-[10px] tracking-widest text-gray-400">{feat.label}</span>
               </div>
             ))}
          </div>
        </div>
      </section>
      <div className="container mx-auto max-w-7xl px-4 mt-20 mb-20 text-left">
        {/* SECTION: FAQ & SEO KNOWLEDGE BASE */}
        <div className="space-y-8">
          {/* FAQ Section */}
          <div className="bg-[#0F172A] border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-xl">
            <div className="mb-12">
              <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-[0.9] text-white">
                DÚVIDAS <br />
                <span className="text-brand-orange">FREQUENTES</span>
              </h2>
              <div className="w-16 h-1 bg-brand-orange mt-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  q: "Como funciona o chaveiro 24h?",
                  a: "O atendimento funciona 24 horas por dia com unidade móvel. Basta entrar em contato via WhatsApp para solicitar suporte imediato em qualquer horário."
                },
                {
                  q: "Como é feito o suporte de chaveiro 24h?",
                  a: "Nossa equipe trabalha continuamente, com técnicos preparados para deslocamento rápido, garantindo atendimento emergencial sempre que necessário."
                },
                {
                  q: "Atendem veículos importados 24h?",
                  a: "Sim. Atuamos com veículos nacionais e importados, incluindo sistemas eletrônicos avançados e chaves codificadas, com suporte técnico disponível dia e noite."
                },
                {
                  q: "Perdi a chave principal, o que devo fazer?",
                  a: "Realizamos a confecção e programação eletrônica de uma nova chave compatível com o sistema do veículo utilizando equipamentos de última geração, sem depender de concessionária."
                },
                {
                  q: "Como funciona o atendimento para abertura e chave?",
                  a: "Contamos com atendimento móvel para abertura técnica sem danos em toda São Paulo Capital e estrutura especializada para codificação e programação de alta precisão."
                },
                {
                  q: "Quanto tempo leva para configurar um novo controle?",
                  a: "O tempo varia conforme o modelo e sistema do veículo, mas geralmente o serviço é realizado de forma rápida e eficiente."
                }
              ].map((faq, i) => (
                <div key={i} className="group">
                  <h3 className="text-lg font-black text-brand-orange uppercase italic mb-3 leading-tight tracking-tighter">
                    {faq.q}
                  </h3>
                  <p className="text-gray-400 text-sm leading-relaxed font-medium">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <AutomotiveBrandsGrid className="py-10 px-2 sm:px-6 mb-4" />

          {/* Navigation Buttons Moved Here */}
          <div className="flex flex-wrap gap-4 justify-center py-10 mb-8 border-t border-white/5">
            <button 
              onClick={() => navigate('/chaves-codificadas')} 
              className="bg-brand-orange text-brand-slate px-8 py-4 rounded-2xl font-black text-sm uppercase italic flex items-center gap-2 hover:scale-105 transition-all shadow-xl shadow-orange-500/20"
            >
              CHAVE CODIFICADA <ChevronRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => navigate('/chaves-canivete')} 
              className="bg-brand-orange text-brand-slate px-8 py-4 rounded-2xl font-black text-sm uppercase italic flex items-center gap-2 hover:scale-105 transition-all shadow-xl shadow-orange-500/20"
            >
              CHAVE CANIVETE <ChevronRight className="w-4 h-4" />
            </button>
            <button 
              onClick={() => navigate('/chaves-presencial')} 
              className="bg-brand-orange text-brand-slate px-8 py-4 rounded-2xl font-black text-sm uppercase italic flex items-center gap-2 hover:scale-105 transition-all shadow-xl shadow-orange-500/20"
            >
              CHAVE PRESENCIAL <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Technical Knowledge Section */}
          <div className="bg-white/5 border border-white/5 rounded-[3rem] p-8 md:p-16">
            <div className="max-w-4xl">
              <div className="mb-16">
                <span className="text-brand-orange font-black text-[10px] uppercase tracking-[0.4em] block mb-4">Inteligência Técnica</span>
                <h2 className="text-4xl md:text-7xl font-black italic uppercase leading-[0.85] text-white tracking-tighter">
                  CONHECIMENTO <br />
                  ESPECIALIZADO
                </h2>
                <p className="text-brand-blue font-bold text-xs uppercase tracking-[0.2em] mt-4">
                  Soluções em Chaveiro Automotivo e Chaves Codificadas
                </p>
              </div>

              <div className="space-y-16">
                {/* Intro Technical */}
                <div className="prose prose-invert max-w-none text-left">
                  <p className="text-gray-300 text-lg leading-relaxed font-medium">
                    Se você perdeu a chave do carro ou está com a chave danificada, oferecemos suporte técnico completo para veículos nacionais e importados. Atuamos como chaveiro automotivo 24h, com tecnologia para abertura de veículos, reparo de ignição e programação de sistemas imobilizadores.
                  </p>
                  <p className="text-gray-400 text-base leading-relaxed mt-4">
                    Em casos como controle do carro que não funciona ou falhas no alarme, realizamos diagnóstico preciso, incluindo troca de bateria ou nova codificação de chave automotiva.
                  </p>
                </div>

                {/* Premium Line */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-4">
                    <h3 className="text-2xl font-black italic uppercase text-brand-orange leading-none tracking-tighter">LINHA PREMIUM</h3>
                    <div className="h-0.5 w-full bg-brand-orange/20 mt-3" />
                  </div>
                  <div className="md:col-span-8 text-gray-400 text-sm leading-relaxed font-medium">
                    Atendimento especializado para veículos de alto padrão, incluindo serviços como cópia de chave codificada, troca de bateria, programação e recuperação de sistemas digitais. Trabalhamos com modelos das principais montadoras premium, oferecendo soluções completas para falhas de reconhecimento, abertura e funcionamento da chave.
                  </div>
                </div>

                {/* GM & Ford */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-4">
                    <h3 className="text-2xl font-black italic uppercase text-white leading-none tracking-tighter">CHEVROLET & FORD</h3>
                    <div className="h-0.5 w-full bg-white/20 mt-3" />
                  </div>
                  <div className="md:col-span-8 text-gray-400 text-sm leading-relaxed font-medium">
                    Soluções para problemas comuns como controle que parou de funcionar, chave presencial com defeito e falhas no sistema de travamento. Realizamos cópia de chave, programação de controle, troca de carcaça e manutenção completa de chaves automotivas.
                  </div>
                </div>

                {/* Fiat/VW/Renault/Jeep */}
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-4">
                    <h3 className="text-2xl font-black italic uppercase text-white leading-none tracking-tighter">FIAT, VW, RENAULT & JEEP</h3>
                    <div className="h-0.5 w-full bg-white/20 mt-3" />
                  </div>
                  <div className="md:col-span-8 text-gray-400 text-sm leading-relaxed font-medium">
                    Atendimento complete para chave codificada, chave canivete e chave presencial. Resolvemos situações como chave que não abre o veículo, falhas no controle remoto e problemas na ignição, com serviço rápido e eficiente.
                  </div>
                </div>

                {/* Tech Services 24h */}
                <div className="bg-brand-slate/40 border border-white/5 rounded-3xl p-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-brand-orange font-black text-sm uppercase mb-4 tracking-widest italic">CHAVE PRESENCIAL</h4>
                    <p className="text-gray-400 text-xs font-bold leading-relaxed uppercase">Programação para sistemas com partida por botão (Start/Stop)</p>
                  </div>
                  <div>
                    <h4 className="text-brand-orange font-black text-sm uppercase mb-4 tracking-widest italic">CHAVE CANIVETE</h4>
                    <p className="text-gray-400 text-xs font-bold leading-relaxed uppercase">Troca de carcaça e montagem completa</p>
                  </div>
                  <div>
                    <h4 className="text-brand-orange font-black text-sm uppercase mb-4 tracking-widest italic">EMERGÊNCIA</h4>
                    <p className="text-gray-400 text-xs font-bold leading-relaxed uppercase">Abertura de veículos e atendimento para perda total de chave</p>
                  </div>
                  <div>
                    <h4 className="text-brand-orange font-black text-sm uppercase mb-4 tracking-widest italic">MANUTENÇÃO</h4>
                    <p className="text-gray-400 text-xs font-bold leading-relaxed uppercase">Troca de bateria, reparo de ignição e correção de falhas na chave</p>
                  </div>
                </div>
              </div>

              <div className="mt-20 pt-10 border-t border-white/5">
                <p className="text-gray-500 text-sm font-black italic uppercase leading-relaxed tracking-tight">
                  Nosso objetivo é oferecer solução rápida, segura e com excelente custo-benefício em chave codificada. Atendemos desde veículos leves até caminhões, sempre com tecnologia e agilidade.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AutomotivePage;

