import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Building2 } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  const [statusMessage, setStatusMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    // Honeypot spam check
    if (data.get('website_url')) return;

    const name = (data.get('name') || '').toString().trim();
    const contactReply = (data.get('reply_contact') || '').toString().trim();
    const company = (data.get('company') || '').toString().trim();
    const location = (data.get('location') || '').toString().trim();
    const message = (data.get('message') || '').toString().trim();

    const subject = encodeURIComponent(
      `Zapytanie o wycenę badań${location ? ` – ${location}` : ''}`
    );
    const bodyLines = [
      `Imię i nazwisko: ${name}`,
      `Kontakt zwrotny (e-mail / telefon): ${contactReply}`,
      company ? `Firma / instytucja: ${company}` : null,
      location ? `Lokalizacja inwestycji / nr działki: ${location}` : null,
      '',
      'Opis inwestycji:',
      message,
    ].filter((line) => line !== null);

    const body = encodeURIComponent(bodyLines.join('\n'));
    window.location.href = `mailto:biuro@archekon.pl?subject=${subject}&body=${body}`;
    setStatusMessage(
      'Otworzyliśmy Twój program pocztowy z wypełnionym zapytaniem na adres biuro@archekon.pl. Możesz też zadzwonić bezpośrednio pod numer +48 535 189 289.'
    );
  };

  return (
    <section className="contact section" id="contact">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Kontakt i wycena</span>
          <h2 className="section-title">Skonsultuj Swoją Inwestycję</h2>
          <p className="section-lead contact-lead">
            Najszybciej ustalisz termin i koszt nadzoru telefonicznie lub wysyłając lokalizację działki na adres e-mail pracowni.
          </p>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3 className="contact-subtitle">Bezpośredni kontakt</h3>
            <p className="contact-desc">
              Obsługujemy inwestorów indywidualnych, firmy wykonawcze, biura projektowe i deweloperów w województwie dolnośląskim i opolskim.
            </p>

            <a href="tel:+48535189289" className="info-item info-item--link">
              <div className="info-icon" aria-hidden="true">
                <Phone size={22} />
              </div>
              <div>
                <span className="info-label">Telefon bezpośredni</span>
                <span className="info-text">+48 535 189 289</span>
              </div>
            </a>

            <a href="mailto:biuro@archekon.pl" className="info-item info-item--link">
              <div className="info-icon" aria-hidden="true">
                <Mail size={22} />
              </div>
              <div>
                <span className="info-label">Adres e-mail</span>
                <span className="info-text">biuro@archekon.pl</span>
              </div>
            </a>

            <div className="info-item">
              <div className="info-icon" aria-hidden="true">
                <MapPin size={22} />
              </div>
              <div>
                <span className="info-label">Siedziba pracowni</span>
                <p className="info-text">
                  Paweł Rozwód – Archekon<br />
                  ul. Żeromskiego 4B, 56-420 Bierutów
                </p>
              </div>
            </div>

            <div className="info-item">
              <div className="info-icon" aria-hidden="true">
                <Building2 size={22} />
              </div>
              <div>
                <span className="info-label">Dane rejestrowe</span>
                <p className="info-text info-text--muted">
                  NIP: 911-185-56-95 &bull; REGON: 021537270
                </p>
              </div>
            </div>
          </div>

          <form className="contact-form" onSubmit={handleSubmit} aria-labelledby="contact-form-heading">
            <h3 id="contact-form-heading" className="contact-form-title">
              Szybkie zapytanie o wycenę
            </h3>

            {/* Honeypot field hidden from assistive tech */}
            <div className="visually-hidden" aria-hidden="true">
              <label htmlFor="website_url">Nie wypełniaj tego pola</label>
              <input type="text" id="website_url" name="website_url" tabIndex={-1} autoComplete="off" />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="name">
                  Imię i nazwisko <span aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  autoComplete="name"
                  required
                  placeholder="np. Jan Kowalski"
                />
              </div>

              <div className="form-group">
                <label htmlFor="reply_contact">
                  Telefon lub e-mail zwrotny <span aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="reply_contact"
                  name="reply_contact"
                  autoComplete="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  placeholder="np. 600 100 200 lub jan@firma.pl"
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="company">Firma / Inwestor (opcjonalnie)</label>
                <input
                  type="text"
                  id="company"
                  name="company"
                  autoComplete="organization"
                  placeholder="Nazwa firmy"
                />
              </div>

              <div className="form-group">
                <label htmlFor="location">
                  Miejscowość / nr działki <span aria-hidden="true">*</span>
                </label>
                <input
                  type="text"
                  id="location"
                  name="location"
                  autoComplete="address-level2"
                  required
                  placeholder="np. Kobierzyce, dz. 124/5"
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="message">
                Zakres planowanych prac <span aria-hidden="true">*</span>
              </label>
              <textarea
                id="message"
                name="message"
                rows="4"
                required
                placeholder="Krótki opis inwestycji (np. budowa domu, sieci wod-kan, hali, wymóg z decyzji WUOZ)..."
              />
            </div>

            <button type="submit" className="btn-primary form-submit">
              Przygotuj wiadomość e-mail <Send size={18} aria-hidden="true" />
            </button>

            <div className="form-status" role="status" aria-live="polite">
              {statusMessage && <p className="form-status-msg">{statusMessage}</p>}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
