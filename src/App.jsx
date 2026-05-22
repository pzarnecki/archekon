import { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Gallery from './components/Gallery';
import BackgroundGL from './components/BackgroundGL';
import CookieBanner from './components/CookieBanner';
import Preloader from './components/Preloader';
import './App.css';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [preloaderActive, setPreloaderActive] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Manage body scroll lock while preloader is active
  useEffect(() => {
    if (preloaderActive) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [preloaderActive]);

  return (
    <div className="app-container">
      <Preloader onComplete={() => setPreloaderActive(false)} />
      <Helmet>
        <title>Archekon - Pracownia Archeologiczno-Konserwatorska | Nadzory Archeologiczne</title>
        <meta name="description" content="Archekon - profesjonalne nadzory archeologiczne i badania ratownicze. Mgr Paweł Rozwód. Kompleksowa obsługa inwestycji, krótki czas realizacji. Obszar dolnośląskie i opolskie." />
        <meta name="keywords" content="archeologia, nadzory archeologiczne, badania archeologiczne, wykopaliska archeologiczne, opinia konserwatorska, nadzór konserwatorski, archeolog dolnośląskie, archeolog opolskie, Bierutów" />
        <link rel="canonical" href="https://www.archekon.pl/" />
        
        {/* Open Graph / Facebook */}
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://www.archekon.pl/" />
        <meta property="og:title" content="Archekon - Pracownia Archeologiczno-Konserwatorska" />
        <meta property="og:description" content="Profesjonalne nadzory archeologiczne i badania ratownicze. Mgr Paweł Rozwód. Sprawny przebieg inwestycji." />
        <meta property="og:image" content="https://www.archekon.pl/assets/medieval_ruins.png" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:url" content="https://www.archekon.pl/" />
        <meta property="twitter:title" content="Archekon - Pracownia Archeologiczno-Konserwatorska" />
        <meta property="twitter:description" content="Profesjonalne nadzory archeologiczne i badania ratownicze na obszarze dolnośląskiego i opolskiego." />
        <meta property="twitter:image" content="https://www.archekon.pl/assets/medieval_ruins.png" />
      </Helmet>
      <BackgroundGL />
      <Header scrolled={scrolled} />
      <main style={{ position: 'relative', zIndex: 1 }}>
        <Hero />
        <About />
        <Services />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      <CookieBanner />
    </div>
  );
}

export default App;
