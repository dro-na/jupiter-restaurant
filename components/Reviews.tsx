
import React from 'react';
import { REVIEWS, RESTAURANT_INFO } from '../constants';

const Reviews: React.FC = () => {
  return (
    <section id="reviews" className="py-24 bg-[#121212]">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="text-[#d4af37] text-sm uppercase tracking-[0.3em] font-medium mb-3 block">Guest Voices</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">What Our Visitors Say</h2>
          </div>
          <div className="flex items-center space-x-4 bg-[#1a1c1e] p-4 rounded-sm border border-white/5">
            <div className="text-4xl font-serif text-[#d4af37] font-bold">{RESTAURANT_INFO.rating}</div>
            <div>
              <div className="flex text-[#d4af37]">
                {[...Array(5)].map((_, i) => (
                   <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                     <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                   </svg>
                 ))}
              </div>
              <p className="text-[10px] text-white/50 uppercase tracking-widest mt-1">Based on {RESTAURANT_INFO.reviewCount} Reviews</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review, idx) => (
            <div key={idx} className="bg-[#1a1c1e] p-10 border border-white/5 flex flex-col h-full relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="currentColor" className="text-white">
                  <path d="M14.017 21L14.017 18C14.017 16.8954 14.9124 16 16.017 16H19.017C20.1216 16 21.017 16.8954 21.017 18V21C21.017 22.1046 20.1216 23 19.017 23H16.017C14.9124 23 14.017 22.1046 14.017 21ZM14.017 14V11C14.017 9.89543 14.9124 9 16.017 9H19.017C20.1216 9 21.017 9.89543 21.017 11V14H14.017ZM3.017 21L3.017 18C3.017 16.8954 3.91243 16 5.017 16H8.017C9.12157 16 10.017 16.8954 10.017 18V21C10.017 22.1046 9.12157 23 8.017 23H5.017C3.91243 23 3.017 22.1046 3.017 21ZM3.017 14V11C3.017 9.89543 3.91243 9 5.017 9H8.017C9.12157 9 10.017 9.89543 10.017 11V14H3.017Z" />
                </svg>
              </div>
              
              <div className="flex text-[#d4af37] mb-6">
                {[...Array(review.rating)].map((_, i) => (
                  <svg key={i} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                    <path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.006z" clipRule="evenodd" />
                  </svg>
                ))}
              </div>
              
              <p className="text-white/80 text-lg font-light leading-relaxed mb-10 flex-grow italic">
                "{review.content}"
              </p>
              
              <div className="flex items-center space-x-4 border-t border-white/5 pt-6">
                <div className="w-10 h-10 bg-[#d4af37]/10 flex items-center justify-center rounded-full text-[#d4af37] font-bold">
                  {review.author[0]}
                </div>
                <div>
                  <h4 className="text-white font-medium">{review.author}</h4>
                  <p className="text-white/40 text-xs uppercase tracking-widest">{review.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
