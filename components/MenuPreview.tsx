
import React from 'react';
import { MENU_CATEGORIES } from '../constants';

const MenuPreview: React.FC = () => {
  return (
    <section id="menu" className="py-24 bg-[#1a1c1e]">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-[#d4af37] text-sm uppercase tracking-[0.3em] font-medium mb-3 block">Gastronomy</span>
          <h2 className="text-4xl md:text-6xl font-serif text-white mb-4">A Taste of Perfection</h2>
          <p className="text-white/50 max-w-xl mx-auto font-light">Carefully curated dishes using the finest local ingredients and artisanal techniques.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {MENU_CATEGORIES.map((category, idx) => (
            <div key={idx} className="bg-[#121212] p-8 border border-white/5 hover:border-[#d4af37]/30 transition-all duration-500 group">
              <h3 className="text-[#d4af37] font-serif text-2xl mb-8 flex items-center">
                <span className="mr-4 h-[1px] w-8 bg-[#d4af37]/30"></span>
                {category.title}
              </h3>
              
              <div className="space-y-10">
                {category.items.map((item, i) => (
                  <div key={i} className="relative">
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-white text-lg font-medium group-hover:text-[#d4af37] transition-colors duration-300">
                        {item.name}
                      </h4>
                      <div className="flex-grow border-b border-white/10 border-dotted mx-4"></div>
                      <span className="text-[#d4af37] font-serif text-sm">{item.price}</span>
                    </div>
                    <p className="text-white/40 text-sm font-light leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <div className="inline-block p-8 bg-[#121212] border border-[#d4af37]/20 rounded-sm">
            <p className="text-white/60 mb-6 italic font-light">"Our full seasonal menu features over 40 distinct items, including daily Chef specials."</p>
            <p className="text-white font-serif text-xl mb-8">Full menu available at the restaurant</p>
            <a 
              href="#contact"
              className="inline-block bg-transparent border border-[#d4af37] text-[#d4af37] px-10 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#d4af37] hover:text-[#121212] transition-all duration-300"
            >
              Visit Us Today
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MenuPreview;
