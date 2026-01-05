
import React from 'react';
import { RESTAURANT_INFO } from '../constants';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-[#1a1c1e]">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div className="space-y-12">
            <div>
              <span className="text-[#d4af37] text-sm uppercase tracking-[0.3em] font-medium mb-3 block">Find Us</span>
              <h2 className="text-4xl md:text-5xl font-serif text-white mb-8">Location & Contact</h2>
              <p className="text-white/60 text-lg font-light max-w-md">
                Experience refined dining in a cozy atmosphere. We are easily accessible and ready to welcome you.
              </p>
            </div>

            <div className="space-y-8">
              <div className="flex items-start space-x-6 group">
                <div className="bg-[#d4af37]/10 p-4 rounded-sm text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#121212] transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[#d4af37] text-xs uppercase tracking-widest mb-1">Our Address</h4>
                  <p className="text-white text-lg font-light">{RESTAURANT_INFO.address}</p>
                  <p className="text-white/40 text-sm mt-1">{RESTAURANT_INFO.location}</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="bg-[#d4af37]/10 p-4 rounded-sm text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#121212] transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[#d4af37] text-xs uppercase tracking-widest mb-1">Phone Number</h4>
                  <p className="text-white text-lg font-light">{RESTAURANT_INFO.phone}</p>
                  <p className="text-white/40 text-sm mt-1">Available for reservations & enquiries</p>
                </div>
              </div>

              <div className="flex items-start space-x-6 group">
                <div className="bg-[#d4af37]/10 p-4 rounded-sm text-[#d4af37] group-hover:bg-[#d4af37] group-hover:text-[#121212] transition-all duration-300">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-[#d4af37] text-xs uppercase tracking-widest mb-1">Opening Hours</h4>
                  <p className="text-white text-lg font-light">Mon - Sun: 10:00 AM - 11:00 PM</p>
                  <p className="text-white/40 text-sm mt-1">Kitchen closes 30 mins before closing</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
               <a 
                href={RESTAURANT_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#d4af37] text-[#121212] px-8 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-[#c5a059] transition-all text-center"
              >
                Get Directions
              </a>
              <a 
                href={`tel:${RESTAURANT_INFO.phone}`}
                className="border border-white/20 text-white px-8 py-4 text-xs font-bold tracking-[0.2em] uppercase hover:bg-white/5 transition-all text-center"
              >
                Call Jupiter Restaurant
              </a>
            </div>
          </div>

          <div className="h-[400px] lg:h-full min-h-[500px] grayscale contrast-125 opacity-80 hover:grayscale-0 hover:opacity-100 transition-all duration-700 rounded-sm overflow-hidden border border-white/5 shadow-2xl">
            <iframe 
              src={`https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15891.956041130612!2d6.980000!3d4.850000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1069cef900000001%3A0x0!2sJupiter%20Restaurant!5e0!3m2!1sen!2sng!4v1716300000000!5m2!1sen!2sng`}
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
