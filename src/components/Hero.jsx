import { ArrowRight, Phone } from 'lucide-react';
import { motion } from 'framer-motion';
import heroAvif from '../assets/hero_stratigraphy.avif';
import heroWebp from '../assets/hero_stratigraphy.webp';
import heroMobileWebp from '../assets/hero_stratigraphy_mobile.webp';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero" id="home">
      <picture className="hero-bg-picture" aria-hidden="true">
        <source type="image/avif" srcSet={heroAvif} />
        <source media="(max-width: 639px)" type="image/webp" srcSet={heroMobileWebp} />
        <img
          src={heroWebp}
          alt=""
          width="1280"
          height="962"
          fetchPriority="high"
          decoding="async"
          className="hero-bg-img"
        />
      </picture>
      <div className="hero-overlay" aria-hidden="true" />

      <div className="container hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0.01, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero-subtitle">
            Pracownia Archeologiczno-Konserwatorska • Paweł Rozwód
          </span>

          <h1 className="hero-title">
            Nadzory i badania archeologiczne dla inwestycji
          </h1>

          <p className="hero-description">
            Kompleksowa obsługa konserwatorska budów na terenie województwa dolnośląskiego i opolskiego.
            Prowadzimy formalności z WUOZ, nadzory ziemne oraz badania ratownicze sprawnie i bez wstrzymywania harmonogramu prac.
          </p>

          <div className="hero-actions">
            <a href="#contact" className="btn-primary">
              Zapytaj o wycenę <ArrowRight size={19} aria-hidden="true" />
            </a>
            <a href="tel:+48535189289" className="btn-outline hero-btn-outline">
              <Phone size={18} aria-hidden="true" />
              Zadzwoń: 535 189 289
            </a>
          </div>

          <div className="hero-features-bar">
            <div className="hero-feature">
              <span className="hero-feature-title">Wrocław, Kobierzyce, Bierutów</span>
              <span className="hero-feature-desc">Hale logistyczne, osiedla i domy jednorodzinne</span>
            </div>
            <div className="hero-feature">
              <span className="hero-feature-title">Dolnośląskie i Opolskie</span>
              <span className="hero-feature-desc">Długołęka, Wołczyn, Lewin Brzeski i cały region</span>
            </div>
            <div className="hero-feature">
              <span className="hero-feature-title">Pełna procedura WUOZ</span>
              <span className="hero-feature-desc">Od wniosku o pozwolenie po sprawozdanie końcowe</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
