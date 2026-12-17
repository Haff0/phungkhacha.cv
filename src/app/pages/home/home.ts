import { Component, DOCUMENT, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Kind, Lang } from '../../i18n/types';
import { absoluteUrl, dicts, homePath, otherLang, projectPath } from '../../i18n';
import { SeoService } from '../../core/seo.service';
import { Shell } from '../../layout/shell';

@Component({
  selector: 'app-home-page',
  imports: [RouterLink, Shell],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class HomePage {
  /** From route data. */
  readonly lang = input.required<Lang>();

  private readonly doc = inject(DOCUMENT);
  private readonly seo = inject(SeoService);

  protected readonly t = computed(() => dicts[this.lang()]);
  protected readonly home = computed(() => homePath(this.lang()));
  protected readonly altPath = computed(() => homePath(otherLang(this.lang())));
  protected readonly github = computed(() => this.t().contact.links.find((l) => l.label === 'GitHub'));
  protected readonly projectPath = projectPath;
  protected readonly projectGroups = computed(() => {
    const t = this.t();
    const kinds: Kind[] = ['company', 'freelance', 'personal'];
    return kinds
      .map((kind) => ({ kind, label: t.kinds[kind], projects: t.projects.filter((p) => p.kind === kind) }))
      .filter((g) => g.projects.length > 0);
  });

  constructor() {
    effect(() => {
      const t = this.t();
      this.seo.update({
        t,
        path: this.home(),
        altPath: this.altPath(),
        jsonLd: {
          '@context': 'https://schema.org',
          '@type': 'Person',
          name: t.person.name,
          jobTitle: t.person.role,
          address: t.person.location,
          url: absoluteUrl(this.home()),
          sameAs: t.contact.links.map((l) => l.href),
          knowsAbout: t.skills.flatMap((g) => g.items).slice(0, 20),
          knowsLanguage: t.languages.map((l) => l.name),
        },
      });
    });
  }

  protected print(): void {
    this.doc.defaultView?.print();
  }

  /** Text shown for a contact link: drops "https://", "www." and "mailto:" and any trailing slash. */
  protected displayUrl(href: string): string {
    return href.replace(/^(https:\/\/(www\.)?|mailto:)/, '').replace(/\/$/, '');
  }
}
