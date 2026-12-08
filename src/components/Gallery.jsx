import { useState } from 'react';
import { Maximize2 } from 'lucide-react';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import './Gallery.css';

import excavationGridAvif from '../assets/excavation_grid.avif';
import excavationGridWebp from '../assets/excavation_grid.webp';
import medievalRuinsAvif from '../assets/medieval_ruins.avif';
import medievalRuinsWebp from '../assets/medieval_ruins.webp';
import archeologicalDocAvif from '../assets/archeological_documentation.avif';
import archeologicalDocWebp from '../assets/archeological_documentation.webp';
import artifactUncoveringAvif from '../assets/artifact_uncovering.avif';
import artifactUncoveringWebp from '../assets/artifact_uncovering.webp';

const IMAGES = [
  {
    src: excavationGridWebp,
    avif: excavationGridAvif,
    alt: 'Wykop archeologiczny z wytyczoną siatką pomiarową i niwelatorem w terenie',
  },
  {
    src: medievalRuinsWebp,
    avif: medievalRuinsAvif,
    alt: 'Odsłonięte relikty ceglano-kamiennych fundamentów podczas badań ratowniczych',
  },
  {
    src: archeologicalDocWebp,
    avif: archeologicalDocAvif,
    alt: 'Sporządzanie rysunkowej dokumentacji polowej wykopu w skali pomiarowej',
  },
  {
    src: artifactUncoveringWebp,
    avif: artifactUncoveringAvif,
    alt: 'Precyzyjne oczyszczanie zabytkowego fragmentu ceramiki w warstwie kulturowej',
  },
];

const Gallery = () => {
  const [index, setIndex] = useState(-1);

  return (
    <section className="gallery section" id="gallery">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Prace terenowe</span>
          <h2 className="section-title">Dokumentacja i Badania Wykopaliskowe</h2>
        </div>

        <div className="gallery-grid">
          {IMAGES.map((img, i) => (
            <button
              type="button"
              className="gallery-item"
              key={img.src}
              onClick={() => setIndex(i)}
              aria-label={`Powiększ zdjęcie: ${img.alt}`}
            >
              <picture>
                <source type="image/avif" srcSet={img.avif} />
                <img
                  src={img.src}
                  alt={img.alt}
                  width="960"
                  height="960"
                  loading="lazy"
                  decoding="async"
                  className="gallery-img"
                />
              </picture>
              <span className="gallery-zoom-badge" aria-hidden="true">
                <Maximize2 size={18} />
              </span>
            </button>
          ))}
        </div>
      </div>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={IMAGES}
      />
    </section>
  );
};

export default Gallery;
