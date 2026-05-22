import { useState } from 'react';
import { motion } from 'framer-motion';
import Lightbox from 'yet-another-react-lightbox';
import 'yet-another-react-lightbox/styles.css';
import './Gallery.css';

// Import wygenerowanych profesjonalnych zdjęć
import excavationGrid from '../assets/excavation_grid.png';
import medievalRuins from '../assets/medieval_ruins.png';
import archeologicalDocumentation from '../assets/archeological_documentation.png';
import artifactUncovering from '../assets/artifact_uncovering.png';

const Gallery = () => {
  const [index, setIndex] = useState(-1);

  const images = [
    {
      src: excavationGrid,
      alt: "Prace wykopaliskowe i siatka pomiarowa w terenie"
    },
    {
      src: medievalRuins,
      alt: "Odsłonięte murowane fundamenty historycznych budowli"
    },
    {
      src: archeologicalDocumentation,
      alt: "Sporządzanie profesjonalnej rysunkowej dokumentacji polowej"
    },
    {
      src: artifactUncovering,
      alt: "Precyzyjne oczyszczanie zabytkowej ceramiki z warstwy ziemi"
    }
  ];

  return (
    <section className="gallery section" id="gallery">
      <div className="container">
        <motion.div 
          className="section-header"
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Realizacje</span>
          <h2 className="section-title">Dokumentacja i Wykopaliska</h2>
        </motion.div>

        <div className="gallery-grid">
          {images.map((img, i) => (
            <motion.div 
              className="gallery-item" 
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              onClick={() => setIndex(i)}
            >
              <img src={img.src} alt={img.alt} className="gallery-img" />
              <div className="gallery-overlay">
                <span className="gallery-caption">{img.alt}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <Lightbox
        open={index >= 0}
        close={() => setIndex(-1)}
        index={index}
        slides={images}
      />
    </section>
  );
};

export default Gallery;
