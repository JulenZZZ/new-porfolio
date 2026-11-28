import {
  DEFAULT_LANG,
  OG_LOCALE,
  PAGE_SLUGS,
  SUPPORTED_LANGS,
  isLang,
  localizedPath,
  pageFromSlug,
  slugFor,
  translatePath,
} from './routes.i18n';

describe('routes.i18n', () => {
  it('supports pl, en and es with pl default', () => {
    expect([...SUPPORTED_LANGS]).toEqual(['pl', 'en', 'es']);
    expect(DEFAULT_LANG).toBe('pl');
  });

  it('maps per-lang og:locale values', () => {
    expect(OG_LOCALE).toEqual({ pl: 'pl_PL', en: 'en_US', es: 'es_ES' });
  });

  it('holds the frozen localized slugs', () => {
    expect(PAGE_SLUGS.about).toEqual({ pl: 'o-mnie', en: 'about', es: 'sobre-mi' });
    expect(PAGE_SLUGS.contact).toEqual({ pl: 'kontakt', en: 'contact', es: 'contacto' });
  });

  it('validates language tags', () => {
    expect(isLang('pl')).toBeTrue();
    expect(isLang('en')).toBeTrue();
    expect(isLang('es')).toBeTrue();
    expect(isLang('de')).toBeFalse();
    expect(isLang(null)).toBeFalse();
    expect(isLang(undefined)).toBeFalse();
  });

  it('round-trips slugs to pages in every language', () => {
    expect(pageFromSlug('o-mnie')).toBe('about');
    expect(pageFromSlug('about')).toBe('about');
    expect(pageFromSlug('kontakt')).toBe('contact');
    expect(pageFromSlug('contact')).toBe('contact');
    expect(pageFromSlug('sobre-mi')).toBe('about');
    expect(pageFromSlug('contacto')).toBe('contact');
    expect(pageFromSlug('portfolio')).toBeNull();
    expect(slugFor('about', 'pl')).toBe('o-mnie');
    expect(slugFor('contact', 'en')).toBe('contact');
  });

  it('builds localized page paths (project slugs stay neutral)', () => {
    expect(localizedPath('pl', '')).toBe('/pl');
    expect(localizedPath('en', 'about')).toBe('/en/about');
    expect(localizedPath('pl', 'about')).toBe('/pl/o-mnie');
    expect(localizedPath('en', 'portfolio')).toBe('/en/portfolio');
    expect(localizedPath('pl', 'contact')).toBe('/pl/kontakt');
  });

  it('switches the same page between languages', () => {
    expect(translatePath('/pl/o-mnie', 'en')).toBe('/en/about');
    expect(translatePath('/en/about', 'pl')).toBe('/pl/o-mnie');
    expect(translatePath('/pl/kontakt', 'en')).toBe('/en/contact');
    expect(translatePath('/pl', 'en')).toBe('/en');
    expect(translatePath('/en/portfolio/todo-list-app', 'pl')).toBe('/pl/portfolio/todo-list-app');
    expect(translatePath('/pl/portfolio', 'en')).toBe('/en/portfolio');
  });

  it('switches to and from the Spanish slugs', () => {
    expect(translatePath('/pl/o-mnie', 'es')).toBe('/es/sobre-mi');
    expect(translatePath('/es/sobre-mi', 'en')).toBe('/en/about');
    expect(translatePath('/es/contacto', 'pl')).toBe('/pl/kontakt');
    expect(translatePath('/en/portfolio/yourmed', 'es')).toBe('/es/portfolio/yourmed');
  });

  it('falls back to the target home for unknown shapes', () => {
    expect(translatePath('/', 'en')).toBe('/en');
    expect(translatePath('/de/irgendwas', 'pl')).toBe('/pl/irgendwas');
  });
});
