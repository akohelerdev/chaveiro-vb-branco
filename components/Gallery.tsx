import React, { useRef } from 'react';
import { GALLERY_IMAGES, getOptimizedImageUrl } from '../data';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery: React.FC = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = 300;
      if (direction === 'left') {
        current.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
      } else {
        current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
      }
    }
  };

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4 max-w-7xl">
        <h2 className="text-3xl font-bold text-brand-slate mb-8 text-center">Nossos Trabalhos</h2>
        
        <div className="relative group">
          <button 
            onClick={() => scroll('left')}
            className="absolute left-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70 disabled:opacity-0"
            aria-label="Rolar galeria para esquerda"
          >
            <ChevronLeft />
          </button>
          
          <div 
            ref={scrollRef}
            className="flex gap-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory py-4 px-2"
          >
            {GALLERY_IMAGES.map((img, index) => (
              <div key={index} className="flex-shrink-0 w-80 md:w-96 aspect-[4/3] rounded-xl overflow-hidden shadow-md snap-center relative">
                <img 
                  src={getOptimizedImageUrl(img, 480, 75)} 
                  alt={`Trabalho ${index + 1}`} 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                  loading="lazy"
                  width="384"
                  height="288"
                />
              </div>
            ))}
          </div>

          <button 
            onClick={() => scroll('right')}
            className="absolute right-0 top-1/2 -translate-y-1/2 z-10 bg-black/50 p-2 rounded-full text-white opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/70"
            aria-label="Rolar galeria para direita"
          >
            <ChevronRight />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Gallery;