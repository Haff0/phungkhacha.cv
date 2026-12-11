import { Component, computed, input } from '@angular/core';
import type { Dict } from '../i18n/types';

@Component({
  selector: 'app-plan-progress',
  template: `
    <figure class="progress">
      <div class="bar" role="img" [attr.aria-label]="summary()">
        @for (p of parts(); track p.key) {
          <span class="seg" [class]="p.key" [style.width.%]="p.pct"></span>
        }
      </div>
      <figcaption>
        <ul class="legend">
          @for (p of parts(); track p.key) {
            <li>
              <span class="dot" [class]="p.key" aria-hidden="true"></span>
              <strong>{{ p.value }}</strong> {{ p.label }}
            </li>
          }
        </ul>
      </figcaption>
    </figure>
  `,
  styles: `
    .progress {
      margin: 0;
    }
    .bar {
      display: flex;
      gap: 3px;
      height: 0.75rem;
      border-radius: 999px;
      overflow: hidden;
    }
    .seg {
      display: block;
      height: 100%;
    }
    .verified {
      background: var(--accent);
    }
    .built {
      background: color-mix(in srgb, var(--accent) 45%, var(--surface-2));
    }
    .planned {
      background: var(--surface-2);
      border: 1px solid var(--border);
    }
    .legend {
      display: flex;
      flex-wrap: wrap;
      gap: var(--space-2) var(--space-5);
      padding: 0;
      margin-top: var(--space-3);
      list-style: none;
      font-size: var(--fs-sm);
      color: var(--muted);
    }
    .legend strong {
      color: var(--text);
      font-family: var(--font-mono);
    }
    .dot {
      display: inline-block;
      width: 0.65rem;
      height: 0.65rem;
      border-radius: 50%;
      margin-right: var(--space-1);
      vertical-align: middle;
    }
    @media print {
      .verified,
      .built,
      .planned {
        print-color-adjust: exact;
        -webkit-print-color-adjust: exact;
      }
    }
  `,
})
export class PlanProgress {
  readonly t = input.required<Dict>();
  readonly progress = input.required<{ verified: number; built: number; planned: number }>();

  protected readonly parts = computed(() => {
    const { verified, built, planned } = this.progress();
    const ui = this.t().ui;
    const total = verified + built + planned;
    return [
      { key: 'verified', label: ui.verified, value: verified },
      { key: 'built', label: ui.built, value: built },
      { key: 'planned', label: ui.planned, value: planned },
    ].map((p) => ({ ...p, pct: (p.value / total) * 100 }));
  });

  protected readonly summary = computed(() =>
    this.parts()
      .map((p) => `${p.label}: ${p.value}`)
      .join(', '),
  );
}
