/**
 * The viewer's current language.
 *
 * Pure model modules stay browser-free and take a `Locale` argument; components
 * read this rune-backed store so a language switch re-renders every label in
 * place. The standalone viewer initialises it from storage/browser language in
 * `main.ts`; an embedded host can call `setLocale` directly through the package
 * entry.
 */

import { detectLocale, LOCALE_STORAGE_KEY, type Locale } from './i18n';

let current = $state<Locale>('en');

function applyDocumentLang(): void {
  if (typeof document !== 'undefined') {
    document.documentElement.lang = current;
  }
}

export function initLocale(): Locale {
  current = detectLocale();
  applyDocumentLang();
  return current;
}

/** Reading this getter inside a component or derived value tracks changes. */
export function getLocale(): Locale {
  return current;
}

export function setLocale(next: Locale): void {
  if (next !== 'en' && next !== 'zh-CN') return;
  current = next;
  try {
    globalThis.localStorage?.setItem(LOCALE_STORAGE_KEY, next);
  } catch {
    // The language still changes for this page; storage is best-effort.
  }
  applyDocumentLang();
}

export function toggleLocale(): void {
  setLocale(current === 'zh-CN' ? 'en' : 'zh-CN');
}
