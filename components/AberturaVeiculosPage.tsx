
import React, { useRef, useState, useEffect } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { 
  Phone, ShieldCheck, Car, Wrench, 
  Check, Key, Zap, ChevronRight, Clock, MapPin
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { COMPANY_INFO, getOptimizedImageUrl } from '../data';
import { Testimonial } from '../types';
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
    <div className="overflow-hidden relative w-full cursor-grab active:cursor-grabbing">
      <motion.div 
        animate={hasInteracted ? undefined : controls}
        drag="x"
        dragConstraints={{ right: 0, left: -(images.length * 320 - 400) }}
        onDragStart={handleInteraction}
        onPointerDown={handleInteraction}
        className="flex gap-4 w-max py-4"
      >
        {images.map((img, i) => (
          <div key={i} className="w-64 md:w-80 aspect-[4/3] overflow-hidden flex-shrink-0 border border-white/10 shadow-md select-none">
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

const AberturaVeiculosPage: React.FC = () => {
  const navigate = useNavigate();
  // Reforço para scroll ao topo no mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Olá, preciso de um serviço de Abertura de Veículos urgente.")}`;
  const phoneLink = `tel:+55${COMPANY_INFO.phone.replace(/\D/g, '')}`;
  
  const bgImage = getOptimizedImageUrl("https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/trancado%20para%20fora%201.jpg?updatedAt=1787141353377", 800, 50);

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

  const aberturaTestimonials: Testimonial[] = [
    {
      id: 1,
      name: "Mariana Souza",
      location: "Pinheiros, SP",
      text: "Um desespero total: a porta fechou com o carro ligado e meu filho bebê ficou preso dentro. O técnico chegou em 15 minutos e abriu em segundos sem um arranhão. Eternamente grata!",
      rating: 5,
      image: ""
    },
    {
      id: 2,
      name: "Ricardo Mendes",
      location: "Moema, SP",
      text: "Fui colocar as compras no porta-malas e acabei esquecendo a chave lá dentro e fechando. Pensei que ia perder a tarde toda, mas o atendimento foi super rápido e eficiente.",
      rating: 5,
      image: ""
    },
    {
      id: 3,
      name: "Carla Ferreira",
      location: "Itaim Bibi, SP",
      text: "Perdi a chave do carro no meio de um temporal saindo do trabalho. Estava ensopada e desesperada. O chaveiro me socorreu rápido, abriu o carro e ainda me ajudou com a chave reserva. Nota 10!",
      rating: 5,
      image: ""
    },
    {
      id: 4,
      name: "Bruno Oliveira",
      location: "Morumbi, SP",
      text: "Chave quebrou dentro da fechadura bem na hora de ir trabalhar. O técnico foi muito profissional, retirou o pedaço e abriu o veículo sem danificar nada. Recomendo muito!",
      rating: 5,
      image: ""
    }
  ];

  return (
    <div className="bg-[#050A15] text-white font-sans selection:bg-brand-orange selection:text-brand-slate">
      {/* HERO SECTION */}
      <section 
        className="relative pt-32 pb-6 md:pb-8 lg:pt-44 px-4 md:px-8 bg-brand-slate overflow-hidden min-h-screen flex flex-col"
        style={{
          backgroundImage: `url("${bgImage}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 z-0 bg-black/50" />

        <div className="relative z-10 max-w-7xl mx-auto w-full mb-auto">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-4xl"
          >
            <div className="inline-flex items-center gap-2 bg-brand-orange text-brand-slate text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-sm mb-6 mx-auto md:mx-0">
              <Zap className="w-3 h-3 fill-current" /> EXPERIÊNCIA CHAVES AUTOMOTIVAS
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-[80px] font-black italic leading-[0.9] mb-3 uppercase tracking-tighter text-white">
              FICOU TRANCADO <br />
              <span className="text-brand-orange">PARA FORA?</span>
            </h1>
            
            <h2 className="text-white text-base md:text-2xl font-black mb-8 italic uppercase tracking-tight">
              Chaveiro Abertura de Carro
            </h2>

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
          </motion.div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto w-full mb-6">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="max-w-4xl"
          >
            <div className="flex flex-col gap-2 mb-8">
              {[
                "🔓 Sem danificar",
                "⚡ Chegada rápida",
                "🧑‍🔧 Técnico Identificado"
              ].map((text, i) => (
                <div key={i} className="inline-flex items-center gap-2 bg-black/80 backdrop-blur-md border border-white/10 px-4 py-2 rounded-full w-fit">
                  <span className="text-white font-black text-[10px] md:text-sm uppercase tracking-widest">{text}</span>
                </div>
              ))}
            </div>

            <a 
              href={whatsappLink}
              data-whatsapp={whatsappLink}
              className="bg-[#22C55E] text-white px-6 md:px-8 py-4 md:py-5 rounded-full font-black text-base md:text-2xl uppercase italic flex items-center justify-between gap-6 hover:scale-[1.02] transition-all shadow-2xl shadow-green-500/40 w-full md:w-fit group"
            >
              <div className="flex items-center gap-4">
                <WhatsAppIcon className="w-6 h-6 md:w-10 md:h-10 fill-current" />
                <div className="text-left leading-tight">
                  <span className="block text-[10px] md:text-sm opacity-90 not-italic font-bold tracking-tight">CHAMAR NO</span>
                  <span>WHATSAPP</span>
                </div>
              </div>
              <ChevronRight className="w-6 h-6 md:w-10 md:h-10 transition-transform group-hover:translate-x-3" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* MAIN GRID - REMOVED CONTAINER BOXES AND JOINED SECTIONS */}
      <section className="relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 items-start">
          
          {/* LEFT COLUMN */}
          <div className="lg:col-span-8 space-y-0">
            
            <div className="relative overflow-hidden pt-16 pb-0 px-4 md:px-12">
              <div className="max-w-4xl mx-auto relative z-10 mb-12">
                <div className="mb-8">
                  <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-[0.9] text-white">
                    TRANCOU A CHAVE
                  </h2>
                  <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-[0.9] text-brand-orange mb-3">
                    DENTRO DO CARRO?
                  </h2>
                  <p className="text-lg md:text-2xl font-medium uppercase tracking-[0.1em] text-gray-400">
                    ABERTURA PROFISSIONAL EM SÃO PAULO
                  </p>
                </div>
                
                <p className="text-gray-300 mb-10 text-lg font-medium leading-relaxed max-w-2xl">
                  Não perca tempo tentando resolver sozinho. Chave esquecida no porta-malas ou carro trancado com a chave dentro? Solicite uma abertura profissional agora mesmo.
                </p>

                <div className="mb-0">
                  <a 
                    href={whatsappLink}
                    data-whatsapp={whatsappLink}
                    className="inline-flex items-center justify-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-full font-black text-lg shadow-[0_8px_20px_rgba(37,211,102,0.2)] hover:scale-[1.02] transition-all"
                  >
                    <WhatsAppIcon className="w-6 h-6 fill-current" />
                    Solicitar Abertura Agora
                  </a>
                </div>
              </div>
              
              <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden">
                <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-[#050A15]" />
                <img 
                  src={getOptimizedImageUrl("https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/trancado%20para%20fora%202.jpg?updatedAt=1787144840960", 1600, 70)} 
                  alt="Serviço de abertura de carro emergencial" 
                  className="w-full h-auto object-cover max-h-[600px]"
                />
              </div>
            </div>

            {/* BENEFÍCIOS SECTION */}
            <div className="relative overflow-visible py-20 px-4 md:px-12 bg-white/[0.02]">
              <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                    <div className="flex gap-4 mb-6 items-start">
                      <Zap className="w-8 h-8 text-brand-orange flex-shrink-0 mt-1" />
                      <h2 className="text-2xl md:text-4xl font-black text-gray-100 uppercase italic leading-tight">
                        POR QUE CHAMAR UM ESPECIALISTA?
                      </h2>
                    </div>
                    
                    <div className="space-y-6 mb-10">
                      <div className="flex items-start gap-4">
                        <div className="w-6 h-6 bg-brand-orange flex items-center justify-center flex-shrink-0 mt-1">
                          <Check className="w-4 h-4 text-brand-slate stroke-[4px]" />
                        </div>
                        <div>
                          <h3 className="text-brand-orange font-black text-sm uppercase italic mb-1">Abertura profissional</h3>
                          <p className="text-gray-300 text-xs font-medium uppercase">Abertura realizada por técnico especializado utilizando métodos adequados para cada veículo.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-6 h-6 bg-brand-orange flex items-center justify-center flex-shrink-0 mt-1">
                          <Check className="w-4 h-4 text-brand-slate stroke-[4px]" />
                        </div>
                        <div>
                          <h3 className="text-brand-orange font-black text-sm uppercase italic mb-1">Abertura Sem Danos</h3>
                          <p className="text-gray-300 text-xs font-medium uppercase">Priorizamos métodos apropriados para realizar a abertura sem causar danos ao seu veículo.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-6 h-6 bg-brand-orange flex items-center justify-center flex-shrink-0 mt-1">
                          <Check className="w-4 h-4 text-brand-slate stroke-[4px]" />
                        </div>
                        <div>
                          <h3 className="text-brand-orange font-black text-sm uppercase italic mb-1">Atendimento Emergencial</h3>
                          <p className="text-gray-300 text-xs font-medium uppercase">Foco total em situações onde o cliente precisa recuperar o acesso ao veículo rapidamente.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-6 h-6 bg-brand-orange flex items-center justify-center flex-shrink-0 mt-1">
                          <Check className="w-4 h-4 text-brand-slate stroke-[4px]" />
                        </div>
                        <div>
                          <h3 className="text-brand-orange font-black text-sm uppercase italic mb-1">Diferentes Modelos</h3>
                          <p className="text-gray-300 text-xs font-medium uppercase">Experiência com diferentes modelos e tipos de veículos, nacionais e importados.</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-4">
                        <div className="w-6 h-6 bg-brand-orange flex items-center justify-center flex-shrink-0 mt-1">
                          <Check className="w-4 h-4 text-brand-slate stroke-[4px]" />
                        </div>
                        <div>
                          <h3 className="text-brand-orange font-black text-sm uppercase italic mb-1">Segurança Total</h3>
                          <p className="text-gray-300 text-xs font-medium uppercase">Transmitimos profissionalismo, identificação do técnico e atendimento 100% seguro.</p>
                        </div>
                      </div>
                    </div>

                    <a 
                      href={whatsappLink}
                      data-whatsapp={whatsappLink}
                      className="flex items-center justify-center gap-3 bg-[#25D366] text-white w-full py-5 rounded-full font-black text-lg shadow-[0_8px_20px_rgba(37,211,102,0.2)] hover:scale-[1.01] transition-all"
                    >
                      <WhatsAppIcon className="w-6 h-6 fill-current" />
                      Solicitar Abertura de Emergência
                    </a>
                  </div>
                </div>
              </div>
              <div className="w-screen relative left-1/2 right-1/2 -ml-[50vw] -mr-[50vw] overflow-hidden mt-0">
                <div className="absolute inset-0 z-10 bg-gradient-to-b from-transparent via-transparent to-[#050A15]" />
                <img 
                  src={getOptimizedImageUrl("https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/abertura%20sem%20danos.jpg?updatedAt=1787141482003", 1600, 70)} 
                  alt="Técnico abrindo carro sem danos" 
                  className="w-full h-auto object-cover max-h-[600px]"
                />
              </div>
            </div>

            {/* CHECKLIST SECTION (ADAPTED) */}
            <div className="relative overflow-hidden py-16 px-4 md:px-12">
              <div className="max-w-4xl mx-auto">
                <div className="flex gap-4 mb-10 items-start relative z-10">
                  <Zap className="w-8 h-8 text-brand-orange flex-shrink-0 mt-1" />
                  <h2 className="text-2xl md:text-4xl font-black text-gray-100 uppercase italic leading-tight">
                    ESPECIALISTAS EM ABERTURA DE:
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-y-5 gap-x-8 mb-12 relative z-10">
                  {[
                    "CARROS COM CHAVE NO CONTATO",
                    "CHAVE TRANCADA NO PORTA-MALAS",
                    "ABERTURA DE PORTAS DE VEÍCULOS",
                    "VEÍCULOS LEVES E UTILITÁRIOS",
                    "CARROS NACIONAIS E IMPORTADOS",
                    "ABERTURA TÉCNICA EM EMERGÊNCIAS",
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-6 h-6 bg-brand-orange flex items-center justify-center flex-shrink-0">
                        <Check className="w-4 h-4 text-brand-slate stroke-[4px]" />
                      </div>
                      <span className="font-black text-sm md:text-base text-gray-200 uppercase italic tracking-tight">{item}</span>
                    </div>
                  ))}
                </div>

                <a 
                  href={whatsappLink}
                  data-whatsapp={whatsappLink}
                  className="flex items-center justify-center gap-3 bg-[#25D366] text-white w-full py-5 rounded-full font-black text-lg shadow-[0_8px_20px_rgba(37,211,102,0.2)] hover:scale-[1.01] transition-all relative z-10"
                >
                  <WhatsAppIcon className="w-6 h-6 fill-current" />
                  Abrir Veículo Agora
                </a>
              </div>
            </div>

            <Testimonials isDark={true} data={aberturaTestimonials} />

            <div className="py-16 px-4 md:px-12 text-center text-white">
              <h2 className="text-4xl md:text-6xl font-black uppercase italic mb-2 leading-none">
                ATENDEMOS TODAS <br /> AS MARCAS
              </h2>
              <p className="text-brand-orange font-bold text-[10px] uppercase tracking-[0.4em] mb-12">
                ESPECIALISTAS EM ABERTURA DE VEÍCULOS NACIONAIS E IMPORTADOS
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

          <div className="lg:col-span-4 lg:sticky lg:top-32 p-4 md:p-8 space-y-6">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-[#0F172A] border border-white/10 p-10 shadow-2xl"
            >
              <div className="mb-8 text-center md:text-left">
                <span className="text-brand-orange font-black text-[10px] uppercase tracking-[0.3em] block mb-2">Plantão de Emergência</span>
                <h3 className="text-3xl font-black uppercase italic leading-none text-white">PRECISA ABRIR <br /> SEU CARRO AGORA?</h3>
              </div>

              <div className="space-y-4">
                <a 
                  href={whatsappLink}
                  data-whatsapp={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-3 bg-[#25D366] text-white w-full py-6 rounded-full font-black text-lg uppercase italic shadow-lg hover:bg-green-600 transition-all"
                >
                  <WhatsAppIcon className="w-6 h-6 fill-white" />
                  SOLICITAR ABERTURA
                </a>

                <div className="text-center py-4">
                  <span className="text-gray-500 font-bold text-[10px] uppercase tracking-widest italic">OU LIGUE PARA NÓS</span>
                </div>

                <a 
                  href={phoneLink}
                  className="flex items-center justify-center gap-4 bg-white/5 border border-white/10 text-white w-full py-6 font-black text-xl hover:bg-white/10 transition-all"
                >
                  <Phone className="w-5 h-5 text-brand-orange fill-brand-orange" />
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </motion.div>

            <a 
              href={whatsappLink}
              data-whatsapp={whatsappLink}
              className="flex flex-col items-center justify-center gap-1 bg-brand-orange text-brand-slate w-full py-8 rounded-full font-black text-2xl uppercase italic shadow-xl hover:bg-brand-orange/90 transition-all text-center leading-tight"
            >
              <WhatsAppIcon className="w-8 h-8 fill-brand-slate mb-1" />
              SOCORRO ABERTURA 24H
            </a>
          </div>
        </div>
      </section>

      {/* FOOTER INFO - JOINED */}
      <section className="py-20 px-4 md:px-8 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
             {[
               { label: "CONFIANÇA TOTAL", icon: ShieldCheck },
               { label: "NACIONAIS & IMPORTADOS", icon: Car },
               { label: "ABERTURA TÉCNICA", icon: Wrench },
               { label: "CHEGADA RÁPIDA", icon: Clock },
             ].map((feat, i) => (
               <div key={i} className="flex flex-col items-center gap-4 text-center">
                  <div className="w-16 h-16 bg-white/5 flex items-center justify-center text-brand-orange border border-white/5">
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
          <div className="py-16 px-4 md:px-12">
            <div className="mb-12">
              <h2 className="text-4xl md:text-6xl font-black italic uppercase leading-[0.9] text-white">
                DÚVIDAS SOBRE <br />
                <span className="text-brand-orange">ABERTURA DE VEÍCULOS</span>
              </h2>
              <div className="w-16 h-1 bg-brand-orange mt-4" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {[
                {
                  q: "Vocês fazem abertura de carro trancado?",
                  a: "Sim. Realizamos a abertura técnica de carros e veículos de todas as marcas, com atendimento emergencial 24h em São Paulo."
                },
                {
                  q: "A chave ficou dentro do carro. É possível abrir?",
                  a: "Com certeza. Utilizamos ferramentas e técnicas profissionais para abrir a porta do veículo e recuperar sua chave sem causar danos."
                },
                {
                  q: "A abertura de veículos é feita sem danificar?",
                  a: "Sim, priorizamos métodos de abertura não destrutivos que preservam a integridade da porta, travas e pintura do seu veículo."
                },
                {
                  q: "Atendem casos de chave no porta-malas?",
                  a: "Sim, realizamos a abertura de porta-malas e do habitáculo para que você recupere o acesso total ao seu carro trancado."
                },
                {
                  q: "Vocês atendem em toda São Paulo?",
                  a: "Sim. Temos unidades móveis prontas para atendimento rápido em diversas regiões de São Paulo, garantindo agilidade no socorro."
                },
                {
                  q: "Quanto tempo demora para chegar?",
                  a: "Nossa equipe está sempre de prontidão com unidades móveis estrategicamente posicionadas para garantir uma chegada o mais rápido possível. Entre em contato agora para verificar a disponibilidade imediata para sua localização."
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

          {/* Technical Knowledge Section */}
          <div className="py-16 px-4 md:px-12 border-t border-white/5">
            <div className="max-w-4xl">
              <div className="mb-16">
                <span className="text-brand-orange font-black text-[10px] uppercase tracking-[0.4em] block mb-4">Socorro Emergencial</span>
                <h2 className="text-4xl md:text-7xl font-black italic uppercase leading-[0.85] text-white tracking-tighter">
                  CHAVEIRO PARA <br />
                  ABRIR CARRO
                </h2>
                <p className="text-brand-blue font-bold text-xs uppercase tracking-[0.2em] mt-4">
                  Especialistas em Abertura de Veículos em São Paulo
                </p>
              </div>

              <div className="space-y-16">
                <div className="prose prose-invert max-w-none text-left">
                  <p className="text-gray-300 text-lg leading-relaxed font-medium">
                    Se você se encontra com o carro trancado e a chave dentro, nossa equipe de chaveiro para abrir carro está pronta para ajudar. Realizamos a abertura de veículos nacionais e importados com técnica e rapidez, garantindo que você recupere o acesso sem dores de cabeça.
                  </p>
                  <p className="text-gray-400 text-base leading-relaxed mt-4">
                    Atendemos situações de chave esquecida dentro do carro, chave trancada no porta-malas ou perda de acesso total ao veículo em qualquer ponto de São Paulo.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-4">
                    <h3 className="text-2xl font-black italic uppercase text-brand-orange leading-none tracking-tighter">ABERTURA TÉCNICA</h3>
                    <div className="h-0.5 w-full bg-brand-orange/20 mt-3" />
                  </div>
                  <div className="md:col-span-8 text-gray-400 text-sm leading-relaxed font-medium">
                    Utilizamos gazuas e ferramentas específicas de chaveiro abertura veículo para garantir uma abertura limpa. Seja para abrir porta de carro convencional ou veículos com sistemas de travamento complexos, nossa experiência garante o melhor resultado.
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                  <div className="md:col-span-4">
                    <h3 className="text-2xl font-black italic uppercase text-white leading-none tracking-tighter">CARRO TRANCADO?</h3>
                    <div className="h-0.5 w-full bg-white/20 mt-3" />
                  </div>
                  <div className="md:col-span-8 text-gray-400 text-sm leading-relaxed font-medium">
                    Não tente abrir o carro sozinho utilizando métodos improvisados que podem riscar a pintura ou danificar o mecanismo da porta. Chame um chaveiro abrir carro profissional para uma solução segura e econômica.
                  </div>
                </div>

                <div className="bg-brand-slate/40 border border-white/5 p-8 grid grid-cols-1 sm:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-brand-orange font-black text-sm uppercase mb-4 tracking-widest italic">ABERTURA 24H</h4>
                    <p className="text-gray-400 text-xs font-bold leading-relaxed uppercase">Socorro para veículos trancados em qualquer horário</p>
                  </div>
                  <div>
                    <h4 className="text-brand-orange font-black text-sm uppercase mb-4 tracking-widest italic">SEM ARROMBAMENTO</h4>
                    <p className="text-gray-400 text-xs font-bold leading-relaxed uppercase">Técnicas que preservam o patrimônio do cliente</p>
                  </div>
                  <div>
                    <h4 className="text-brand-orange font-black text-sm uppercase mb-4 tracking-widest italic">TODOS OS MODELOS</h4>
                    <p className="text-gray-400 text-xs font-bold leading-relaxed uppercase">Capacidade técnica para abrir porta de veículos leves e utilitários</p>
                  </div>
                  <div>
                    <h4 className="text-brand-orange font-black text-sm uppercase mb-4 tracking-widest italic">SÃO PAULO</h4>
                    <p className="text-gray-400 text-xs font-bold leading-relaxed uppercase">Cobertura ágil para diversas regiões da capital</p>
                  </div>
                </div>
              </div>

              <div className="mt-20 pt-10 border-t border-white/5">
                <p className="text-gray-500 text-sm font-black italic uppercase leading-relaxed tracking-tight">
                  Conte com o Chaveiro Abertura de Veículos para resolver seu problema de carro trancado com a chave dentro. Profissionalismo, rapidez e o melhor atendimento de São Paulo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AberturaVeiculosPage;
