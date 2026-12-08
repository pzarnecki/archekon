import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import './CookieBanner.css';

const CookieBanner = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const hasAccepted = localStorage.getItem('cookiesAccepted');
    if (!hasAccepted) {
      const timer = setTimeout(() => setIsVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem('cookiesAccepted', 'true');
    setIsVisible(false);
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          className="cookie-banner"
          aria-label="Informacja o pamięci lokalnej przeglądarki"
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
        >
          <div className="cookie-content">
            <p>
              Strona wykorzystuje techniczną pamięć przeglądarki wyłącznie w celu prawidłowego działania serwisu
              i zapamiętania Twoich ustawień (bez zewnętrznych skryptów śledzących i reklamowych).
            </p>
            <div className="cookie-buttons">
              <button type="button" onClick={handleAccept} className="btn-primary cookie-btn">
                Rozumiem i akceptuję
              </button>
              <button
                type="button"
                onClick={() => setIsVisible(false)}
                className="cookie-close"
                aria-label="Zamknij komunikat"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default CookieBanner;
