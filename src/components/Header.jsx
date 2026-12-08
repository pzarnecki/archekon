import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import './Header.css';

const NAV_LINKS = [
  { label: 'O nas', href: '#about' },
  { label: 'Oferta', href: '#services' },
  { label: 'Współpraca', href: '#process' },
  { label: 'Realizacje', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Kontakt', href: '#contact' },
];

const Header = ({ scrolled }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : ''} ${isMobileMenuOpen ? 'menu-open' : ''}`}>
      <a href="#main-content" className="skip-link">
        Przejdź do treści głównej
      </a>

      <div className="container header-container">
        <a href="#home" className="logo">
          Archekon<span className="dot">.</span>
        </a>

        <nav className="desktop-nav" aria-label="Nawigacja główna">
          <ul className="nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="nav-link">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="tel:+48535189289" className="header-phone-cta">
            <Phone size={16} aria-hidden="true" />
            <span>535 189 289</span>
          </a>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
          aria-expanded={isMobileMenuOpen}
          aria-controls="mobile-menu"
          aria-label={isMobileMenuOpen ? 'Zamknij menu nawigacji' : 'Otwórz menu nawigacji'}
        >
          {isMobileMenuOpen ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`mobile-menu ${isMobileMenuOpen ? 'open' : ''}`}
        hidden={!isMobileMenuOpen}
        inert={!isMobileMenuOpen ? true : undefined}
      >
        <nav className="mobile-nav" aria-label="Menu mobilne">
          <ul className="mobile-nav-list">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="mobile-nav-link"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href="tel:+48535189289"
            className="btn-primary mobile-nav-call"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <Phone size={18} aria-hidden="true" />
            Zadzwoń: 535 189 289
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;
