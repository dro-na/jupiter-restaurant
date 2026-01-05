
import React from 'react';
import { RESTAURANT_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 bg-[#121212] overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 border border-[#d4af37]/20 translate-x-4 translate-y-4 -z-10 group-hover:translate-x-2 group-hover:translate-y-2 transition-transform duration-500"></div>
            <img 
              src="https://images.unsplash.com/photo-1550966841-3ee7adac1668?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Restaurant Interior" 
              className="w-full h-[500px] object-cover rounded-sm shadow-2xl"
            />
            <div className="absolute bottom-8 right-8 bg-[#1a1c1e] p-6 border-l-4 border-[#d4af37] shadow-xl">
               <div className="flex items-center space-x-1 text-[#d4af37] mb-1">
                 {[...Array(5)].map((_, i) => (
                   <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
                     <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                   </svg>
                 ))}
               </div>
               <p className="text-white font-bold text-lg">{RESTAURANT_INFO.rating} Rating</p>
               <p className="text-white/60 text-sm">On Google Maps</p>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <span className="text-[#d4af37] text-sm uppercase tracking-[0.3em] font-medium mb-3 block">Our Heritage</span>
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-6 leading-tight">
                Authentic Taste, <br/>Refined For You
              </h2>
              <div className="w-20 h-1 bg-[#d4af37] mb-8"></div>
            </div>
            
            <p className="text-white/70 text-lg leading-relaxed font-light">
              At Jupiter Restaurant, we believe that dining is more than just a meal—it's an experience. Located in the heart of Rumu-Osi, we take pride in serving high-quality, authentic flavors that honor our local roots while embracing modern culinary excellence.
            </p>
            
            <p className="text-white/70 text-lg leading-relaxed font-light italic border-l-2 border-[#d4af37]/30 pl-6">
              "Trusted by locals across Rivers State for our commitment to fresh ingredients and warm hospitality."
            </p>

            <div className="flex items-center space-x-8 pt-4">
              <div className="text-center">
                <span className="block text-3xl font-serif text-[#d4af37] font-bold">100%</span>
                <span className="text-[10px] text-white/50 uppercase tracking-widest">Fresh Quality</span>
              </div>
              <div className="w-[1px] h-10 bg-white/10"></div>
              <div className="text-center">
                <span className="block text-3xl font-serif text-[#d4af37] font-bold">4.9</span>
                <span className="text-[10px] text-white/50 uppercase tracking-widest">Google Stars</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
