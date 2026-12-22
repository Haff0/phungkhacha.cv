import { Component, DOCUMENT, afterNextRender, computed, effect, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Lang } from '../i18n/types';
import { dicts, homePath, otherLang } from '../i18n';
import { SeoService } from '../core/seo.service';
import { Shell } from '../layout/shell';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, Shell],
  template: `
    <app-shell [t]="t()" [altPath]="altPath()">
      <section class="container nf">
        <p class="code">404</p>
        <h1>{{ t().ui.notFoundTitle }}</h1>
        <p class="muted">{{ t().ui.notFoundText }}</p>
        <a class="btn btn-primary" [routerLink]="home()">{{ t().ui.goHome }}</a>
      </section>
    </app-shell>
  `,
  styles: `
    .nf {
      display: grid;
      justify-items: start;
      gap: var(--space-4);
      padding-block: var(--space-8);
      min-height: 60vh;
    }
    .code {
      font-family: var(--font-mono);
      font-size: var(--fs-2xl);
      font-weight: 700;
      color: var(--accent);
    }
  `,
})
export class NotFoundPage {
  private readonly doc = inject(DOCUMENT);
  private readonly seo = inject(SeoService);
  private readonly lang = signal<Lang>('en');

  protected readonly t = computed(() => dicts[this.lang()]);
  protected readonly home = computed(() => homePath(this.lang()));
  protected readonly altPath = computed(() => homePath(otherLang(this.lang())));

  constructor() {
    // One prerendered 404.html (English) serves every unknown URL, so the language
    // is only known in the browser.
    afterNextRender(() => {
      if (/^\/vi(\/|$)/.test(this.doc.location.pathname)) this.lang.set('vi');
    });
    effect(() => {
      const t = this.t();
      this.seo.update({ t, path: '/404', altPath: this.altPath(), title: t.ui.notFoundTitle, noindex: true });
    });
  }
}
