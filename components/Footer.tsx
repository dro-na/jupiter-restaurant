
import React from 'react';
import { RESTAURANT_INFO } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#121212] border-t border-white/5 py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="md:col-span-2">
            <h2 className="text-[#d4af37] font-serif text-3xl font-bold tracking-tight mb-6">JUPITER</h2>
            <p className="text-white/40 max-w-sm font-light leading-relaxed mb-8">
              Dedicated to the art of Nigerian culinary excellence. Jupiter Restaurant brings together tradition, quality, and modern sophistication in every plate.
            </p>
            <div className="flex space-x-6">
              {['Instagram', 'Facebook', 'Twitter'].map(social => (
                <a key={social} href="#" className="text-white/30 hover:text-[#d4af37] transition-colors text-xs uppercase tracking-widest">{social}</a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-xs">Navigation</h4>
            <ul className="space-y-4 text-sm font-light text-white/50">
              <li><a href="#about" className="hover:text-[#d4af37] transition-colors">Our Story</a></li>
              <li><a href="#menu" className="hover:text-[#d4af37] transition-colors">Menu</a></li>
              <li><a href="#reviews" className="hover:text-[#d4af37] transition-colors">Guest Reviews</a></li>
              <li><a href="#contact" className="hover:text-[#d4af37] transition-colors">Location</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-white font-medium mb-6 uppercase tracking-widest text-xs">Contact</h4>
            <ul className="space-y-4 text-sm font-light text-white/50">
              <li>{RESTAURANT_INFO.phone}</li>
              <li className="leading-relaxed">{RESTAURANT_INFO.address}</li>
              <li>Rivers State, Nigeria</li>
            </ul>
          </div>
        </div>
        
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-white/30">
          <p>© {new Date().getFullYear()} Jupiter Restaurant. All Rights Reserved.</p>
          <div className="mt-4 md:mt-0 space-x-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
