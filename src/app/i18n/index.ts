import type { Dict, Lang } from './types';
import { en } from './en';
import { vi } from './vi';

export const SITE_URL = 'https://phungkhacha.cv';

export const dicts: Record<Lang, Dict> = { en, vi };

/** Router path of the home page for a language: "/" or "/vi". */
export function homePath(lang: Lang): string {
  return lang === 'en' ? '/' : '/vi';
}

/** CV PDF of a language, written after the build by scripts/cv-pdf.mjs. */
export function cvPdfPath(lang: Lang): string {
  return `/phung-khac-ha-cv-${lang}.pdf`;
}

export function projectPath(lang: Lang, slug: string): string {
  return `${lang === 'en' ? '' : '/vi'}/projects/${slug}`;
}

export function otherLang(lang: Lang): Lang {
  return lang === 'en' ? 'vi' : 'en';
}

/** Absolute URL as GitHub Pages serves it (directory URLs end with "/"). */
export function absoluteUrl(path: string): string {
  return SITE_URL + (path.endsWith('/') ? path : `${path}/`);
}
