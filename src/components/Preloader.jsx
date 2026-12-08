import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Preloader.css';

const STEPS = [
  { limit: 35, text: 'Rozpoznanie strefy konserwatorskiej...' },
  { limit: 70, text: 'Analiza warstw stratygraficznych...' },
  { limit: 100, text: 'Przygotowanie dokumentacji badań...' },
];

const Preloader = ({ onComplete }) => {
  // Default to false on server / static prerender so crawlers & AI agents never see an overlay
  const [isVisible, setIsVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if (navigator.webdriver) return false;
    return !sessionStorage.getItem('archekon_preloader_shown');
  });
  const [progress, setProgress] = useState(0);
  const [activeStepText, setActiveStepText] = useState(STEPS[0].text);

  const finish = useCallback(() => {
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('archekon_preloader_shown', 'true');
    }
    setIsVisible(false);
    if (onComplete) onComplete();
  }, [onComplete]);

  useEffect(() => {
    if (!isVisible) {
      if (onComplete) onComplete();
      return;
    }

    const duration = 900;
    const intervalTime = 30;
    const increment = 100 / (duration / intervalTime);

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          setActiveStepText(STEPS[STEPS.length - 1].text);
          setTimeout(finish, 180);
          return 100;
        }
        const currentStep = STEPS.find((step) => next <= step.limit);
        if (currentStep) setActiveStepText(currentStep.text);
        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [isVisible, finish, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.aside
          className="preloader-overlay"
          aria-label="Wczytywanie strony Archekon"
          onClick={finish}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] } }}
        >
          <motion.div
            className="preloader-card"
            initial={{ scale: 0.97, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.96, opacity: 0, transition: { duration: 0.25 } }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <div className="preloader-icon-wrapper" aria-hidden="true">
              <svg
                viewBox="0 0 24 24"
                className="preloader-compass"
                fill="none"
                stroke="currentColor"
                strokeWidth="1"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <motion.circle
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="var(--primary)"
                  strokeWidth="1.2"
                  initial={{ pathLength: 0, rotate: -90 }}
                  animate={{ pathLength: 1, rotate: 180 }}
                  transition={{ duration: 0.85, ease: 'easeInOut' }}
                />
                <circle cx="12" cy="12" r="1" fill="var(--primary)" />
                <motion.path
                  d="M12 4.5 L14 12 L12 19.5 L10 12 Z"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="1.2"
                  initial={{ pathLength: 0, rotate: 0 }}
                  animate={{ pathLength: 1, rotate: 180 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                  style={{ transformOrigin: '12px 12px' }}
                />
                <circle cx="12" cy="12" r="7" stroke="var(--primary)" strokeOpacity="0.25" strokeDasharray="2 4" strokeWidth="1" />
              </svg>
            </div>

            <p className="preloader-title">Archekon</p>
            <span className="preloader-subtitle">Pracownia Archeologiczno-Konserwatorska</span>

            <div className="preloader-status-container">
              <p className="preloader-status-text">{activeStepText}</p>
            </div>

            <div className="preloader-progress-bg" aria-hidden="true">
              <div className="preloader-progress-bar" style={{ width: `${progress}%` }} />
            </div>
          </motion.div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
