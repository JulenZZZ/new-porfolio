import { Navigation } from '../models/navigation';

/**
 * Site navigation (English). Mirrors the live-site links (Home, About,
 * Skills, Portfolio, Contact); Skills targets the Home skills section since
 * v1 has no dedicated Skills page. Paths follow the `/pl` + `/en` strategy.
 */
export const navigationEn: Navigation = {
  items: [
    {
      key: 'home',
      label: { pl: 'Strona główna', en: 'Home', es: 'Inicio' },
      path: { pl: '/pl', en: '/en', es: '/es' },
    },
    {
      key: 'about',
      label: { pl: 'O mnie', en: 'About', es: 'Sobre mí' },
      path: { pl: '/pl/o-mnie', en: '/en/about', es: '/es/sobre-mi' },
    },
    {
      key: 'portfolio',
      label: { pl: 'Portfolio', en: 'Portfolio', es: 'Portfolio' },
      path: { pl: '/pl/portfolio', en: '/en/portfolio', es: '/es/portfolio' },
    },
    {
      key: 'contact',
      label: { pl: 'Kontakt', en: 'Contact', es: 'Contacto' },
      path: { pl: '/pl/kontakt', en: '/en/contact', es: '/es/contacto' },
    },
  ],
};
