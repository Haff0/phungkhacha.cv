import { Routes } from '@angular/router';
import { HomePage } from './pages/home/home';
import { CaseStudyPage } from './pages/case-study/case-study';
import { NotFoundPage } from './pages/not-found';

// `lang` from route data and `slug` from the URL reach the pages as inputs
// (withComponentInputBinding in app.config.ts).
export const routes: Routes = [
  { path: '', component: HomePage, data: { lang: 'en' } },
  { path: 'vi', component: HomePage, data: { lang: 'vi' } },
  { path: 'projects/:slug', component: CaseStudyPage, data: { lang: 'en' } },
  { path: 'vi/projects/:slug', component: CaseStudyPage, data: { lang: 'vi' } },
  { path: '404', component: NotFoundPage },
  { path: '**', component: NotFoundPage },
];
