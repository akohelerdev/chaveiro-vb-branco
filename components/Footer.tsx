
import React, { useState } from 'react';
import { MapPin, Phone, Instagram, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, STATS } from '../data';

type ModalType = 'about' | 'terms' | 'privacy' | null;

const Footer: React.FC = () => {
  const [activeModal, setActiveModal] = useState<ModalType>(null);

  const closeModal = () => setActiveModal(null);

  const getModalContent = () => {
    switch (activeModal) {
      case 'about':
        return {
          title: `Sobre a ${COMPANY_INFO.name}`,
          content: (
            <div className="space-y-4 text-gray-700">
              <p>
                A <strong>{COMPANY_INFO.name}</strong> é referência em serviços de chaveiro em toda a Capital de São Paulo. 
                Com mais de {STATS.find(s => s.id === 2)?.value.replace('+', '')} anos de experiência, 
                nossa missão é oferecer segurança, rapidez e confiança aos nossos clientes.
              </p>
              <p>
                Contamos com uma equipe altamente qualificada, equipamentos de última geração e 
                atendimento ágil para suas necessidades. Seja para sua casa, empresa ou veículo, 
                estamos prontos para atender com excelência.
              </p>
              <div className="bg-gray-50 p-4 rounded-lg border border-gray-100 mt-4">
                <p className="font-bold text-brand-dark mb-1">Localização:</p>
                <p className="text-sm">{COMPANY_INFO.address}</p>
              </div>
            </div>
          )
        };
      case 'terms':
        return {
          title: "Termos de Uso e Serviço",
          content: (
            <div className="space-y-4 text-gray-700 text-sm">
              <h4 className="font-bold text-brand-dark">1. Solicitação de Serviços</h4>
              <p>Ao solicitar um chaveiro, o cliente confirma ser proprietário ou tener autorização legal para a abertura ou modificação do imóvel/veículo.</p>
              
              <h4 className="font-bold text-brand-dark">2. Orçamentos e Pagamentos</h4>
              <p>Os orçamentos podem variar conforme a complexidade e horário de atendimento. O pagamento deve ser realizado imediatamente após a conclusão do serviço via PIX, dinheiro ou cartão.</p>
              
              <h4 className="font-bold text-brand-dark">3. Prazos de Chegada</h4>
              <p>O tempo estimado de chegada é uma previsão e pode variar devido a trânsito, condições climáticas ou alta demanda.</p>
            </div>
          )
        };
      case 'privacy':
        return {
          title: "Política de Privacidade",
          content: (
            <div className="space-y-4 text-gray-700 text-sm">
              <p>
                A {COMPANY_INFO.name} respeita sua privacidade. Esta política descreve como tratamos seus dados:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Coleta de Dados:</strong> Coletamos apenas dados essenciais para o atendimento (nome, telefone e endereço).</li>
                <li><strong>Uso das Informações:</strong> Seus dados são usados exclusivamente para a execução do serviço e comunicação sobre o pedido.</li>
                <li><strong>Compartilhamento:</strong> Não vendemos nem compartilhamos seus dados com terceiros para fins de marketing.</li>
                <li><strong>Segurança:</strong> Adotamos medidas para proteger suas informações durante o atendimento.</li>
              </ul>
              <p className="mt-4 italic">Ao entrar em contato via WhatsApp ou telefone, você concorda com o processamento destes dados para fins de atendimento.</p>
            </div>
          )
        };
      default:
        return { title: "", content: null };
    }
  };

  const modalData = getModalContent();

  return (
    <footer id="contact" className="bg-brand-slate text-gray-300 pt-12 pb-24 border-t border-gray-800 font-sans scroll-mt-28">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Logo Centralizada e Aumentada */}
        <div className="flex flex-col items-center mb-12">
          <div className="bg-white/5 p-6 rounded-2xl mb-6 hover:bg-white/10 transition-colors">
            <Link to="/">
              <img 
                src={COMPANY_INFO.logo} 
                alt={COMPANY_INFO.name} 
                className="h-32 sm:h-48 w-auto object-contain" 
                width="400" 
                height="180" 
              />
            </Link>
          </div>
          <p className="text-center max-w-lg text-gray-400 font-medium">
            Referência na Capital de São Paulo para serviços de chaveiro com excelência, rapidez e total segurança.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12 border-t border-white/5 pt-12">
          {/* Contact */}
          <div className="col-span-1">
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
              <div className="w-1 h-4 bg-brand-orange"></div> Contato
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-gray-300">
                <MapPin className="w-5 h-5 text-brand-orange flex-shrink-0 mt-1" />
                <span className="text-sm leading-relaxed">{COMPANY_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3 text-gray-300">
                <Phone className="w-5 h-5 text-brand-orange flex-shrink-0" />
                <a href={`tel:+55${COMPANY_INFO.phone.replace(/\D/g, '')}`} className="hover:text-brand-orange transition-colors font-bold">
                  {COMPANY_INFO.phone}
                </a>
              </li>
            </ul>
          </div>

          {/* Links */}
          <div className="col-span-1">
             <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
               <div className="w-1 h-4 bg-brand-orange"></div> Navegação
             </h3>
             <ul className="grid grid-cols-2 gap-y-3 text-sm">
               <li>
                 <Link to="/" className="hover:text-brand-orange transition-colors">Início</Link>
               </li>
               <li>
                 <Link to="/automotivo" className="hover:text-brand-orange transition-colors">Automotivo</Link>
               </li>
               <li>
                 <Link to="/abertura-de-veiculos" className="hover:text-brand-orange transition-colors">Abertura de Veículos</Link>
               </li>
               <li>
                 <Link to="/chaves-codificadas" className="hover:text-brand-orange transition-colors">Chaves Codificadas</Link>
               </li>
               <li>
                 <Link to="/chaves-canivete" className="hover:text-brand-orange transition-colors">Chaves Canivete</Link>
               </li>
               <li>
                 <Link to="/chaves-presencial" className="hover:text-brand-orange transition-colors">Chave Presencial</Link>
               </li>
               <li>
                 <Link to="/fechaduras" className="hover:text-brand-orange transition-colors">Fechaduras</Link>
               </li>
               <li>
                 <Link to="/#services" className="hover:text-brand-orange transition-colors text-left">Serviços</Link>
               </li>
               <li>
                  <button onClick={() => setActiveModal('about')} className="hover:text-brand-orange transition-colors text-left">Sobre Nós</button>
               </li>
               <li>
                  <button onClick={() => setActiveModal('terms')} className="hover:text-brand-orange transition-colors text-left">Termos</button>
               </li>
             </ul>
          </div>

          {/* Social */}
          <div className="col-span-1">
            <h3 className="text-white font-bold mb-6 uppercase tracking-wider text-sm flex items-center gap-2">
              <div className="w-1 h-4 bg-brand-orange"></div> Siga-nos
            </h3>
            <div className="flex gap-4">
              <a href={COMPANY_INFO.instagram} target="_blank" rel="noopener noreferrer" className="w-12 h-12 bg-white/5 border border-white/10 rounded-xl flex items-center justify-center hover:bg-brand-orange hover:text-brand-slate transition-all group" aria-label="Visite nosso Instagram">
                <Instagram className="w-6 h-6 group-hover:scale-110 transition-transform" />
              </a>
            </div>
            <p className="mt-4 text-xs text-gray-500 italic font-medium">
              Atendimento ágil em toda a Capital de São Paulo (SP Capital).
            </p>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-gray-500 font-bold uppercase tracking-widest gap-4">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p>© {new Date().getFullYear()} {COMPANY_INFO.name}</p>
            <p className="normal-case tracking-normal font-medium text-[9px] opacity-60">
              Feito por <a href="https://wa.me/5541999407934" data-whatsapp="https://wa.me/5541999407934" target="_blank" rel="noopener noreferrer" className="hover:text-brand-orange transition-colors underline decoration-brand-orange/30 underline-offset-2">Alexandre Koheler</a>
            </p>
          </div>
          <div className="mt-4 md:mt-0 flex gap-6 items-center">
             <div className="flex items-center gap-2">
               <div className="w-2 h-2 bg-brand-green rounded-full"></div>
               Segurança SSL
             </div>
             <button onClick={() => setActiveModal('privacy')} className="hover:text-white transition-colors">Privacidade</button>
          </div>
        </div>
      </div>

      {/* Modal Overlay */}
      <AnimatePresence>
        {activeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeModal}
            className="fixed inset-0 z-[70] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()} 
              className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden"
            >
              <div className="bg-brand-slate text-white px-6 py-4 flex justify-between items-center">
                <h3 className="text-xl font-bold">{modalData.title}</h3>
                <button 
                  onClick={closeModal}
                  className="p-1 rounded-full hover:bg-white/10 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-6 max-h-[70vh] overflow-y-auto">
                {modalData.content}
              </div>

              <div className="p-4 border-t border-gray-100 bg-gray-50 flex justify-end">
                <button 
                  onClick={closeModal}
                  className="px-6 py-2 bg-brand-slate text-white rounded-lg hover:bg-brand-blue transition-colors font-bold text-xs uppercase tracking-widest"
                >
                  Fechar
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};

export default Footer;
