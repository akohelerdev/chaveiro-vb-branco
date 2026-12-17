import React from 'react';
import { MapPin } from 'lucide-react';
import { COMPANY_INFO } from '../data';

const MapSection: React.FC = () => {
  return (
    <section className="py-0 relative h-96 bg-gray-200">
       <div className="absolute inset-0 w-full h-full">
         <iframe 
            width="100%" 
            height="100%" 
            frameBorder="0" 
            scrolling="no" 
            marginHeight={0} 
            marginWidth={0} 
            src="https://maps.google.com/maps?q=S%C3%A3o+Paulo,+SP,+Brasil&t=&z=11&ie=UTF8&iwloc=&output=embed"
            className="w-full h-full"
            title="Mapa de Localização"
            loading="lazy"
         ></iframe>
         
         {/* Floating Card */}
         <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm p-6 rounded-xl shadow-2xl max-w-sm w-[90%] text-center border border-white/20 pointer-events-none md:pointer-events-auto">
            <div className="w-12 h-12 bg-brand-orange text-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <MapPin />
            </div>
            <h3 className="text-xl font-bold text-brand-dark mb-2">Área de Cobertura</h3>
            <p className="text-gray-600 mb-4 text-sm">Oferecemos atendimento rápido e especializado em toda a Capital de São Paulo - SP.</p>
            <a 
              href={COMPANY_INFO.addressLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-brand-blue text-white px-6 py-2 rounded-lg font-semibold hover:bg-brand-dark transition-colors pointer-events-auto shadow-md"
              aria-label="Abrir localização no Google Maps"
            >
              Ver no Google Maps
            </a>
         </div>
       </div>
    </section>
  );
};

export default MapSection;

