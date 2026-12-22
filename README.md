# phungkhacha.cv

Personal CV / portfolio site, built with [Angular](https://angular.dev) 21 and prerendered to static HTML for GitHub Pages at https://phungkhacha.cv.

## Develop

```powershell
npm install
npm start          # dev server: http://localhost:4200
npm run build      # prerender to dist/phungkhacha-cv/browser (+ 404.html, sitemap.xml, CV PDFs)
npm run preview    # serve the build like GitHub Pages: http://localhost:4321
```

The build needs Chrome or Edge installed to write the PDFs (or set `CHROME_PATH`). The download button works on the built site (`npm run preview`), not in `npm start`.

## Structure

- `src/app/i18n/en.ts`, `vi.ts`: all page text (English, Vietnamese)
- `src/app/pages/`: home, case study, 404
- `src/app/layout/`, `src/app/shared/`: header, footer, shell, stat grid, flow diagram, progress bar
- `src/app/core/seo.service.ts`: title, meta, canonical / hreflang, JSON-LD
- `src/app/app.routes.server.ts`: which routes are prerendered
- `scripts/postbuild.mjs`: writes `404.html` and `sitemap.xml`
- `scripts/cv-pdf.mjs`: prints the built CV pages to `phung-khac-ha-cv-en.pdf` and `-vi.pdf`

Do not add client names, ticket keys or PR numbers: this repo is public.

## Deploy

Pushing to `master-cv` runs `.github/workflows/pages.yml`, which builds and publishes to GitHub Pages.
Domain and DNS setup: see `PLAN-UI-CV.md`, section 5.3.
