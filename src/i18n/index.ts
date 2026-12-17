import en from './en.json';
import fr from './fr.json';

export type Locale = 'en' | 'fr';
export type Page = 'home' | 'support' | 'privacy';

const strings = { en, fr } satisfies Record<Locale, typeof en>;

export function t(locale: Locale) {
  return strings[locale];
}

/** Fills `{name}` holes in a string. */
export function fill(text: string, values: Record<string, string | number>): string {
  return text.replace(/\{(\w+)\}/g, (hole, name: string) => String(values[name] ?? hole));
}

const slugs: Record<Page, string> = { home: '', support: 'support', privacy: 'privacy' };

/** The path of a page in a language: English at the root, French under /fr. */
export function pathTo(page: Page, locale: Locale): string {
  const slug = slugs[page];
  if (locale === 'en') return `/${slug}`;
  return slug ? `/fr/${slug}` : '/fr';
}

export const otherLocale = (locale: Locale): Locale => (locale === 'en' ? 'fr' : 'en');
