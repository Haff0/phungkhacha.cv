import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { en } from '../i18n/en';
import { SeoService } from '../core/seo.service';
import { Shell } from '../layout/shell';

@Component({
  selector: 'app-not-found-page',
  imports: [RouterLink, Shell],
  template: `
    <app-shell [t]="t" altPath="/vi">
      <section class="container nf">
        <p class="code">404</p>
        <h1>{{ t.ui.notFoundTitle }}</h1>
        <p class="muted">{{ t.ui.notFoundText }}</p>
        <a class="btn btn-primary" routerLink="/">{{ t.ui.goHome }}</a>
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
  protected readonly t = en;

  constructor() {
    inject(SeoService).update({ t: en, path: '/404', altPath: '/vi', title: en.ui.notFoundTitle });
  }
}
