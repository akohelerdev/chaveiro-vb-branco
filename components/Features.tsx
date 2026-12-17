import React from 'react';
import { motion } from 'framer-motion';
import { Clock, ShieldCheck, Award, Zap, ThumbsUp, CreditCard } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Clock,
      title: "Chegamos Rápido",
      description: "Atendimento prioritário para emergências em toda a região. Motos e carros prontos para partir.",
      color: "bg-orange-50 text-orange-600"
    },
    {
      icon: ShieldCheck,
      title: "Segurança Total",
      description: "Trabalhamos com transparência e profissionais de confiança devidamente identificados.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: CreditCard,
      title: "Facilidade no Pagamento",
      description: "Aceitamos cartões de crédito, débito e PIX direto com o técnico no local.",
      color: "bg-green-50 text-green-600"
    }
  ];

  return (
    <section id="features" className="py-24 bg-white relative">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-brand-slate mb-4">Por que nos escolher?</h2>
          <p className="text-gray-500 max-w-xl mx-auto">Experiência e compromisso com o cliente que precisa de urgência.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-10 rounded-[2.5rem] bg-gray-50 hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-xl transition-all duration-300 text-center flex flex-col items-center"
            >
              <div className={`w-20 h-20 ${feature.color} rounded-3xl flex items-center justify-center mb-8 transform -rotate-3 group-hover:rotate-0 transition-transform`}>
                <feature.icon className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-bold text-brand-slate mb-4">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed font-medium">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;