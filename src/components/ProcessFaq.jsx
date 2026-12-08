import './ProcessFaq.css';

const FAQ_ITEMS = [
  {
    q: 'Kiedy inwestor musi zapewnić nadzór lub badania archeologiczne?',
    a: 'Obowiązek powstaje, gdy działka leży w strefie ochrony konserwatorskiej zapisanej w Miejscowym Planie Zagospodarowania Przestrzennego (MPZP), w pobliżu zewidencjonowanego stanowiska archeologicznego lub gdy nakazuje to decyzja o warunkach zabudowy bądź opinia Wojewódzkiego Urzędu Ochrony Zabytków (WUOZ).',
  },
  {
    q: 'Czy nadzór archeologiczny wstrzymuje prace koparki i opóźnia budowę?',
    a: 'W zdecydowanej większości przypadków nadzór prowadzony jest równolegle z planowymi robotami ziemnymi wykonawcy. Archeolog dokumentuje profil wykopu na bieżąco, dzięki czemu sprzęt budowlany pracuje zgodnie z harmonogramem, a koszty badań pozostają przewidywalne.',
  },
  {
    q: 'Kto składa wniosek o pozwolenie konserwatorskie na badania?',
    a: 'Przygotowujemy kompletny wniosek wraz z programem badań oraz wymaganymi załącznikami mapowymi w imieniu inwestora i prowadzimy sprawę przed Dolnośląskim lub Opolskim Wojewódzkim Konserwatorem Zabytków.',
  },
  {
    q: 'Na jakim obszarze realizujecie nadzory i wykopaliska?',
    a: 'Działamy mobilnie na terenie całego województwa dolnośląskiego i opolskiego — regularnie obsługujemy inwestycje m.in. we Wrocławiu, Kobierzycach, Długołęce, Bierutowie, Oleśnicy, Oławie, Wołczynie, Lewinie Brzeskim, Brzegu oraz Opolu.',
  },
];

const STEPS = [
  {
    step: 'Krok 1',
    title: 'Weryfikacja działki i wniosek do WUOZ',
    desc: 'Przesyłasz numer działki lub decyzję administracyjną. Sprawdzamy wymogi konserwatorskie, przedstawiamy wycenę i składamy wniosek o pozwolenie na badania.',
  },
  {
    step: 'Krok 2',
    title: 'Nadzór lub badania zgrane z budową',
    desc: 'Stawiamy się na placu budowy w terminie robót ziemnych. Prowadzimy nadzór i pomiary terenowe sprawnie, z poszanowaniem czasu ekip wykonawczych.',
  },
  {
    step: 'Krok 3',
    title: 'Sprawozdanie końcowe do odbioru',
    desc: 'Opracowujemy dokumentację konserwatorską oraz wyniki badań i przekazujemy sprawozdanie do WUOZ, zamykając formalności niezbędne przy odbiorze inwestycji.',
  },
];

const ProcessFaq = () => {
  return (
    <>
      <section className="process section" id="process">
        <div className="container">
          <div className="section-header">
            <span className="section-label">Przebieg współpracy</span>
            <h2 className="section-title">Od Formalności po Odbiór Konserwatorski</h2>
          </div>

          <ol className="process-grid">
            {STEPS.map((item) => (
              <li className="process-step" key={item.step}>
                <span className="process-badge">{item.step}</span>
                <h3 className="process-title">{item.title}</h3>
                <p className="process-desc">{item.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="faq section" id="faq" aria-labelledby="faq-heading">
        <div className="container faq-container">
          <div className="section-header">
            <span className="section-label">Pytania inwestorów</span>
            <h2 className="section-title" id="faq-heading">
              Najczęstsze Pytania o Nadzór Archeologiczny
            </h2>
          </div>

          <div className="faq-list">
            {FAQ_ITEMS.map((item, idx) => (
              <details className="faq-item" key={item.q} open={idx === 0}>
                <summary className="faq-question">{item.q}</summary>
                <div className="faq-answer">
                  <p>{item.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default ProcessFaq;
