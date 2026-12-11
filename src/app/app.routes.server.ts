import { RenderMode, ServerRoute } from '@angular/ssr';
import { en } from './i18n/en';

// Every page is prerendered to static HTML at build time (outputMode: "static").
const slugs = async () => en.projects.map((p) => ({ slug: p.slug }));

export const serverRoutes: ServerRoute[] = [
  { path: 'projects/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: slugs },
  { path: 'vi/projects/:slug', renderMode: RenderMode.Prerender, getPrerenderParams: slugs },
  { path: '**', renderMode: RenderMode.Prerender },
];
