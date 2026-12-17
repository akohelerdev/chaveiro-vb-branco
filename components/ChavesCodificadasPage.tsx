
import React, { useRef, useState, useEffect } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { 
  Phone, ShieldCheck, Car, Wrench, 
  Check, Key, Zap, ChevronRight, MessageCircle, Clock, MapPin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COMPANY_INFO, getOptimizedImageUrl } from '../data';
import Testimonials from './Testimonials';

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
          x: { repeat: Infinity, repeatType: "loop", duration: 30, ease: "linear" }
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

const ChavesCodificadasPage: React.FC = () => {
  const navigate = useNavigate();
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Olá, preciso de um serviço de Chave Codificada urgente.")}`;
  const phoneLink = `tel:+55${COMPANY_INFO.phone.replace(/\D/g, '')}`;
  
  const bgImage = getOptimizedImageUrl("https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Galeria%20Fotos%20/Screenshot_fdgf.jpg", 800, 50);

  const gallery1 = [
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_6_u6kizr.jpg?updatedAt=1766058352413",
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_2_ufkl7f.jpg?updatedAt=1766058352519",
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/IMG-20251101-WA0071_jp9vxa.jpg?updatedAt=1766058352566",
  ];

  const gallery2 = [
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_3_cffhih.jpg?updatedAt=1766058351964",
    "https://ik.imagekit.io/o1v8cg3qj/Chaveiros/Servi%C3%A7os/Screenshot_1_fkmxan.jpg?updatedAt=1766058352296",
  ];

  const reviews = [
    { id: 1, name: "Rodrigo Albuquerque", location: "São Paulo, SP", rating: 5, image: "", count: 8, time: "1 semana atrás", text: "Codificaram a chave da minha Audi A4 que estava com falha no transponder. Serviço de concessionária por um preço muito mais acessível.", reply: "Obrigado Rodrigo! Especialidade em linha Premium é com a gente.", replyTime: "1 semana atrás" },
    { id: 2, name: "Carolina Valente", location: "Santo Amaro, SP", rating: 5, image: "", count: 4, time: "2 semanas atrás", text: "Perdi todas as chaves do meu Jeep Renegade. O técnico veio até minha garagem, resetou o sistema e me entregou duas chaves novas funcionando perfeitamente.", reply: "Obrigado Carolina! Recuperação de chaves em perda total é um de nossos diferenciais.", replyTime: "2 semanas atrás" },
    { id: 3, name: "Sérgio Lima", location: "Alphaville, SP", rating: 5, image: "", count: 15, time: "3 semanas atrás", text: "Excelente suporte para a linha Mercedes. Programaram o chip novo em menos de 40 minutos. Profissionais que realmente entendem de eletrônica embarcada.", reply: "Obrigado Sérgio! Investimos pesado em tecnologia para atender marcas de luxo.", replyTime: "3 semanas atrás" },
    { id: 4, name: "Vanessa Martins", location: "Vila Mariana, SP", rating: 5, image: "", count: 6, time: "1 mês atrás", text: "Minha chave parou de ser reconhecida do nada. Resetaram os módulos e sincronizaram novamente. Salvou minha viagem de final de semana!", reply: "Obrigado Vanessa! Ficamos felizes em garantir que sua viagem ocorresse sem problemas.", replyTime: "1 mês atrás" },
    { id: 5, name: "Paulo Henrique", location: "Santana, SP", rating: 5, image: "", count: 12, time: "2 meses atrás", text: "Rapidez incrível. Codificação da chave reserva da minha Hilux feita com precisão milimétrica. Equipamento de ponta.", reply: "Obrigado Paulo! A precisão é fundamental em sistemas Toyota.", replyTime: "2 meses atrás" }
  ];

  const faqItems = [
    { q: "O que é uma chave codificada?", a: "É uma chave que possui um chip eletrônico (transponder) que se comunica com o computador do carro." },
    { q: "Como funciona a codificação da chave automotiva?", a: "Utilizamos equipamentos de última geração e estrutura especializada para programar o chip transponder e o telecomando com alta precisão para veículos nacionais e importados em São Paulo." },
    { q: "Preciso levar o carro até a concessionária?", a: "Não. Somos um chaveiro especializado independente com estrutura completa para confeccionar e codificar chaves automotivas com excelente custo-benefício." },
    { q: "É possível codificar se perdi todas?", a: "Sim, resetamos o sistema do carro e programamos novas chaves do zero." }
  ];

  const brands = ["BMW", "MERCEDES", "AUDI", "PORSCHE", "VOLVO", "JEEP", "JAGUAR", "LAND ROVER", "RENAULT", "TOYOTA", "HONDA", "HYUNDAI", "CHEVROLET", "VOLKSWAGEN", "FIAT", "FORD", "MITSUBISHI", "NISSAN", "PEUGEOT", "CITROËN", "KIA", "CHERY", "BYD", "HAVAL", "ENTRE OUTRAS"];

  return (
    <div className="bg-[#050A15] text-white font-sans selection:bg-brand-orange selection:text-brand-slate">
      {/* HERO SECTION */}
      <section 
        className="relative pt-32 pb-40 px-4 md:px-8 lg:pt-44 bg-brand-slate overflow-hidden"
        style={{ backgroundImage: `url("${bgImage}")`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      >
        <div className="absolute inset-0 z-0 bg-brand-slate/85" />
        <div className="relative z-10 max-w-7xl mx-auto text-center md:text-left">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="inline-flex items-center gap-2 bg-brand-orange text-brand-slate text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-sm mb-6 mx-auto md:mx-0">
              <Zap className="w-3 h-3 fill-current" /> EXPERIÊNCIA CHAVES AUTOMOTIVAS
            </div>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-black italic leading-[0.85] mb-6 uppercase tracking-tighter text-white">
              CHAVES <br /> <span className="text-brand-orange">CODIFICADAS</span>
            </h1>
            <div className="w-24 h-1 bg-brand-orange mb-6 mx-auto md:mx-0" />
            <p className="text-gray-200 text-lg md:text-xl font-medium max-w-xl leading-relaxed mb-8 mx-auto md:mx-0 uppercase italic font-bold">
              Especialistas em chaves codificadas. <br /> Eletrônica embarcada de alta precisão.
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
          <div className="lg:col-span-8 space-y-8">
            <div className="bg-[#0F172A] border border-white/10 rounded-[2.5rem] p-8 md:p-12 shadow-xl backdrop-blur-sm relative overflow-hidden">
              <div className="relative z-10">
                <div className="mb-8">
                  <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-[0.9] text-white">TECNOLOGIA &</h2>
                  <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-[0.9] text-brand-orange mb-3">ELETRÔNICA</h2>
                  <p className="text-lg md:text-2xl font-medium uppercase tracking-[0.1em] text-gray-400">EMBARCADA DE PONTA</p>
                </div>
                <p className="text-gray-300 mb-10 text-lg font-medium leading-relaxed max-w-2xl">
                  Programação avançada de transponders e módulos. Recuperamos chaves mesmo em situações de perda total de todas as chaves do veículo.
                </p>
                <div className="mb-12">
                  <a href={whatsappLink} data-whatsapp={whatsappLink} className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-2xl font-black text-lg shadow-[0_8px_20px_rgba(37,211,102,0.2)] hover:scale-[1.02] transition-all">
                    <MessageCircle className="w-6 h-6 fill-current" /> Chamar no WhatsApp Agora
                  </a>
                </div>
              </div>
              <GalleryCarousel images={gallery1} />
            </div>

            <div className="bg-[#0F172A]/80 border border-white/10 rounded-[3rem] p-8 md:p-12 shadow-xl relative overflow-hidden group">
              <div className="flex gap-4 mb-10 items-start relative z-10">
                <Zap className="w-8 h-8 text-brand-orange flex-shrink-0 mt-1" />
                <h2 className="text-2xl md:text-4xl font-black text-gray-100 uppercase italic leading-tight">SERVIÇOS DE CODIFICAÇÃO:</h2>
              </div>
              <div className="grid grid-cols-1 gap-y-5 mb-12 relative z-10">
                {["CODIFICAÇÃO DE TRANSPONDER", "PROGRAMAÇÃO DE TELECOMANDO", "RESET DE IMOBILIZADOR", "RECUPERAÇÃO DE SENHAS (PIN CODE)", "PERDA TOTAL DE CHAVES", "CÓPIA PREVENTIVA CHIPADA"].map((item, i) => (
                  <div key={i} className="flex items-center gap-4">
                    <div className="w-6 h-6 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0"><Check className="w-4 h-4 text-brand-slate stroke-[4px]" /></div>
                    <span className="font-black text-sm md:text-base text-gray-200 uppercase italic tracking-tight">{item}</span>
                  </div>
                ))}
              </div>
              <a href={whatsappLink} data-whatsapp={whatsappLink} className="flex items-center justify-center gap-3 bg-[#25D366] text-white w-full py-5 rounded-3xl font-black text-lg shadow-[0_8px_20px_rgba(37,211,102,0.2)] hover:scale-[1.01] transition-all relative z-10">
                <MessageCircle className="w-6 h-6 fill-current" /> Chamar no WhatsApp Agora
              </a>
            </div>

            <Testimonials isDark={true} data={reviews} />

            <div className="bg-white rounded-[2.5rem] p-10 md:p-16 text-center text-brand-slate shadow-xl">
              <h2 className="text-4xl md:text-6xl font-black uppercase italic mb-2 leading-none">EQUIPAMENTO <br /> DE PONTA</h2>
              <p className="text-brand-blue font-bold text-[10px] uppercase tracking-[0.4em] mb-12">TECNOLOGIA OEM PARA TODAS AS MARCAS</p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-10 gap-x-6">
                {brands.map((brand, i) => (<div key={i} className="font-black text-xl uppercase tracking-tighter">{brand}</div>))}
              </div>
            </div>
            <GalleryCarousel images={gallery2} />
          </div>

          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <div className="bg-[#0F172A] border border-white/10 rounded-[2.5rem] p-10 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
              <div className="mb-8 text-center md:text-left">
                <span className="text-brand-orange font-black text-[10px] uppercase tracking-[0.3em] block mb-2">Atendimento Imediato</span>
                <h3 className="text-3xl font-black uppercase italic leading-none text-white">CHAVE PAROU <br /> DE FUNCIONAR?</h3>
              </div>
              <div className="space-y-4">
                <a href={whatsappLink} data-whatsapp={whatsappLink} className="flex items-center justify-center gap-3 bg-[#25D366] text-white w-full py-6 rounded-2xl font-black text-lg uppercase italic shadow-lg hover:bg-green-600 transition-all">
                  <MessageCircle className="w-6 h-6 fill-white" /> CHAMAR WHATSAPP
                </a>
                <a href={phoneLink} className="flex items-center justify-center gap-4 bg-white/5 border border-white/10 text-white w-full py-6 rounded-2xl font-black text-xl hover:bg-white/10 transition-all">
                  <Phone className="w-5 h-5 text-brand-orange fill-brand-orange" /> {COMPANY_INFO.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMERGENCY SECTION */}
      <section className="relative w-full overflow-hidden min-h-[750px] flex py-16 px-4 md:px-16">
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

      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-white/5 border border-white/5 rounded-[3rem] p-10 md:p-16">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             {[{ label: "SCANNERS OEM", icon: Zap }, { label: "GARANTIA TOTAL", icon: ShieldCheck }, { title: "SUPORTE 24H", icon: Clock }, { label: "CHIP ORIGINAL", icon: Key }].map((feat, i) => (
               <div key={i} className="flex flex-col items-center gap-4 text-center">
                  <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center text-brand-orange border border-white/5">
                    {feat.icon && <feat.icon className="w-8 h-8" />}
                  </div>
                  <span className="font-black uppercase text-[10px] tracking-widest text-gray-400">{feat.label || feat.title}</span>
               </div>
             ))}
          </div>
        </div>
      </section>

      <section className="py-12 px-4 max-w-7xl mx-auto flex flex-wrap gap-4 justify-center border-t border-white/5">
          <button 
            onClick={() => navigate('/automotivo')} 
            className="bg-brand-orange text-brand-slate px-8 py-4 rounded-2xl font-black text-sm uppercase italic flex items-center gap-2 hover:scale-105 transition-all shadow-xl shadow-orange-500/20"
          >
            VOLTAR AUTOMOTIVO <ChevronRight className="w-4 h-4" />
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
      </section>

      <section className="py-24 px-4 max-w-3xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-black italic uppercase text-white mb-12">DÚVIDAS <span className="text-brand-orange">CODIFICAÇÃO</span></h2>
        <div className="space-y-4">
          {faqItems.map((item, i) => (
            <div key={i} className="bg-[#0F172A] border border-white/10 rounded-2xl p-6">
              <h3 className="text-brand-orange font-black uppercase italic mb-3">{item.q}</h3>
              <p className="text-gray-400 text-sm font-medium leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ChavesCodificadasPage;
