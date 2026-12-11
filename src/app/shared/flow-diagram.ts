import { Component, input } from '@angular/core';

/** Left-to-right flow of labelled steps; becomes a vertical list on narrow screens. */
@Component({
  selector: 'app-flow-diagram',
  template: `
    <ol class="flow" [attr.aria-label]="label()">
      @for (step of steps(); track $index; let i = $index, first = $first, last = $last) {
        <li class="step" [class.edge]="first || last" [class.last]="last">
          <span class="num">{{ (i + 1).toString().padStart(2, '0') }}</span>
          <span>{{ step }}</span>
        </li>
      }
    </ol>
  `,
  styles: `
    .flow {
      list-style: none;
      padding: 0;
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(9.5rem, 1fr));
      gap: var(--space-5) var(--space-6);
    }
    .step {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: var(--space-2);
      padding: var(--space-4);
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      font-size: var(--fs-sm);
      font-weight: 600;
      line-height: 1.35;
    }
    .step.edge {
      border-color: var(--accent);
      background: var(--accent-soft);
    }
    .num {
      font-family: var(--font-mono);
      font-size: var(--fs-xs);
      font-weight: 400;
      color: var(--accent);
    }
    .step:not(.last)::after {
      content: '→';
      position: absolute;
      right: calc(-1 * var(--space-6) / 2 - 0.4em);
      top: 50%;
      transform: translateY(-50%);
      color: var(--muted);
      font-size: var(--fs-md);
    }
    @media (max-width: 640px) {
      .flow {
        grid-template-columns: 1fr;
      }
      .step:not(.last)::after {
        content: '↓';
        right: auto;
        left: var(--space-5);
        top: auto;
        bottom: calc(-1 * var(--space-5) + 0.05em);
        transform: none;
      }
    }
    @media print {
      .step::after {
        display: none;
      }
    }
  `,
})
export class FlowDiagram {
  readonly steps = input.required<string[]>();
  readonly label = input.required<string>();
}
