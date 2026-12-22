import { Component, input } from '@angular/core';
import type { Stat } from '../i18n/types';

@Component({
  selector: 'app-stat-grid',
  template: `
    <dl class="stats">
      @for (s of stats(); track s.label) {
        <div class="stat">
          <dt>{{ s.label }}</dt>
          <dd>{{ s.value }}</dd>
        </div>
      }
    </dl>
  `,
  styles: `
    .stats {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr));
      gap: var(--space-4);
      margin: 0;
    }
    .stat {
      display: flex;
      flex-direction: column-reverse;
      justify-content: flex-end;
      gap: var(--space-2);
      padding: var(--space-5);
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
    }
    dd {
      margin: 0;
      font-family: var(--font-mono);
      font-size: var(--fs-xl);
      font-weight: 700;
      color: var(--accent);
      letter-spacing: -0.02em;
    }
    dt {
      font-size: var(--fs-sm);
      color: var(--muted);
      line-height: 1.45;
    }
  `,
})
export class StatGrid {
  readonly stats = input.required<Stat[]>();
}
