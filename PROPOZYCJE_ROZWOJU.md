# Status Rozwoju Projektu Archekon (`archekon.pl`)

## Zrealizowane etapy
- [x] **Optymalizacja SEO i gotowość pod agentów AI (GEO):** statyczny prerendering pełnego HTML do `dist/index.html` na etapie buildu, graf Schema.org JSON-LD (`ProfessionalService` + `OfferCatalog` + `FAQPage`), pliki `llms.txt`, `robots.txt`, `sitemap.xml`, `og-image.jpg` i docelowe adresy `https://archekon.pl/`.
- [x] **Galeria z Lightboxem i optymalizacja obrazów (AVIF + WebP):** wszystkie zdjęcia lokalne przekonwertowane z PNG do nowoczesnych formatów AVIF i WebP, pełna obsługa klawiatury i powiększania (`yet-another-react-lightbox`).
- [x] **Wydajność i odchudzenie paczki JS:** zastąpienie ciężkiego `Three.js` natywnym, lekkim `Canvas 2D` z obsługą `prefers-reduced-motion`, skrócenie preloadera do ~1 s.
- [x] **Dostępność WCAG 2.2 AA (potwierdzona w Playwright + `axe-core`):** kontrast ≥ 4.5:1, nawigacja klawiaturą (`:focus-visible`, `skip-link`, `inert` w menu mobilnym), natywny akordeon FAQ (`<details>`).
- [x] **Kontakt bezpośredni i szybkie zapytanie:** klikalne połączenia `tel:+48535189289` i `mailto:biuro@archekon.pl` (również w nagłówku i pasku mobilnym) oraz formularz generujący gotową wiadomość e-mail bez potrzeby stawiania backendu.

## Opcjonalne zadania na przyszłość
1. **Podmiana zdjęć poglądowych na autentyczne fotografie klienta z badań terenowych** (gdy klient przekaże własny materiał zdjęciowy z wykopów na Dolnym Śląsku / Opolszczyźnie).
2. **Podpięcie bezpośrednich adresów profili społecznościowych** w stopce (`Footer.jsx`), jeśli pracownia uruchomi oficjalny fanpage na Facebooku lub profil LinkedIn.
3. **Ewentualna wysyłka formularza przez zewnętrzne API lub własny mikro-backend (Express)** — jeśli w przyszłości pojawi się potrzeba wysyłki bez otwierania klienta poczty.
