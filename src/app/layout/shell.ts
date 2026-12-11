import { Component, DOCUMENT, inject, input } from '@angular/core';
import type { Dict } from '../i18n/types';
import { Header } from './header';
import { Footer } from './footer';

/** Page frame: skip link, header, main landmark, footer. Pages project their content into it. */
@Component({
  selector: 'app-shell',
  imports: [Header, Footer],
  template: `
    <a class="skip-link" href="#main" (click)="skipToMain($event)">{{ t().ui.skip }}</a>
    <app-header [t]="t()" [altPath]="altPath()" />
    <main id="main" tabindex="-1">
      <ng-content />
    </main>
    <app-footer [t]="t()" />
  `,
  styles: `
    :host {
      display: block;
    }
    main:focus {
      outline: none;
    }
  `,
})
export class Shell {
  readonly t = input.required<Dict>();
  readonly altPath = input.required<string>();

  private readonly doc = inject(DOCUMENT);

  // A plain href="#main" would resolve against <base href="/"> and leave /vi.
  protected skipToMain(event: Event): void {
    event.preventDefault();
    this.doc.getElementById('main')?.focus();
  }
}
