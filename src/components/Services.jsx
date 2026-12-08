import { FileCheck2, Shovel, Compass, BookOpen } from 'lucide-react';
import './Services.css';

const SERVICES = [
  {
    number: '01',
    icon: FileCheck2,
    title: 'Analizy Terenu i Formalności WUOZ',
    desc: 'Weryfikujemy status konserwatorski działki przed rozpoczęciem robót i przygotowujemy komplet wniosków o pozwolenie na prowadzenie badań archeologicznych.',
    points: ['Analiza MPZP i ewidencji zabytków', 'Wnioski i uzgodnienia z WUOZ', 'Programy badań archeologicznych'],
  },
  {
    number: '02',
    icon: Compass,
    title: 'Nadzory Archeologiczne nad Budową',
    desc: 'Prowadzimy bieżący nadzór archeologiczny podczas wykopów fundamentowych, prac drogowych oraz układania sieci wodociągowych, kanalizacyjnych i energetycznych.',
    points: ['Prace ziemne i liniowe (wod-kan)', 'Budowy domów jednorodzinnych', 'Szybkie wejście na plac budowy'],
  },
  {
    number: '03',
    icon: Shovel,
    title: 'Ratownicze Badania Wykopaliskowe',
    desc: 'Realizujemy wyprzedzające i ratownicze badania wykopaliskowe oraz badania architektoniczno-archeologiczne na terenach dużych inwestycji komercyjnych i mieszkaniowych.',
    points: ['Hale magazynowe i centra logistyczne', 'Osiedla deweloperskie', 'Badania architektoniczno-archeologiczne'],
  },
  {
    number: '04',
    icon: BookOpen,
    title: 'Dokumentacja i Opracowania Końcowe',
    desc: 'Sporządzamy pełną dokumentację rysunkową, fotograficzną i opisową zgodną z wytycznymi konserwatorskimi, zabezpieczamy zabytki i składamy sprawozdanie końcowe.',
    points: ['Dokumentacja polowa i pomiarowa', 'Konserwacja pozyskanego materiału', 'Sprawozdanie do odbioru inwestycji'],
  },
];

const Services = () => {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="section-header">
          <span className="section-label">Zakres usług</span>
          <h2 className="section-title">Kompleksowa Obsługa Archeologiczna</h2>
          <p className="section-lead">
            Przejmujemy całość obowiązków konserwatorskich ciążących na inwestorze — od pierwszego pisma do urzędu po końcowe rozliczenie badań.
          </p>
        </div>

        <div className="services-grid">
          {SERVICES.map((svc) => {
            const Icon = svc.icon;
            return (
              <article className="service-card" key={svc.number}>
                <div className="service-card-top">
                  <div className="service-icon" aria-hidden="true">
                    <Icon size={24} />
                  </div>
                  <span className="service-number" aria-hidden="true">
                    {svc.number}
                  </span>
                </div>

                <h3 className="service-title">{svc.title}</h3>
                <p className="service-desc">{svc.desc}</p>

                <ul className="service-points">
                  {svc.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
