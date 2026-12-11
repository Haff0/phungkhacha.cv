import { Component, computed, effect, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import type { Lang } from '../../i18n/types';
import { dicts, homePath, otherLang, projectPath } from '../../i18n';
import { SeoService } from '../../core/seo.service';
import { Shell } from '../../layout/shell';
import { StatGrid } from '../../shared/stat-grid';
import { FlowDiagram } from '../../shared/flow-diagram';
import { PlanProgress } from '../../shared/plan-progress';
import { NotFoundPage } from '../not-found';

@Component({
  selector: 'app-case-study-page',
  imports: [RouterLink, Shell, StatGrid, FlowDiagram, PlanProgress, NotFoundPage],
  templateUrl: './case-study.html',
  styleUrl: './case-study.css',
})
export class CaseStudyPage {
  /** From route data. */
  readonly lang = input.required<Lang>();
  /** From the :slug URL segment. */
  readonly slug = input.required<string>();

  private readonly seo = inject(SeoService);

  protected readonly t = computed(() => dicts[this.lang()]);
  protected readonly home = computed(() => homePath(this.lang()));
  private readonly index = computed(() => this.t().projects.findIndex((p) => p.slug === this.slug()));
  protected readonly project = computed(() => this.t().projects[this.index()]);
  protected readonly next = computed(() => {
    const list = this.t().projects;
    return list[(this.index() + 1) % list.length]!;
  });
  protected readonly altPath = computed(() => projectPath(otherLang(this.lang()), this.slug()));
  protected readonly projectPath = projectPath;

  constructor() {
    effect(() => {
      const p = this.project();
      if (!p) return; // unknown slug: NotFoundPage sets its own meta
      this.seo.update({
        t: this.t(),
        path: projectPath(this.lang(), p.slug),
        altPath: this.altPath(),
        title: p.title,
        description: p.summary,
      });
    });
  }
}
