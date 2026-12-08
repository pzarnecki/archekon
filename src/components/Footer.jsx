import { Facebook, Instagram, Linkedin } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer" id="social">
      <div className="container footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <a href="#home" className="logo footer-logo">
              Archekon<span className="dot">.</span>
            </a>
            <p className="footer-desc">
              Pracownia Archeologiczno-Konserwatorska Paweł Rozwód.<br />
              Nadzory archeologiczne i badania ratownicze na terenie Dolnego Śląska i Opolszczyzny.
            </p>
          </div>

          <div className="footer-nav-col">
            <h3 className="footer-title">Nawigacja</h3>
            <ul className="footer-links">
              <li><a href="#about">O pracowni</a></li>
              <li><a href="#services">Oferta badań</a></li>
              <li><a href="#process">Przebieg współpracy</a></li>
              <li><a href="#gallery">Realizacje</a></li>
              <li><a href="#faq">Pytania inwestorów</a></li>
              <li><a href="#contact">Kontakt</a></li>
            </ul>
          </div>

          <div className="footer-socials">
            <h3 className="footer-title">W sieci</h3>
            <div className="social-icons">
              <a
                href="#contact"
                className="social-icon"
                aria-label="Archekon na Facebooku – przejdź do sekcji kontaktu"
              >
                <Facebook size={20} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="social-icon"
                aria-label="Archekon na Instagramie – przejdź do sekcji kontaktu"
              >
                <Instagram size={20} aria-hidden="true" />
              </a>
              <a
                href="#contact"
                className="social-icon"
                aria-label="Archekon na LinkedIn – przejdź do sekcji kontaktu"
              >
                <Linkedin size={20} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            &copy; {new Date().getFullYear()} Archekon – Pracownia Archeologiczno-Konserwatorska Paweł Rozwód
            (ul. Żeromskiego 4B, 56-420 Bierutów, NIP: 911-185-56-95). Wszelkie prawa zastrzeżone.
          </p>
          <p className="footer-credits">
            Fotografia profilu wykopu w sekcji głównej: C. Sarjeant (Wikimedia Commons, licencja CC BY-SA 4.0).
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
