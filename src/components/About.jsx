import { Compass, Clock, MapPin } from 'lucide-react';
import aboutAvif from '../assets/about_excavation.avif';
import aboutWebp from '../assets/about_excavation.webp';
import './About.css';

const About = () => {
  return (
    <section className="about section" id="about">
      <div className="container">
        <div className="about-grid">
          <div className="about-image-wrapper">
            <div className="about-image-decoration" aria-hidden="true" />
            <picture>
              <source type="image/avif" srcSet={aboutAvif} />
              <img
                src={aboutWebp}
                alt="Archeolog oczyszczający kamienne relikty muru w wykopie badawczym"
                width="800"
                height="800"
                loading="lazy"
                decoding="async"
                className="about-image"
              />
            </picture>
          </div>

          <div className="about-content">
            <div className="section-header section-header--left">
              <span className="section-label">O pracowni</span>
              <h2 className="section-title">Twoja inwestycja bez opóźnień</h2>
            </div>

            <p className="about-text">
              <strong>Archekon Pracownia Archeologiczno-Konserwatorska</strong> z siedzibą w Bierutowie prowadzi
              nadzory archeologiczne oraz ratownicze badania wykopaliskowe na obszarach objętych ochroną konserwatorską.
            </p>
            <p className="about-text">
              Pracowaliśmy przy budowie hal magazynowych i centrów logistycznych we Wrocławiu i Kobierzycach,
              osiedli mieszkaniowych, sieci wodociągowo-kanalizacyjnych (m.in. gm. Długołęka, Wrocław, Bierutów, Wołczyn, Lewin Brzeski)
              oraz domów jednorodzinnych dla inwestorów prywatnych.
            </p>

            <div className="features">
              <div className="feature">
                <div className="feature-icon" aria-hidden="true">
                  <Compass size={22} />
                </div>
                <div>
                  <h3 className="feature-title">Inwestycje przemysłowe, liniowe i prywatne</h3>
                  <p className="feature-desc">
                    Doświadczenie na dużych placach budów logistycznych, inwestycjach deweloperskich oraz działkach jednorodzinnych.
                  </p>
                </div>
              </div>

              <div className="feature">
                <div className="feature-icon" aria-hidden="true">
                  <Clock size={22} />
                </div>
                <div>
                  <h3 className="feature-title">Poszanowanie czasu i budżetu</h3>
                  <p className="feature-desc">
                    Sprawna organizacja prac terenowych i gabinetowych tak, aby nie blokować sprzętu ani harmonogramu wykonawcy.
                  </p>
                </div>
              </div>

              <div className="feature">
                <div className="feature-icon" aria-hidden="true">
                  <MapPin size={22} />
                </div>
                <div>
                  <h3 className="feature-title">Mobilna praca bezpośrednio w terenie</h3>
                  <p className="feature-desc">
                    Dojeżdżamy bezpośrednio na miejsce inwestycji w całym województwie dolnośląskim i opolskim.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
