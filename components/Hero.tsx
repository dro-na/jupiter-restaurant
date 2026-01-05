
import React from 'react';
import { RESTAURANT_INFO } from '../constants';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80" 
          alt="Fine Dining" 
          className="w-full h-full object-cover scale-105 animate-[slow-zoom_20s_infinite_alternate]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#121212]/70 via-[#121212]/50 to-[#121212]"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <div className="animate-fade-in-up">
          <span className="text-[#d4af37] text-sm md:text-base font-medium tracking-[0.3em] uppercase mb-4 block">Welcome to Excellence</span>
          <h1 className="text-5xl md:text-8xl font-serif text-white mb-6 font-bold leading-tight">
            {RESTAURANT_INFO.name}
          </h1>
          <p className="text-lg md:text-2xl text-white/80 font-light mb-10 max-w-2xl mx-auto italic">
            "{RESTAURANT_INFO.tagline}"
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a 
              href={RESTAURANT_INFO.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto bg-[#d4af37] text-[#121212] px-10 py-4 text-sm font-bold tracking-[0.2em] uppercase hover:bg-[#c5a059] transition-all duration-300 transform hover:-translate-y-1"
            >
              Get Directions
            </a>
            <a 
              href={`tel:${RESTAURANT_INFO.phone}`}
              className="w-full sm:w-auto border border-white/30 text-white backdrop-blur-sm px-10 py-4 text-sm font-bold tracking-[0.2em] uppercase hover:bg-white/10 transition-all duration-300 transform hover:-translate-y-1"
            >
              Call Now
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center animate-bounce opacity-50">
        <span className="text-white text-[10px] uppercase tracking-widest mb-2">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
      </div>

      <style jsx>{`
        @keyframes slow-zoom {
          from { transform: scale(1); }
          to { transform: scale(1.1); }
        }
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1.2s ease-out forwards;
        }
      `}</style>
    </section>
  );
};

export default Hero;
