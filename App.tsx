
import React, { useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import MenuPreview from './components/MenuPreview';
import Reviews from './components/Reviews';
import Contact from './components/Contact';
import Footer from './components/Footer';
import MobileStickyCTA from './components/MobileStickyCTA';

const App: React.FC = () => {
  useEffect(() => {
    // Smooth scroll handling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if (!targetId || targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
          targetElement.scrollIntoView({
            behavior: 'smooth'
          });
        }
      });
    });
  }, []);

  return (
    <div className="relative min-h-screen bg-[#121212] text-white selection:bg-[#d4af37] selection:text-[#121212]">
      <Header />
      
      <main>
        <Hero />
        <About />
        <MenuPreview />
        <Reviews />
        <Contact />
      </main>

      <Footer />
      <MobileStickyCTA />
    </div>
  );
};

export default App;
