import { Component, input } from '@angular/core';
import type { Dict } from '../i18n/types';

@Component({
  selector: 'app-footer',
  template: `
    <footer class="site-footer no-print">
      <div class="container row">
        <p>© {{ year }} {{ t().person.name }}</p>
        <p class="muted">{{ t().ui.builtWith }}</p>
      </div>
    </footer>
  `,
  styles: `
    .site-footer {
      border-top: 1px solid var(--border);
      padding-block: var(--space-6);
      font-size: var(--fs-sm);
    }
    .row {
      display: flex;
      flex-wrap: wrap;
      justify-content: space-between;
      gap: var(--space-3);
    }
  `,
})
export class Footer {
  readonly t = input.required<Dict>();
  protected readonly year = new Date().getFullYear();
}
