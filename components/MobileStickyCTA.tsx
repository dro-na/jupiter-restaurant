
import React from 'react';
import { RESTAURANT_INFO } from '../constants';

const MobileStickyCTA: React.FC = () => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#121212]/95 backdrop-blur-md border-t border-white/10 px-4 py-3 flex gap-4 shadow-2xl">
      <a 
        href={`tel:${RESTAURANT_INFO.phone}`}
        className="flex-1 bg-white/10 text-white py-4 text-xs font-bold tracking-[0.2em] uppercase text-center flex items-center justify-center space-x-2"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path fillRule="evenodd" d="M1.5 4.5a3 3 0 013-3h1.372c.86 0 1.61.586 1.819 1.42l1.105 4.423a1.875 1.875 0 01-.694 1.955l-1.293.97c-.135.101-.164.249-.126.352a11.285 11.285 0 006.697 6.697c.103.038.25.009.352-.126l.97-1.293a1.875 1.875 0 011.955-.694l4.423 1.105c.834.209 1.42.959 1.42 1.82V19.5a3 3 0 01-3 3h-2.25C8.552 22.5 1.5 15.448 1.5 6.75V4.5z" clipRule="evenodd" />
        </svg>
        <span>Call</span>
      </a>
      <a 
        href={RESTAURANT_INFO.googleMapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-[2] bg-[#d4af37] text-[#121212] py-4 text-xs font-bold tracking-[0.2em] uppercase text-center flex items-center justify-center space-x-2 shadow-lg shadow-[#d4af37]/20"
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
          <path fillRule="evenodd" d="M8.161 2.58a.75.75 0 01.925.243l3.39 5.234 3.39-5.234a.75.75 0 111.264.82l-3.89 6.017a.75.75 0 01-1.264 0l-3.89-6.017a.75.75 0 01.165-1.064z" clipRule="evenodd" />
          <path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zM12 19a7 7 0 100-14 7 7 0 000 14z" clipRule="evenodd" />
        </svg>
        <span>Directions</span>
      </a>
    </div>
  );
};

export default MobileStickyCTA;
