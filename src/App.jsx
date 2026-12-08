import { useState, useEffect } from 'react';
import { MotionConfig } from 'framer-motion';
import { Phone, Mail } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import ProcessFaq from './components/ProcessFaq';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundGL from './components/BackgroundGL';
import CookieBanner from './components/CookieBanner';
import Preloader from './components/Preloader';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-container">
        <Preloader />
        <BackgroundGL />
        <Header scrolled={scrolled} />
        <main id="main-content" tabIndex={-1} style={{ position: 'relative', zIndex: 1 }}>
          <Hero />
          <About />
          <Services />
          <ProcessFaq />
          <Gallery />
          <Contact />
        </main>
        <Footer />
        <aside className="mobile-cta-bar" aria-label="Szybki kontakt mobilny">
          <a href="tel:+48535189289" className="mobile-cta-btn mobile-cta-btn--call">
            <Phone size={16} aria-hidden="true" />
            535 189 289
          </a>
          <a href="#contact" className="mobile-cta-btn mobile-cta-btn--quote">
            <Mail size={16} aria-hidden="true" />
            Wycena
          </a>
        </aside>
        <CookieBanner />
      </div>
    </MotionConfig>
  );
}

export default App;
