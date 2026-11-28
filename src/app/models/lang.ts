/**
 * Language primitives shared by every model and data file.
 *
 * Supported languages: Polish (default), English and Spanish.
 * Authorial content uses {@link LocalText} (plain `{ pl, en, es }` objects)
 * instead of translation keys so translators edit TypeScript and a future
 * CMS can return the same shape unchanged.
 */
export type Lang = 'pl' | 'en' | 'es';

/** Authorial copy in every supported language. */
export interface LocalText {
  pl: string;
  en: string;
  es: string;
}

/** All supported languages, in default-first order. */
export const LANGS: readonly Lang[] = ['pl', 'en', 'es'];

/** Type guard for values coming from the router (`:lang` param). */
export function isLang(value: unknown): value is Lang {
  return value === 'pl' || value === 'en' || value === 'es';
}

/** Selects the copy for the active language from a {@link LocalText}. */
export function textIn(lang: Lang, text: LocalText): string {
  return text[lang];
}
