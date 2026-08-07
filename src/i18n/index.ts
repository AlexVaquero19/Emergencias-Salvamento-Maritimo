import { es } from './es';
import { en } from './en';
import type { TranslationKey } from './es';

export type Lang = 'es' | 'en';
export const defaultLang: Lang = 'es';
export const supportedLangs: Lang[] = ['es', 'en'];

const translations: Record<Lang, Record<TranslationKey, string>> = { es, en };

/**
 * Returns a `t(key)` function scoped to the given language.
 * Optionally interpolates `{placeholder}` tokens in the string.
 */
export function useTranslations(lang: Lang) {
  return function t(key: TranslationKey, vars?: Record<string, string | number>): string {
    let str: string = translations[lang]?.[key] ?? translations[defaultLang][key] ?? key;
    if (vars) {
      for (const [k, v] of Object.entries(vars)) {
        str = str.replaceAll(`{${k}}`, String(v));
      }
    }
    return str;
  };
}

/** Detect lang from an Astro URL pathname, e.g. /en/estadisticas/ → 'en' */
export function getLangFromUrl(url: URL): Lang {
  const [, first] = url.pathname.split('/').filter(Boolean);
  if ((supportedLangs as string[]).includes(first)) return first as Lang;
  // Handle base path: /Emergencias-Salvamento-Maritimo/en/...
  const segments = url.pathname.split('/').filter(Boolean);
  for (const seg of segments) {
    if ((supportedLangs as string[]).includes(seg)) return seg as Lang;
  }
  return defaultLang;
}

/** Given the current lang, return the path for the other lang. */
export function getAltLangPath(url: URL, base: string): string {
  const path = url.pathname.replace(base, '').replace(/^\//, '');
  const segments = path.split('/');
  const currentLang = segments[0] as Lang;
  const rest = (supportedLangs as string[]).includes(currentLang) ? segments.slice(1) : segments;
  const altLang: Lang = currentLang === 'en' ? 'es' : 'en';
  return `${base}/${altLang}/${rest.join('/')}`.replace(/\/+$/, '/');
}
