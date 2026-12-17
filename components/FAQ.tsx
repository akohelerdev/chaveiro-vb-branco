
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';
import { FAQ_ITEMS } from '../data';
import { FaqItem } from '../types';

interface FAQProps {
  isDark?: boolean;
  items?: FaqItem[];
}

const FAQ: React.FC<FAQProps> = ({ isDark = false, items = FAQ_ITEMS }) => {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  const toggle = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className={`py-20 ${isDark ? 'bg-transparent' : 'bg-white'}`}>
      <div className="container mx-auto px-4 max-w-4xl">
        <h2 className={`text-3xl md:text-5xl font-black italic uppercase text-center mb-12 ${isDark ? 'text-white' : 'text-brand-slate'}`}>
          Dúvidas <span className="text-brand-orange">Frequentes</span>
        </h2>
        
        <div className="space-y-4">
          {items.map((item, index) => (
            <div 
              key={index} 
              className={`border rounded-2xl overflow-hidden transition-all duration-300 ${
                isDark 
                ? 'border-white/10 bg-white/5' 
                : 'border-gray-100 bg-gray-50/50'
              }`}
            >
              <button
                onClick={() => toggle(index)}
                className="w-full flex items-center justify-between p-6 transition-colors text-left"
              >
                <span className={`font-black text-sm md:text-lg uppercase italic leading-tight ${
                  isDark ? 'text-gray-100' : 'text-brand-slate'
                }`}>
                  {item.question}
                </span>
                <div className={`flex-shrink-0 ml-4 p-1 rounded-full ${
                  isDark ? 'bg-white/10' : 'bg-white shadow-sm'
                }`}>
                  {activeIndex === index ? (
                    <Minus className="w-5 h-5 text-brand-orange" />
                  ) : (
                    <Plus className="w-5 h-5 text-brand-orange" />
                  )}
                </div>
              </button>
              
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className={`p-6 pt-0 text-sm md:text-base leading-relaxed font-medium ${
                      isDark ? 'text-gray-400' : 'text-gray-600'
                    }`}>
                      <div className={`w-full h-px mb-6 ${isDark ? 'bg-white/5' : 'bg-gray-100'}`} />
                      {item.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
