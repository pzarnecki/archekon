import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './Preloader.css';

const STEPS = [
  { limit: 20, text: 'Rozpoznanie georadarowe terenu...' },
  { limit: 45, text: 'Analiza warstw stratygraficznych...' },
  { limit: 70, text: 'Precyzyjne oczyszczanie zabytków...' },
  { limit: 90, text: 'Dokumentacja i rysunek pomiarowy...' },
  { limit: 100, text: 'Odkrywanie przeszłości...' }
];

const Preloader = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);
  const [activeStepText, setActiveStepText] = useState(STEPS[0].text);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    // Check if already shown in this session
    const hasBeenShown = sessionStorage.getItem('archekon_preloader_shown');
    if (hasBeenShown) {
      setIsVisible(false);
      if (onComplete) onComplete();
      return;
    }

    const duration = 2400; // total duration in ms
    const intervalTime = 30; // ms per step update
    const totalSteps = duration / intervalTime;
    const increment = 100 / totalSteps;

    const timer = setInterval(() => {
      setProgress((prev) => {
        const next = prev + increment;
        if (next >= 100) {
          clearInterval(timer);
          // Set active step text to final step
          setActiveStepText(STEPS[STEPS.length - 1].text);
          
          // Hold the "Gotowe!" state briefly for a premium feel
          setTimeout(() => {
            setIsVisible(false);
            sessionStorage.setItem('archekon_preloader_shown', 'true');
            if (onComplete) onComplete();
          }, 600);

          return 100;
        }

        // Determine current step text based on progress limits
        const currentStep = STEPS.find(step => next <= step.limit);
        if (currentStep) {
          setActiveStepText(currentStep.text);
        }

        return next;
      });
    }, intervalTime);

    return () => clearInterval(timer);
  }, [onComplete]);

  // SVG path for drawing a beautiful minimalist archaeological compass
  const iconPath = "M12 2v20M2 12h20M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm0 4a6 6 0 1 0 6 6 6 6 0 0 0-6-6zm0 2.5a3.5 3.5 0 1 0 3.5 3.5 3.5 3.5 0 0 0-3.5-3.5z";

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          className="preloader-overlay"
          initial={{ opacity: 1 }}
          exit={{ 
            opacity: 0,
            transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] } 
          }}
        >
          <motion.div 
            className="preloader-card"
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ 
              scale: 0.9, 
              opacity: 0,
              y: -20,
              transition: { duration: 0.5, ease: "easeInOut" }
            }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            {/* Compass Container */}
            <div className="preloader-icon-wrapper">
              <svg 
                viewBox="0 0 24 24" 
                className="preloader-compass"
                fill="none" 
                stroke="currentColor" 
                strokeWidth="1"
                strokeLinecap="round" 
                strokeLinejoin="round"
              >
                {/* Outer ring */}
                <motion.circle 
                  cx="12" 
                  cy="12" 
                  r="10" 
                  stroke="var(--primary)"
                  strokeWidth="1.2"
                  initial={{ pathLength: 0, rotate: -90 }}
                  animate={{ pathLength: 1, rotate: 270 }}
                  transition={{ duration: 2.2, ease: "easeInOut" }}
                />
                {/* Innermost center dot */}
                <circle cx="12" cy="12" r="1" fill="var(--primary)" />
                
                {/* Compass rose pointer - beautiful diamond shape */}
                <motion.path 
                  d="M12 4.5 L14 12 L12 19.5 L10 12 Z" 
                  fill="none" 
                  stroke="var(--primary)" 
                  strokeWidth="1.2"
                  initial={{ pathLength: 0, rotate: 0 }}
                  animate={{ pathLength: 1, rotate: 360 }}
                  transition={{ duration: 2.4, ease: "easeInOut" }}
                  style={{ transformOrigin: "12px 12px" }}
                />
                
                {/* Horizontal line */}
                <motion.line 
                  x1="5" 
                  y1="12" 
                  x2="19" 
                  y2="12" 
                  stroke="var(--primary)" 
                  strokeOpacity="0.4"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: 0.2 }}
                />
                
                {/* Vertical line */}
                <motion.line 
                  x1="12" 
                  y1="5" 
                  x2="12" 
                  y2="19" 
                  stroke="var(--primary)" 
                  strokeOpacity="0.4"
                  strokeWidth="1"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 1.5, delay: 0.4 }}
                />
                
                {/* Inner ticks for compass card */}
                <circle cx="12" cy="12" r="7" stroke="var(--primary)" strokeOpacity="0.25" strokeDasharray="2 4" strokeWidth="1" />
              </svg>
            </div>

            {/* Title / Studio Name */}
            <h3 className="preloader-title">Archekon</h3>
            <span className="preloader-subtitle">Pracownia Archeologiczno-Konserwatorska</span>

            {/* Dynamic Step Text */}
            <div className="preloader-status-container">
              <motion.p 
                key={activeStepText}
                className="preloader-status-text"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
              >
                {activeStepText}
              </motion.p>
            </div>

            {/* Custom Premium Progress Bar */}
            <div className="preloader-progress-bg">
              <motion.div 
                className="preloader-progress-bar"
                style={{ width: `${progress}%` }}
                transition={{ ease: "linear" }}
              />
            </div>
            
            {/* Percentage indicator */}
            <span className="preloader-percentage">{Math.round(progress)}%</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default Preloader;
