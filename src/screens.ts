import type { ImageMetadata } from 'astro';
import type { Locale } from './i18n';

const files = import.meta.glob<{ default: ImageMetadata }>('./assets/screens/*/*.png', { eager: true });

export type Shot = 'active' | 'workout' | 'history' | 'records' | 'stats';

/** An app screenshot in the page's language, falling back to English. */
export function screen(locale: Locale, shot: Shot): ImageMetadata {
  const found = files[`./assets/screens/${locale}/${shot}.png`] ?? files[`./assets/screens/en/${shot}.png`];
  if (!found) throw new Error(`Missing screenshot ${shot}`);
  return found.default;
}
