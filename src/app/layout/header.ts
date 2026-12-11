import { Component, DOCUMENT, computed, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Dict } from '../i18n/types';
import { homePath, otherLang } from '../i18n';

@Component({
  selector: 'app-header',
  imports: [RouterLink],
  template: `
    <header class="site-header no-print">
      <div class="container bar">
        <a class="brand" [routerLink]="home()">
          <span class="mark" aria-hidden="true">{{ initials() }}</span>
          <span class="brand-name">{{ t().person.name }}</span>
        </a>
        <nav aria-label="Primary">
          <ul>
            @for (l of links(); track l.fragment) {
              <li>
                <a [routerLink]="home()" [fragment]="l.fragment">{{ l.label }}</a>
              </li>
            }
          </ul>
        </nav>
        <div class="actions">
          <a
            class="icon-btn"
            [routerLink]="altPath()"
            [attr.hreflang]="other()"
            [attr.aria-label]="t().ui.switchLangLabel"
            >{{ t().ui.switchLang }}</a
          >
          <button
            class="icon-btn"
            type="button"
            (click)="toggleTheme()"
            [attr.aria-label]="t().ui.toggleTheme"
            [title]="t().ui.toggleTheme"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2" />
              <path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor" />
            </svg>
          </button>
        </div>
      </div>
    </header>
  `,
  styles: `
    .site-header {
      position: sticky;
      top: 0;
      z-index: 50;
      background: color-mix(in srgb, var(--bg) 85%, transparent);
      backdrop-filter: blur(10px);
      border-bottom: 1px solid var(--border);
    }
    .bar {
      height: var(--header-h);
      display: flex;
      align-items: center;
      gap: var(--space-5);
    }
    .brand {
      display: flex;
      align-items: center;
      gap: var(--space-3);
      color: var(--text);
      text-decoration: none;
      font-weight: 700;
      margin-right: auto;
    }
    .mark {
      display: grid;
      place-items: center;
      width: 2rem;
      height: 2rem;
      border-radius: 8px;
      background: var(--accent);
      color: var(--accent-contrast);
      font-family: var(--font-mono);
      font-size: var(--fs-xs);
    }
    nav ul {
      display: flex;
      gap: var(--space-5);
      list-style: none;
      padding: 0;
    }
    nav a {
      color: var(--muted);
      text-decoration: none;
      font-size: var(--fs-sm);
    }
    nav a:hover {
      color: var(--text);
    }
    .actions {
      display: flex;
      gap: var(--space-2);
    }
    .icon-btn {
      display: grid;
      place-items: center;
      min-width: 2.25rem;
      height: 2.25rem;
      padding: 0 var(--space-2);
      border: 1px solid var(--border);
      border-radius: 999px;
      background: var(--surface);
      color: var(--text);
      font: inherit;
      font-family: var(--font-mono);
      font-size: var(--fs-xs);
      font-weight: 600;
      text-decoration: none;
      cursor: pointer;
    }
    .icon-btn:hover {
      border-color: var(--accent);
      color: var(--text);
    }
    @media (max-width: 860px) {
      nav {
        display: none;
      }
    }
    @media (max-width: 420px) {
      .brand-name {
        display: none;
      }
    }
  `,
})
export class Header {
  readonly t = input.required<Dict>();
  readonly altPath = input.required<string>();

  private readonly doc = inject(DOCUMENT);

  protected readonly home = computed(() => homePath(this.t().lang));
  protected readonly other = computed(() => otherLang(this.t().lang));
  protected readonly initials = computed(() =>
    this.t()
      .person.name.split(' ')
      .map((w) => w[0])
      .join(''),
  );
  protected readonly links = computed(() => {
    const n = this.t().nav;
    return [
      { fragment: 'about', label: n.about },
      { fragment: 'projects', label: n.projects },
      { fragment: 'skills', label: n.skills },
      { fragment: 'experience', label: n.experience },
      { fragment: 'contact', label: n.contact },
    ];
  });

  protected toggleTheme(): void {
    const root = this.doc.documentElement;
    const prefersDark = this.doc.defaultView?.matchMedia('(prefers-color-scheme: dark)').matches ?? false;
    const current = root.dataset['theme'] ?? (prefersDark ? 'dark' : 'light');
    const next = current === 'dark' ? 'light' : 'dark';
    root.dataset['theme'] = next;
    try {
      localStorage.setItem('theme', next);
    } catch {
      /* storage unavailable: theme lasts for this page only */
    }
  }
}
