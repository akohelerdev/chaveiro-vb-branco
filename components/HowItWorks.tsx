import React from 'react';
import { motion } from 'framer-motion';
import { PhoneCall, MapPinned, Wrench, CheckCircle } from 'lucide-react';

const HowItWorks: React.FC = () => {
  const steps = [
    { icon: PhoneCall, title: "Você chama", desc: "WhatsApp ou ligação imediata." },
    { icon: MapPinned, title: "Confirmamos", desc: "Endereço e estimativa de tempo." },
    { icon: Wrench, title: "Especialista chega", desc: "Técnico vai até o local." },
    { icon: CheckCircle, title: "Resolvido", desc: "Serviço pronto e seguro." }
  ];

  return (
    <section className="py-20 bg-brand-slate text-white relative overflow-hidden">
        {/* Background Texture */}
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: "radial-gradient(#4b5563 1px, transparent 1px)", backgroundSize: "32px 32px" }}></div>

        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="text-center mb-16">
             <h2 className="text-3xl md:text-5xl font-bold mb-4">Como Funciona</h2>
             <p className="text-gray-400">Processo simples e transparente para sua emergência.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-0 w-full h-1 bg-gray-700 -z-10 transform -translate-y-1/2" />

            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="flex flex-col items-center text-center group"
              >
                <div className="w-24 h-24 bg-brand-dark rounded-full border-4 border-gray-700 flex items-center justify-center mb-6 shadow-xl group-hover:border-brand-orange transition-colors z-10 relative">
                  <step.icon className="w-10 h-10 text-white" />
                  <div className="absolute -top-2 -right-2 w-8 h-8 bg-brand-orange rounded-full flex items-center justify-center font-bold text-sm">
                    {index + 1}
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                <p className="text-gray-400 text-sm max-w-[150px]">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
    </section>
  );
};

export default HowItWorks;