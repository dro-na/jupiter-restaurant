
import React, { useState, useEffect } from 'react';
import { RESTAURANT_INFO } from '../constants';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-[#121212]/95 backdrop-blur-md py-4 shadow-lg' : 'bg-transparent py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <span className="text-[#d4af37] font-serif text-2xl font-bold tracking-tight">JUPITER</span>
        </div>
        
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-widest text-white/80">
          <a href="#about" className="hover:text-[#d4af37] transition-colors uppercase">Our Story</a>
          <a href="#menu" className="hover:text-[#d4af37] transition-colors uppercase">Menu</a>
          <a href="#reviews" className="hover:text-[#d4af37] transition-colors uppercase">Reviews</a>
          <a href="#contact" className="hover:text-[#d4af37] transition-colors uppercase">Contact</a>
        </div>

        <div className="hidden md:block">
          <a 
            href={`tel:${RESTAURANT_INFO.phone}`}
            className="border border-[#d4af37] text-[#d4af37] px-6 py-2 text-xs tracking-widest uppercase hover:bg-[#d4af37] hover:text-[#121212] transition-all duration-300"
          >
            Call Us
          </a>
        </div>

        <div className="md:hidden">
           <button className="text-white">
             <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8">
               <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
             </svg>
           </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
