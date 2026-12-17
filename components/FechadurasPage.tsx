
import React, { useRef, useState, useEffect } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { 
  Phone, ShieldCheck, Wrench, 
  Check, Key, Zap, ChevronRight, Clock, MapPin, MessageCircle, Lock, Cpu, Star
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
              alt={`Instalação de Fechadura ${i}`} 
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

const FechadurasPage: React.FC = () => {
  const navigate = useNavigate();
  
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const whatsappLink = `https://wa.me/${COMPANY_INFO.whatsapp}?text=${encodeURIComponent("Olá, preciso de um serviço de Instalação de Fechadura urgente.")}`;
  const phoneLink = `tel:+55${COMPANY_INFO.phone.replace(/\D/g, '')}`;
  
  const heroBg = "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20GS/Fechaduras/WhatsApp%20Image%202026-07-07%20at%2013.20.28.jpg";

  const galleryImages = [
    "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20GS/Fechaduras/WhatsApp%20Image%202026-07-07%20at%2013.12.15.jpg",
    "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20GS/Fechaduras/WhatsApp%20Image%202026-07-07%20at%2013.11.04%20(1).jpg",
    "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20GS/Fechaduras/WhatsApp%20Image%202026-07-07%20at%2013.12.00.jpg",
    "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20GS/Fechaduras/WhatsApp%20Image%202026-07-07%20at%2013.12.15%20(1).jpg",
    "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20GS/Fechaduras/WhatsApp%20Image%202026-07-07%20at%2013.12.00%20(1).jpg",
    "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20GS/Fechaduras/WhatsApp%20Image%202026-07-07%20at%2013.12.22%20(1).jpg",
    "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20GS/Fechaduras/WhatsApp%20Image%202026-07-07%20at%2013.12.22.jpg",
    "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20GS/Fechaduras/WhatsApp%20Image%202026-07-07%20at%2013.20.28.jpg",
    "https://ik.imagekit.io/2crdcvrzq/1.%20CHAVEIROS/Chaveiro%20GS/Fechaduras/WhatsApp%20Image%202026-07-07%20at%2013.11.56.jpg"
  ];

  return (
    <div className="bg-[#030712] text-white font-sans selection:bg-brand-orange selection:text-brand-slate">
      {/* HERO SECTION */}
      <section 
        className="relative pt-32 pb-32 px-4 md:px-8 lg:pt-44 overflow-hidden min-h-[70vh] flex items-center"
        style={{
          backgroundImage: `url("${getOptimizedImageUrl(heroBg, 1200, 60)}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 z-0 bg-slate-950/40" />
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#030712] to-transparent z-10" />

        <div className="relative z-20 max-w-7xl mx-auto text-center md:text-left">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <div className="inline-flex items-center gap-2 bg-brand-orange text-brand-slate text-[9px] font-black uppercase tracking-[0.2em] px-3 py-1 rounded-full mb-6 mx-auto md:mx-0 shadow-[0_0_20px_rgba(255,90,31,0.3)]">
              <Zap className="w-3 h-3 fill-current" /> EXPERIÊNCIA CHAVES AUTOMOTIVAS
            </div>
            <h1 className="text-4xl md:text-7xl lg:text-8xl font-black italic leading-[0.9] mb-6 uppercase tracking-tighter text-white">
              FECHADURAS <span className="text-brand-orange">DIGITAIS & MANUAIS</span>
            </h1>
            <div className="text-gray-100 text-sm md:text-lg font-bold max-w-4xl leading-relaxed mb-10 mx-auto md:mx-0 uppercase italic">
              Trabalhamos com todos os tipos de fechaduras digitais, biométricas, inteligentes e fechaduras mecânicas de alta segurança em São Paulo.
            </div>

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

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a 
                href={whatsappLink}
                data-whatsapp={whatsappLink}
                className="bg-brand-orange text-brand-slate px-8 py-4 rounded-2xl font-black text-sm md:text-base uppercase italic flex items-center gap-3 hover:scale-105 transition-all shadow-[0_10px_30px_rgba(255,90,31,0.3)]"
              >
                SOLICITAR SERVIÇO <ChevronRight className="w-5 h-5" />
              </a>
              <a 
                href={phoneLink}
                className="bg-white/10 backdrop-blur-md border border-white/10 text-white px-8 py-4 rounded-2xl font-black text-sm md:text-base uppercase italic flex items-center gap-3 hover:bg-white/20 transition-all"
              >
                LIGAR AGORA <Phone className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* GOOGLE REVIEWS SECTION */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto -mt-20 relative z-30">
        <div className="bg-transparent mb-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 bg-white rounded-2xl shadow-lg flex items-center justify-center flex-shrink-0">
                <svg viewBox="0 0 24 24" className="w-10 h-10">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.66l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-black text-white tracking-tighter mb-2 uppercase italic">AVALIAÇÕES GOOGLE</h2>
                <div className="flex items-center gap-x-4 gap-y-2 flex-wrap md:flex-nowrap">
                  <div className="flex items-center gap-2 flex-nowrap">
                    <div className="flex text-brand-orange">
                      {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" className="w-4 h-4" />)}
                    </div>
                    <span className="text-white font-black text-sm uppercase tracking-widest whitespace-nowrap">5.0 / 5.0</span>
                  </div>
                  <span className="text-[#8AB4F8] text-[10px] font-black uppercase tracking-widest px-3 py-1 border border-[#8AB4F8]/20 rounded-full whitespace-nowrap">Empresa Recomendada São Paulo</span>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-gray-500 font-black text-[10px] tracking-widest uppercase italic">Deslize para ver mais</span>
              <div className="flex gap-2">
                <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/5 transition-colors"><ChevronRight className="w-5 h-5 rotate-180" /></button>
                <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-white hover:bg-white/5 transition-colors"><ChevronRight className="w-5 h-5" /></button>
              </div>
            </div>
          </div>
        </div>

        <div className="flex gap-6 overflow-x-auto hide-scrollbar pb-4 -mx-4 px-4 snap-x">
          {[
            {
              name: "MARCOS VINÍCIUS PRADO",
              initials: "MVP",
              timeAgo: "HÁ 2 DIAS",
              text: "Instalação perfeita da fechadura digital Intelbras na minha porta de madeira maciça. Furação cirúrgica sem rebarbas, configurou biometria e senhas com muita paciência. Nota 10!",
              color: "bg-brand-orange",
              reply: "Obrigado Marcos! Nosso foco é justamente a precisão na instalação para que sua porta continue impecável."
            },
            {
              name: "HELOÍSA GUIMARÃES",
              initials: "HG",
              timeAgo: "HÁ 2 SEMANAS",
              text: "Troquei todas as fechaduras do meu apartamento após a mudança por travas de alta segurança multiponto da Papaiz. Sentimento de proteção renovado. Trabalho limpo e pontual.",
              color: "bg-blue-600",
              reply: "Segurança em primeiro lugar, Heloísa! Ficamos felizes em ajudar na proteção do seu novo lar."
            },
            {
              name: "GUILHERME CASTRO",
              initials: "GC",
              timeAgo: "HÁ 3 SEMANAS",
              text: "Minha fechadura eletrônica Yale travou com a família toda do lado de fora. O técnico do Chaveiro Rápido chegou em 20 minutos, destravou com técnica e substituiu o miolo sem danos.",
              color: "bg-green-600",
              reply: "Sempre prontos para emergências, Guilherme! O importante é resolver rápido e com segurança."
            },
            {
              name: "BEATRIZ SILVA",
              initials: "BS",
              timeAgo: "HÁ 1 MÊS",
              text: "Instalação de fechadura eletrônica Kaadas, super moderna e segura. O atendimento foi impecável do início ao fim e o acabamento ficou excelente.",
              color: "bg-purple-600",
              reply: "A Kaadas é uma excelente escolha! Aproveite a tecnologia e praticidade no seu dia a dia."
            },
            {
              name: "RICARDO ALMEIDA",
              initials: "RA",
              timeAgo: "HÁ 1 MÊS",
              text: "Troca de cilindro multiponto após perder as chaves. O técnico chegou muito rápido e resolveu tudo na hora com muita segurança. Excelente!",
              color: "bg-red-600",
              reply: "Agilidade é nossa marca, Ricardo. Obrigado pela confiança em nosso serviço emergencial!"
            },
            {
              name: "MARIANA COSTA",
              initials: "MC",
              timeAgo: "HÁ 2 MESES",
              text: "Configurou a biometria e o aplicativo com muita paciência. A explicação foi excelente e a instalação ficou perfeita na minha porta de alumínio.",
              color: "bg-pink-600",
              reply: "Fazemos questão de explicar tudo, Mariana! Queremos que nossos clientes saibam usar 100% da tecnologia."
            },
            {
              name: "FELIPE OLIVEIRA",
              initials: "FO",
              timeAgo: "HÁ 2 MESES",
              text: "Fez a abertura técnica da minha porta de vidro blindada sem causar nenhum dano. Profissional de altíssimo nível, recomendo para serviços complexos.",
              color: "bg-yellow-600",
              reply: "Serviços complexos exigem calma e técnica. Obrigado pelo reconhecimento, Felipe!"
            },
            {
              name: "SOFIA SANTOS",
              initials: "SS",
              timeAgo: "HÁ 3 MESES",
              text: "Fiz a unificação das chaves de casa e do portão social. Ficou muito mais prático e o serviço foi executado com muita rapidez. Nota mil!",
              color: "bg-teal-600",
              reply: "Menos chaves, mais praticidade! Ficou ótimo o resultado final. Obrigado, Sofia!"
            },
            {
              name: "THIAGO SOUZA",
              initials: "TS",
              timeAgo: "HÁ 3 MESES",
              text: "Instalou travas de segurança da Papaiz em todas as portas do escritório. Serviço muito limpo e organizado. Parabéns pela eficiência!",
              color: "bg-indigo-600",
              reply: "Segurança corporativa é fundamental. Conte conosco para futuras manutenções, Thiago!"
            },
            {
              name: "CAMILA LIMA",
              initials: "CL",
              timeAgo: "HÁ 4 MESES",
              text: "Manutenção preventiva e troca de bateria da minha fechadura digital Samsung. Atendimento rápido e preço muito justo. Vale a pena!",
              color: "bg-orange-600",
              reply: "A manutenção preventiva evita surpresas! Parabéns pelo cuidado com sua fechadura, Camila."
            }
          ].map((review, i) => (
            <div key={i} className="flex-shrink-0 w-[320px] md:w-[400px] bg-white p-8 rounded-[2rem] snap-start shadow-2xl flex flex-col h-full">
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-14 h-14 ${review.color} rounded-full flex items-center justify-center font-black text-white text-xl`}>{review.initials}</div>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h4 className="font-black text-sm text-brand-slate tracking-tight uppercase leading-none">{review.name}</h4>
                    <div className="flex text-[#FBBC05]">{[...Array(5)].map((_, j) => <Star key={j} className="w-3 h-3 fill-current" />)}</div>
                  </div>
                  <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest mt-1">{review.timeAgo}</p>
                </div>
              </div>
              
              <div className="flex-1">
                <p className="text-gray-600 text-sm font-medium leading-relaxed mb-6 italic">
                  "{review.text}"
                </p>

                <div className="bg-slate-50 rounded-2xl p-4 border-l-4 border-brand-orange mb-6">
                  <div className="text-[10px] font-black text-brand-slate uppercase tracking-widest mb-1 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-orange animate-pulse" />
                    Resposta do Proprietário
                  </div>
                  <p className="text-gray-500 text-[11px] font-semibold italic leading-snug">
                    "{review.reply}"
                  </p>
                </div>
              </div>

              <div className="mt-auto flex items-center gap-2">
                <Check className="w-4 h-4 text-green-600 stroke-[3px]" />
                <span className="text-gray-400 text-[10px] font-black uppercase tracking-widest">VERIFICADO</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SHOWCASE GALLERY */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <GalleryCarousel images={galleryImages} />
        <div className="mt-4 text-center">
           <span className="text-gray-500 font-bold text-[10px] uppercase tracking-[0.3em] italic">ARRASTE PARA O LADO OU USE AS SETAS</span>
        </div>
      </section>

      {/* MAIN GRID CONTENT */}
      <section className="px-4 md:px-8 max-w-7xl mx-auto py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* LEFT COLUMN: Technical Content */}
          <div className="lg:col-span-8">
            <div className="bg-[#0F172A] border border-white/10 rounded-[2.5rem] p-10 md:p-14 shadow-2xl relative overflow-hidden">
              <div className="relative z-10">
                <div className="mb-12">
                  <h2 className="text-4xl md:text-5xl font-black italic uppercase leading-[0.85] text-white tracking-tighter">
                    SEGURANÇA & <span className="text-brand-orange">TECNOLOGIA</span>
                  </h2>
                  <p className="text-gray-400 font-black text-xs uppercase tracking-widest mt-2 italic">PARA SUA CASA OU EMPRESA</p>
                </div>
                
                <div className="text-gray-300 mb-12 text-sm md:text-base font-bold leading-relaxed max-w-2xl italic uppercase tracking-tight">
                  Oferecemos instalação técnica qualificada de fechaduras inteligentes, digitais biométricas e substituição imediata de cilindros e fechaduras convencionais de todas as marcas com total garantia de excelência.
                </div>

                <a 
                  href={whatsappLink}
                  data-whatsapp={whatsappLink}
                  className="inline-flex items-center gap-3 bg-[#25D366] text-white px-8 py-4 rounded-2xl font-black text-sm uppercase italic shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:scale-105 transition-all mb-8"
                >
                  <WhatsAppIcon className="w-5 h-5 fill-white" />
                  Chamar no WhatsApp
                </a>
              </div>
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-orange/5 blur-[100px] -z-0" />
            </div>

            {/* SPECIALIST SECTION */}
            <div className="mt-8 bg-[#0F172A] border border-white/10 rounded-[2.5rem] p-10 shadow-2xl">
               <div className="flex items-start gap-4 mb-8">
                  <Zap className="w-8 h-8 text-brand-orange fill-brand-orange" />
                  <h3 className="text-2xl md:text-3xl font-black italic uppercase leading-none text-white tracking-tighter">
                    ESPECIALISTA EM TODAS AS <span className="text-brand-orange">FECHADURAS:</span>
                  </h3>
               </div>
               
               <div className="space-y-4">
                  {[
                    "FECHADURAS DIGITAIS (INTELIGENTES, BIOMÉTRICAS E SENHA)",
                    "INSTALAÇÃO E TROCA DE TODAS AS MARCAS (INTELBRAS, YALE, PAPAIZ, ETC)",
                    "SUBSTITUIÇÃO DE CILINDROS E SEGREDOS DE ALTA SEGURANÇA",
                    "ABERTURA TÉCNICA DE FECHADURAS EM DIA DE PERDA DE CHAVE/SENHA",
                    "CONSERTO E REGULAGEM DE FECHADURAS DE PORTAS DE MADEIRA, ALUMÍNIO E VIDRO",
                    "MUDANÇA DE SEGREDO E UNIFICAÇÃO DE CHAVES"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="w-6 h-6 bg-brand-orange rounded-full flex items-center justify-center flex-shrink-0 shadow-[0_0_15px_rgba(255,90,31,0.4)]">
                        <Check className="w-4 h-4 text-brand-slate stroke-[4px]" />
                      </div>
                      <span className="font-black text-[11px] md:text-xs text-white uppercase italic tracking-tight">{item}</span>
                    </div>
                  ))}
               </div>

               <div className="mt-10">
                  <a 
                    href={whatsappLink}
                    data-whatsapp={whatsappLink}
                    className="flex items-center justify-center gap-3 bg-[#25D366] text-white w-full py-5 rounded-2xl font-black text-base uppercase italic shadow-[0_10px_30px_rgba(37,211,102,0.3)] hover:scale-105 transition-all"
                  >
                    <WhatsAppIcon className="w-6 h-6 fill-white" />
                    Chamar no WhatsApp
                  </a>
               </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Sticky CTA */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <div className="bg-[#0F172A] border border-white/10 rounded-[2.5rem] p-8 shadow-2xl text-center">
               <span className="text-brand-orange font-black text-[9px] uppercase tracking-[0.3em] block mb-2">ATENDIMENTO IMEDIATO</span>
               <h3 className="text-2xl font-black uppercase italic leading-none text-white mb-8 tracking-tighter">COMO PODEMOS <span className="text-brand-orange">AJUDAR AGORA?</span></h3>
               
               <div className="space-y-4">
                  <a 
                    href={whatsappLink}
                    data-whatsapp={whatsappLink}
                    className="flex items-center justify-center gap-3 bg-[#25D366] text-white w-full py-5 rounded-2xl font-black text-sm uppercase italic shadow-xl hover:scale-105 transition-all"
                  >
                    <WhatsAppIcon className="w-6 h-6 fill-white" />
                    CHAMAR WHATSAPP
                  </a>
                  
                  <span className="text-gray-500 font-bold text-[9px] uppercase tracking-widest italic block my-2">OU LIGUE PARA NÓS</span>
                  
                  <a 
                    href={phoneLink}
                    className="flex items-center justify-center gap-3 bg-white/5 border border-white/10 text-white w-full py-5 rounded-2xl font-black text-sm hover:bg-white/10 transition-all"
                  >
                    <Phone className="w-5 h-5 text-brand-orange fill-brand-orange" />
                    {COMPANY_INFO.phone}
                  </a>
               </div>
            </div>

            <a 
              href={whatsappLink}
              data-whatsapp={whatsappLink}
              className="flex flex-col items-center justify-center gap-2 bg-brand-orange text-brand-slate w-full py-8 rounded-[2.5rem] font-black text-xl uppercase italic hover:scale-105 transition-all text-center shadow-[0_20px_40px_rgba(255,90,31,0.3)]"
            >
              <WhatsAppIcon className="w-10 h-10 mb-1 fill-brand-slate" />
              SOLICITAR ORÇAMENTO <br /> AGORA
            </a>
          </div>
        </div>
      </section>

      {/* DIFFERENTIALS SECTION */}
      <section className="py-20 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="bg-[#0F172A]/50 border border-white/5 rounded-[3rem] p-12 md:p-16 grid grid-cols-2 md:grid-cols-4 gap-12">
           {[
             { label: "GARANTIA E CONFIANÇA", icon: ShieldCheck },
             { label: "BIOMÉTRICAS E DIGITAIS", icon: Cpu },
             { label: "TÉCNICA DE ALTA PRECISÃO", icon: Wrench },
             { label: "SERVIÇO IMEDIATO", icon: Zap },
           ].map((feat, i) => (
             <div key={i} className="flex flex-col items-center gap-4 text-center">
                <div className="w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center text-brand-orange border border-white/10 shadow-xl">
                  <feat.icon className="w-7 h-7" />
                </div>
                <h4 className="font-black uppercase text-[10px] tracking-[0.2em] text-gray-300 italic leading-tight">{feat.label}</h4>
             </div>
           ))}
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-20 px-4">
         <div className="max-w-4xl mx-auto bg-brand-orange rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden shadow-[0_20px_60px_rgba(255,90,31,0.4)]">
            <div className="relative z-10">
              <h2 className="text-4xl md:text-7xl font-black italic uppercase leading-[0.85] text-brand-slate mb-8 tracking-tighter">
                SEGURANÇA NÃO PODE ESPERAR.
              </h2>
              <div className="text-brand-slate/80 font-black text-lg md:text-xl uppercase italic mb-12">
                Instale agora sua fechadura digital com quem entende.
              </div>
              <a 
                href={whatsappLink}
                data-whatsapp={whatsappLink}
                className="inline-flex items-center gap-4 bg-brand-slate text-white px-12 py-6 rounded-2xl font-black text-xl uppercase italic hover:scale-105 transition-all shadow-2xl"
              >
                <WhatsAppIcon className="w-7 h-7 fill-white" />
                CHAMAR AGORA
              </a>
            </div>
            
            {/* Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 blur-[80px] -rotate-45 translate-x-32 -translate-y-32" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 blur-[80px] rotate-45 -translate-x-32 translate-y-32" />
         </div>
      </section>
    </div>
  );
};

export default FechadurasPage;
