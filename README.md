# Daniel Checchia - Portfolio

Portfolio personale: full stack developer (Angular, Spring Boot, DevOps). Sito statico pubblicato su GitHub Pages dalla cartella `docs/`.

## Stack

- Angular 22 (componenti standalone per le sezioni, NgModule per il bootstrap)
- TypeScript 6, SCSS con design token CSS custom properties
- Zero dipendenze UI esterne: animazioni native (IntersectionObserver, requestAnimationFrame, CSS)
- Font: Manrope (self-hosted via @fontsource), mono solo per codice

## Struttura

```
src/app/
  core/            portfolio-data.ts (unica fonte dei contenuti), reveal.directive.ts, motion.ts
  navbar/          rail icone + scrollspy
  hero/            hero a schermo intero con codice Java in loop
  footer/          watermark codice
  sections/        profile (costellazione interattiva), experience, certifications,
                   skills, projects (carosello), architecture (ecosistema tecnologico),
                   neural (canvas), contacts (LinkedIn + GitHub)
docs/              output build appiattito, servito da GitHub Pages
scripts/           flatten-docs.cjs (postbuild per GitHub Pages)
```

## Sviluppo

```
npm install
npm start          # dev server su http://localhost:4200
```

## Build

```
npm run build      # ng build + postbuild che appiattisce docs/browser in docs/
```

Usa `npm run build`, non `npx ng build`: il postbuild è necessario perché GitHub Pages serva `docs/index.html` dalla radice.