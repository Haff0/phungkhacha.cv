import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import type { Dict } from '../i18n/types';
import { SITE_URL, absoluteUrl, otherLang } from '../i18n';

export interface SeoOptions {
  t: Dict;
  /** Router path of this page, e.g. "/vi/projects/x". */
  path: string;
  /** Router path of the same page in the other language. */
  altPath: string;
  title?: string;
  description?: string;
  jsonLd?: Record<string, unknown>;
  /** Keep the page out of search results (404): no canonical or hreflang either. */
  noindex?: boolean;
}

/** Sets title, meta, canonical/hreflang links, <html lang> and JSON-LD. Works during prerender. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  update({ t, path, altPath, title, description, jsonLd, noindex }: SeoOptions): void {
    const pageTitle = title ? `${title} · ${t.person.name}` : t.meta.title;
    const desc = description ?? t.meta.description;
    const url = absoluteUrl(path);

    this.doc.documentElement.lang = t.lang;
    this.title.setTitle(pageTitle);
    this.meta.updateTag({ name: 'description', content: desc });
    this.meta.updateTag({ property: 'og:type', content: 'website' });
    this.meta.updateTag({ property: 'og:title', content: pageTitle });
    this.meta.updateTag({ property: 'og:description', content: desc });
    this.meta.updateTag({ property: 'og:url', content: url });
    this.meta.updateTag({ property: 'og:locale', content: t.lang === 'en' ? 'en_GB' : 'vi_VN' });
    this.meta.updateTag({ property: 'og:site_name', content: t.person.name });
    this.meta.updateTag({ property: 'og:image', content: `${SITE_URL}/og-${t.lang}.png` });
    this.meta.updateTag({ property: 'og:image:type', content: 'image/png' });
    this.meta.updateTag({ property: 'og:image:width', content: '1200' });
    this.meta.updateTag({ property: 'og:image:height', content: '630' });
    this.meta.updateTag({ property: 'og:image:alt', content: `${t.person.name} · ${t.person.role}` });
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });

    this.setJsonLd(jsonLd);

    if (noindex) {
      this.meta.updateTag({ name: 'robots', content: 'noindex' });
      this.doc.head.querySelectorAll('link[data-seo]').forEach((link) => link.remove());
      return;
    }
    this.meta.removeTag('name="robots"');
    this.setLink('canonical', { rel: 'canonical', href: url });
    this.setLink('alt-self', { rel: 'alternate', hreflang: t.lang, href: url });
    this.setLink('alt-other', { rel: 'alternate', hreflang: otherLang(t.lang), href: absoluteUrl(altPath) });
  }

  private setLink(id: string, attrs: Record<string, string>): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>(`link[data-seo="${id}"]`);
    if (!link) {
      link = this.doc.createElement('link');
      link.setAttribute('data-seo', id);
      this.doc.head.appendChild(link);
    }
    for (const [k, v] of Object.entries(attrs)) link.setAttribute(k, v);
  }

  private setJsonLd(data?: Record<string, unknown>): void {
    const existing = this.doc.head.querySelector('script[data-seo="ld"]');
    if (!data) {
      existing?.remove();
      return;
    }
    const script = existing ?? this.doc.createElement('script');
    script.setAttribute('type', 'application/ld+json');
    script.setAttribute('data-seo', 'ld');
    script.textContent = JSON.stringify(data);
    if (!existing) this.doc.head.appendChild(script);
  }
}
